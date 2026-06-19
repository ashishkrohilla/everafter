'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';

const LOCATIONS_FILE_PATH = path.join(process.cwd(), 'src/app/lib/locations.json');

export interface LocationItem {
  id: string;
  name: string;
  status: 'active' | 'coming soon';
}

async function readLocationsFile(): Promise<LocationItem[]> {
  try {
    const data = await fs.readFile(LOCATIONS_FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading locations file:', error);
    return [];
  }
}

async function writeLocationsFile(data: LocationItem[]): Promise<void> {
  try {
    await fs.writeFile(LOCATIONS_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing locations file:', error);
  }
}

export async function getLocationsAction(): Promise<LocationItem[]> {
  return await readLocationsFile();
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

  const locations = await readLocationsFile();
  
  // Prevent duplicate names
  if (locations.some(loc => loc.name.toLowerCase() === name.trim().toLowerCase())) {
    return { error: 'Location already exists.' };
  }

  const newLocation: LocationItem = {
    id: `loc-${Date.now()}`,
    name: name.trim(),
    status
  };

  locations.push(newLocation);
  await writeLocationsFile(locations);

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

  const locations = await readLocationsFile();
  const updatedLocations = locations.filter(loc => loc.id !== id);

  if (locations.length === updatedLocations.length) {
    return { error: 'Location not found.' };
  }

  await writeLocationsFile(updatedLocations);

  revalidatePath('/');
  revalidatePath('/dashboard/locations');

  return { success: true, message: 'Location deleted successfully.' };
}
