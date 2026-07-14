'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import path from 'path';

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

export async function getGalleryAction(): Promise<GalleryData> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('gallery')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching gallery items:', error);
    return { experiences: [], services: {} };
  }

  const galleryData: GalleryData = {
    experiences: [],
    services: {}
  };

  (data || []).forEach((item: any) => {
    const mediaItem: MediaItem = {
      id: item.id,
      url: item.url,
      type: item.type,
      caption: item.caption || '',
      created_at: item.created_at
    };

    if (item.target_type === 'experiences') {
      galleryData.experiences.push(mediaItem);
    } else {
      if (!galleryData.services[item.target_type]) {
        galleryData.services[item.target_type] = [];
      }
      galleryData.services[item.target_type].push(mediaItem);
    }
  });

  return galleryData;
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

  if (file && file.size > 0) {
    // Generate unique filename
    const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    
    // Upload to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('gallery')
      .upload(filename, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) {
      console.error('Supabase storage upload error:', uploadError);
      return { error: `Failed to upload file to storage: ${uploadError.message}` };
    }

    // Get Public URL
    const { data: { publicUrl } } = supabase.storage
      .from('gallery')
      .getPublicUrl(filename);
      
    mediaUrl = publicUrl;
    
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

  // Insert into database
  const { error: dbError } = await supabase
    .from('gallery')
    .insert({
      url: mediaUrl,
      type: mediaType,
      caption,
      target_type: targetType
    });

  if (dbError) {
    console.error('Supabase DB gallery insert error:', dbError);
    return { error: dbError.message };
  }
  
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

  // Get the item first to check if we need to delete a file from Storage
  const { data: itemToDelete, error: fetchError } = await supabase
    .from('gallery')
    .select('url')
    .eq('id', id)
    .single();

  if (fetchError || !itemToDelete) {
    return { error: 'Media item not found.' };
  }

  // Delete row from DB
  const { error: deleteDbError } = await supabase
    .from('gallery')
    .delete()
    .eq('id', id);

  if (deleteDbError) {
    return { error: deleteDbError.message };
  }

  // Delete file from Storage if it's a Supabase storage URL
  const storageUrlPart = `/storage/v1/object/public/gallery/`;
  if (itemToDelete.url.includes(storageUrlPart)) {
    const parts = itemToDelete.url.split(storageUrlPart);
    if (parts.length > 1) {
      const filename = parts[1];
      const { error: storageDeleteError } = await supabase.storage
        .from('gallery')
        .remove([filename]);
      if (storageDeleteError) {
        console.error('Error deleting file from Supabase storage:', storageDeleteError);
      }
    }
  }

  revalidatePath('/');
  revalidatePath('/dashboard/gallery');

  return { success: true, message: 'Media deleted successfully!' };
}
