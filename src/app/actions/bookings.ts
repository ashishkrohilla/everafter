'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';

const BOOKINGS_FILE_PATH = path.join(process.cwd(), 'src/app/lib/bookings.json');

export interface Booking {
  id: string;
  user_id: string;
  user_email: string;
  user_name: string;
  user_phone: string;
  user_company?: string;
  event_name: string;
  event_date: string;
  start_date?: string;
  end_date?: string;
  venue?: string;
  status: string;
  guest_count: number | null;
  budget: number | null;
  package_name: string;
  amount: number;
  created_at: string;
  contact_details?: string;
  reach_method?: string;
}

async function readBookingsFromFile(): Promise<Booking[]> {
  try {
    const data = await fs.readFile(BOOKINGS_FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading bookings file:', error);
    return [];
  }
}

async function writeBookingsToFile(bookings: Booking[]): Promise<void> {
  try {
    await fs.writeFile(BOOKINGS_FILE_PATH, JSON.stringify(bookings, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing bookings file:', error);
  }
}

export async function createBookingAction(prevState: any, formData: FormData) {
  const clientName = formData.get('clientName') as string;
  const eventName = formData.get('eventName') as string;
  const startDateStr = formData.get('startDate') as string;
  const endDateStr = formData.get('endDate') as string;
  const venue = formData.get('venue') as string;
  const guestCountStr = formData.get('guestCount') as string;
  const contactDetails = formData.get('contactDetails') as string;
  const reachMethod = formData.get('reachMethod') as string;

  if (!clientName || !eventName || !startDateStr || !endDateStr || !venue) {
    return { error: 'Name, Event Name, Starting Date, Ending Date, and Venue are required' };
  }

  const supabase = await createClient();

  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) {
    return { error: 'You must be logged in to book an event.' };
  }

  // Fetch profiles details for user details
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, phone, company')
    .eq('id', user.id)
    .single();

  const guestCount = guestCountStr ? parseInt(guestCountStr, 10) : null;
  const amount = 0;
  const bookingId = `book-${Math.random().toString(36).substr(2, 9)}-${Date.now()}`;

  const newBooking: Booking = {
    id: bookingId,
    user_id: user.id,
    user_email: user.email || '',
    user_name: clientName || profile?.full_name || user.email?.split('@')[0] || 'Unknown',
    user_phone: profile?.phone || '',
    user_company: profile?.company || '',
    event_name: eventName,
    event_date: new Date(startDateStr).toISOString(),
    start_date: new Date(startDateStr).toISOString(),
    end_date: new Date(endDateStr).toISOString(),
    venue: venue,
    status: 'Pending',
    guest_count: guestCount,
    budget: null,
    package_name: 'Custom Curation',
    amount: amount,
    created_at: new Date().toISOString(),
    contact_details: contactDetails || '',
    reach_method: reachMethod || 'Phone Call',
  };

  // Insert into Supabase table (as backup / for normal user RLS policies if used elsewhere)
  const { error: dbError } = await supabase
    .from('bookings')
    .insert({
      user_id: user.id,
      event_name: eventName,
      event_date: new Date(startDateStr).toISOString(),
      status: 'Pending',
      guest_count: guestCount,
      budget: null,
      package_name: 'Custom Curation',
      amount: amount,
    });

  if (dbError) {
    console.error('Supabase DB booking insert error:', dbError);
  }

  const bookings = await readBookingsFromFile();
  bookings.push(newBooking);
  await writeBookingsToFile(bookings);

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/bookings');
  
  return { success: true };
}

export async function getBookingsAction(): Promise<Booking[]> {
  const supabase = await createClient();

  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) {
    return [];
  }

  const bookings = await readBookingsFromFile();

  if (user.email === 'everaftermumbai@gmail.com') {
    // Admin sees all bookings
    return bookings.sort((a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime());
  } else {
    // Users only see their bookings
    return bookings
      .filter(b => b.user_id === user.id)
      .sort((a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime());
  }
}

export async function deleteBookingAction(id: string) {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: 'Authentication required.' };
  }

  if (user.email !== 'everaftermumbai@gmail.com') {
    return { error: 'Unauthorized. Admin access required.' };
  }

  const bookings = await readBookingsFromFile();
  const updatedBookings = bookings.filter(b => b.id !== id);

  if (bookings.length === updatedBookings.length) {
    return { error: 'Booking not found.' };
  }

  await writeBookingsToFile(updatedBookings);

  revalidatePath('/dashboard');
  return { success: true, message: 'Booking enquiry deleted successfully.' };
}

export async function getDashboardStatsAction() {
  const supabase = await createClient();

  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) {
    return {
      activeCount: 0,
      totalSpent: 0,
      completedCount: 0,
      pendingCount: 0,
      profileName: 'Guest',
      nextEventDate: null,
      isAdmin: false,
    };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user.id)
    .single();

  const bookings = await readBookingsFromFile();
  const isAdmin = user.email === 'everaftermumbai@gmail.com';
  
  // Filter bookings based on role
  const userBookings = isAdmin ? bookings : bookings.filter(b => b.user_id === user.id);

  const now = new Date();
  let activeCount = 0;
  let totalSpent = 0;
  let completedCount = 0;
  let pendingCount = 0;
  let nextEventDate: Date | null = null;

  userBookings.forEach(booking => {
    const eventDate = new Date(booking.event_date);
    totalSpent += Number(booking.amount);

    if (booking.status === 'Confirmed') {
      if (eventDate >= now) {
        activeCount++;
        if (!nextEventDate || eventDate < nextEventDate) {
          nextEventDate = eventDate;
        }
      } else {
        completedCount++;
      }
    } else if (booking.status === 'Pending' || booking.status === 'Under Review') {
      pendingCount++;
    }
  });

  return {
    activeCount,
    totalSpent,
    completedCount,
    pendingCount,
    profileName: profile?.full_name || user.email?.split('@')[0] || 'User',
    nextEventDate: nextEventDate ? (nextEventDate as Date).toISOString() : null,
    isAdmin,
  };
}

export async function confirmBookingAction(id: string) {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: 'Authentication required.' };
  }

  if (user.email !== 'everaftermumbai@gmail.com') {
    return { error: 'Unauthorized. Admin access required.' };
  }

  const bookings = await readBookingsFromFile();
  const index = bookings.findIndex(b => b.id === id);

  if (index === -1) {
    return { error: 'Booking not found.' };
  }

  bookings[index].status = 'Confirmed';
  await writeBookingsToFile(bookings);

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/bookings');
  return { success: true, message: 'Booking enquiry marked as done.' };
}
