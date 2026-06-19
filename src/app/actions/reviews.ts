'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';

const REVIEWS_FILE_PATH = path.join(process.cwd(), 'src/app/lib/reviews.json');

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

async function readReviewsFromFile(): Promise<Review[]> {
  try {
    const data = await fs.readFile(REVIEWS_FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading reviews file:', error);
    return [];
  }
}

async function writeReviewsToFile(reviews: Review[]): Promise<void> {
  try {
    await fs.writeFile(REVIEWS_FILE_PATH, JSON.stringify(reviews, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing reviews file:', error);
  }
}

export async function getReviewsAction(): Promise<Review[]> {
  return await readReviewsFromFile();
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

  const reviews = await readReviewsFromFile();

  const newReview: Review = {
    id: `rev-${Date.now()}`,
    name,
    role: role || 'Client',
    comment,
    rating,
    image: `https://picsum.photos/seed/${user.id}/100/100`,
    created_at: new Date().toISOString(),
    user_id: user.id
  };

  reviews.unshift(newReview);
  await writeReviewsToFile(reviews);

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

  const reviews = await readReviewsFromFile();
  const updatedReviews = reviews.filter(rev => rev.id !== id);

  if (reviews.length === updatedReviews.length) {
    return { error: 'Review not found.' };
  }

  await writeReviewsToFile(updatedReviews);

  revalidatePath('/');
  revalidatePath('/dashboard');

  return { success: true, message: 'Review deleted successfully.' };
}
