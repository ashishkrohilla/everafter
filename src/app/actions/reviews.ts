'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export interface Review {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  image?: string;
  created_at?: string;
  user_id?: string;
}

export async function getReviewsAction(): Promise<Review[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }

  return (data || []).map((rev: any) => ({
    id: rev.id,
    name: rev.name,
    role: rev.role,
    comment: rev.comment,
    rating: rev.rating,
    image: rev.image || `https://picsum.photos/seed/${rev.id}/100/100`,
    created_at: rev.created_at,
    user_id: rev.user_id
  }));
}

export async function createReviewAction(prevState: any, formData: FormData) {
  const comment = formData.get('comment') as string;
  const ratingStr = formData.get('rating') as string;
  const role = formData.get('role') as string;

  if (!comment || !ratingStr) {
    return { error: 'Comment and rating are required.' };
  }

  const rating = parseInt(ratingStr, 10);
  if (isNaN(rating) || rating < 1 || rating > 5) {
    return { error: 'Rating must be between 1 and 5.' };
  }

  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: 'You must be logged in to submit a review.' };
  }

  // Fetch full name from profiles
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user.id)
    .single();

  const name = profile?.full_name || user.email?.split('@')[0] || 'Anonymous';

  const { error: dbError } = await supabase
    .from('reviews')
    .insert({
      name,
      role: role || 'Client',
      comment,
      rating,
      image: `https://picsum.photos/seed/${user.id}/100/100`,
      user_id: user.id
    });

  if (dbError) {
    console.error('Error inserting review:', dbError);
    return { error: dbError.message };
  }

  revalidatePath('/');
  revalidatePath('/dashboard');

  return { success: true, message: 'Thank you for your feedback!' };
}

export async function deleteReviewAction(id: string) {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: 'Authentication required.' };
  }

  if (user.email !== 'everaftermumbai@gmail.com') {
    return { error: 'Unauthorized. Admin access required.' };
  }

  const { error } = await supabase
    .from('reviews')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting review:', error);
    return { error: error.message };
  }

  revalidatePath('/');
  revalidatePath('/dashboard');

  return { success: true, message: 'Review deleted successfully.' };
}
