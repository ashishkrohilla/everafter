'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export interface LocationItem {
  id: string;
  name: string;
  status: 'active' | 'coming soon';
}

export async function getLocationsAction(): Promise<LocationItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('locations')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching locations:', error);
    return [];
  }

  return (data || []).map((loc: any) => ({
    id: loc.id,
    name: loc.name,
    status: loc.status
  }));
}

export async function addLocationAction(prevState: any, formData: FormData) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user || user.email !== 'everaftermumbai@gmail.com') {
    return { error: 'Unauthorized. Admin access required.' };
  }

  const name = formData.get('name') as string;
  const status = formData.get('status') as 'active' | 'coming soon';

  if (!name || !status) {
    return { error: 'Location Name and Status are required.' };
  }

  // Prevent duplicate names by checking the database
  const { data: existing, error: checkError } = await supabase
    .from('locations')
    .select('id')
    .ilike('name', name.trim())
    .limit(1);

  if (checkError) {
    console.error('Error checking duplicate location:', checkError);
  }

  if (existing && existing.length > 0) {
    return { error: 'Location already exists.' };
  }

  const { error: dbError } = await supabase
    .from('locations')
    .insert({
      name: name.trim(),
      status
    });

  if (dbError) {
    console.error('Error inserting location:', dbError);
    return { error: dbError.message };
  }

  revalidatePath('/');
  revalidatePath('/dashboard/locations');

  return { success: true, message: 'Location added successfully!' };
}

export async function deleteLocationAction(id: string) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user || user.email !== 'everaftermumbai@gmail.com') {
    return { error: 'Unauthorized. Admin access required.' };
  }

  const { error } = await supabase
    .from('locations')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting location:', error);
    return { error: error.message };
  }

  revalidatePath('/');
  revalidatePath('/dashboard/locations');

  return { success: true, message: 'Location deleted successfully.' };
}
