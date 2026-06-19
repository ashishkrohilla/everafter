'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';

const GALLERY_FILE_PATH = path.join(process.cwd(), 'src/app/lib/gallery.json');
const UPLOADS_DIR = path.join(process.cwd(), 'public/uploads');

export interface MediaItem {
  id: string;
  url: string;
  type: 'photo' | 'video';
  caption: string;
  created_at: string;
}

export interface GalleryData {
  experiences: MediaItem[];
  services: Record<string, MediaItem[]>;
}

async function readGalleryFile(): Promise<GalleryData> {
  try {
    const data = await fs.readFile(GALLERY_FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading gallery file:', error);
    return { experiences: [], services: {} };
  }
}

async function writeGalleryFile(data: GalleryData): Promise<void> {
  try {
    await fs.writeFile(GALLERY_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing gallery file:', error);
  }
}

export async function getGalleryAction(): Promise<GalleryData> {
  return await readGalleryFile();
}

export async function addMediaAction(prevState: any, formData: FormData) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user || user.email !== 'everaftermumbai@gmail.com') {
    return { error: 'Unauthorized. Admin access required.' };
  }

  const caption = formData.get('caption') as string;
  const urlInput = formData.get('url') as string;
  const targetType = formData.get('targetType') as string; // 'experiences' or a service name
  const file = formData.get('file') as File | null;

  if (!caption) {
    return { error: 'Caption is required' };
  }

  let mediaUrl = '';
  let mediaType: 'photo' | 'video' = 'photo';

  // Ensure uploads directory exists
  try {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
  } catch (err) {
    console.error('Failed to create uploads directory:', err);
  }

  if (file && file.size > 0) {
    // File upload
    const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    const filePath = path.join(UPLOADS_DIR, filename);
    const arrayBuffer = await file.arrayBuffer();
    await fs.writeFile(filePath, Buffer.from(arrayBuffer));
    mediaUrl = `/uploads/${filename}`;
    
    // Check type based on filename extension
    const ext = path.extname(file.name).toLowerCase();
    if (['.mp4', '.mov', '.webm', '.avi', '.mkv'].includes(ext)) {
      mediaType = 'video';
    } else {
      mediaType = 'photo';
    }
  } else if (urlInput) {
    // External URL
    mediaUrl = urlInput;
    // Check type based on URL keywords or extensions
    const lowerUrl = urlInput.toLowerCase();
    if (lowerUrl.endsWith('.mp4') || lowerUrl.endsWith('.webm') || lowerUrl.endsWith('.mov') || lowerUrl.includes('video-bg.mp4') || lowerUrl.includes('video')) {
      mediaType = 'video';
    } else {
      mediaType = 'photo';
    }
  } else {
    return { error: 'Please either select a file to upload or enter a media URL.' };
  }

  const gallery = await readGalleryFile();
  const newItem: MediaItem = {
    id: `media-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    url: mediaUrl,
    type: mediaType,
    caption,
    created_at: new Date().toISOString()
  };

  if (targetType === 'experiences') {
    gallery.experiences.unshift(newItem);
  } else {
    if (!gallery.services[targetType]) {
      gallery.services[targetType] = [];
    }
    gallery.services[targetType].unshift(newItem);
  }

  await writeGalleryFile(gallery);
  
  revalidatePath('/');
  revalidatePath('/dashboard/gallery');
  
  return { success: true, message: 'Media added successfully!' };
}

export async function deleteMediaAction(id: string, targetType: string) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user || user.email !== 'everaftermumbai@gmail.com') {
    return { error: 'Unauthorized. Admin access required.' };
  }

  const gallery = await readGalleryFile();

  if (targetType === 'experiences') {
    const itemToDelete = gallery.experiences.find(item => item.id === id);
    gallery.experiences = gallery.experiences.filter(item => item.id !== id);
    
    // Optional: Clean up local uploaded file
    if (itemToDelete && itemToDelete.url.startsWith('/uploads/')) {
      const filePath = path.join(process.cwd(), 'public', itemToDelete.url);
      try {
        await fs.unlink(filePath);
      } catch (err) {
        console.error('Error deleting local file:', err);
      }
    }
  } else {
    if (gallery.services[targetType]) {
      const itemToDelete = gallery.services[targetType].find(item => item.id === id);
      gallery.services[targetType] = gallery.services[targetType].filter(item => item.id !== id);
      
      // Optional: Clean up local uploaded file
      if (itemToDelete && itemToDelete.url.startsWith('/uploads/')) {
        const filePath = path.join(process.cwd(), 'public', itemToDelete.url);
        try {
          await fs.unlink(filePath);
        } catch (err) {
          console.error('Error deleting local file:', err);
        }
      }
    }
  }

  await writeGalleryFile(gallery);

  revalidatePath('/');
  revalidatePath('/dashboard/gallery');

  return { success: true, message: 'Media deleted successfully!' };
}
