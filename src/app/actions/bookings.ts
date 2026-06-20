'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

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

  // Insert into Supabase table
  const { error: dbError } = await supabase
    .from('bookings')
    .insert({
      user_id: user.id,
      event_name: eventName,
      event_date: new Date(startDateStr).toISOString(),
      start_date: new Date(startDateStr).toISOString(),
      end_date: new Date(endDateStr).toISOString(),
      status: 'Pending',
      guest_count: guestCount,
      budget: null,
      package_name: 'Custom Curation',
      amount: amount,
      venue: venue,
      contact_details: contactDetails || '',
      reach_method: reachMethod || 'Phone Call',
      client_name: clientName || profile?.full_name || user.email?.split('@')[0] || 'Unknown',
      client_email: user.email || '',
      client_phone: profile?.phone || '',
      client_company: profile?.company || '',
    });

  if (dbError) {
    console.error('Supabase DB booking insert error:', dbError);
    return { error: dbError.message };
  }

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

  const { data: dbBookings, error } = await supabase
    .from('bookings')
    .select('*')
    .order('event_date', { ascending: true });

  if (error) {
    console.error('Error fetching bookings from Supabase:', error);
    return [];
  }

  // Map the Supabase database object to our Booking interface
  return (dbBookings || []).map((b: any) => ({
    id: b.id,
    user_id: b.user_id,
    user_email: b.client_email || '',
    user_name: b.client_name || 'Unknown',
    user_phone: b.client_phone || '',
    user_company: b.client_company || '',
    event_name: b.event_name,
    event_date: b.event_date,
    start_date: b.start_date || b.event_date,
    end_date: b.end_date || b.event_date,
    venue: b.venue || '',
    status: b.status,
    guest_count: b.guest_count,
    budget: b.budget,
    package_name: b.package_name || 'Custom Curation',
    amount: Number(b.amount || 0),
    created_at: b.created_at,
    contact_details: b.contact_details || '',
    reach_method: b.reach_method || 'Phone Call',
  }));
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

  const { error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting booking from Supabase:', error);
    return { error: error.message };
  }

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/bookings');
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

  const { data: dbBookings, error } = await supabase
    .from('bookings')
    .select('*');

  if (error) {
    console.error('Error fetching bookings for dashboard stats:', error);
  }

  const userBookings = dbBookings || [];
  const isAdmin = user.email === 'everaftermumbai@gmail.com';
  
  const now = new Date();
  let activeCount = 0;
  let totalSpent = 0;
  let completedCount = 0;
  let pendingCount = 0;
  let nextEventDate: Date | null = null;

  userBookings.forEach(booking => {
    const eventDate = new Date(booking.event_date);
    totalSpent += Number(booking.amount || 0);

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

  const { error } = await supabase
    .from('bookings')
    .update({ status: 'Confirmed' })
    .eq('id', id);

  if (error) {
    console.error('Error confirming booking in Supabase:', error);
    return { error: error.message };
  }

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/bookings');
  return { success: true, message: 'Booking enquiry marked as done.' };
}

