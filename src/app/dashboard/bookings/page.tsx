import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { getBookingsAction } from '@/app/actions/bookings';
import { DeleteBookingButton, MarkBookingDoneButton } from '@/components/DeleteButtons';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { BookingSearch } from '@/components/BookingSearch';

export default async function AdminBookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user || user.email !== 'everaftermumbai@gmail.com') {
    redirect('/');
  }

  const { q } = await searchParams;

  const rawBookings = await getBookingsAction();
  
  // Sort in ascending order of the enquiry put in time (oldest first, newest last)
  let bookings = [...rawBookings].sort((a, b) => new Date(a.created_at || a.event_date).getTime() - new Date(b.created_at || b.event_date).getTime());

  if (q) {
    const lowercaseQuery = q.toLowerCase();
    bookings = bookings.filter(
      booking =>
        booking.user_name.toLowerCase().includes(lowercaseQuery) ||
        booking.event_name.toLowerCase().includes(lowercaseQuery)
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-headline font-bold text-primary">Client Booking Enquiries</h1>
        <p className="text-muted-foreground font-light italic">
          Track and manage premium photo booth event requests.
        </p>
      </div>

      {/* Bookings Table */}
      <Card className="border-none shadow-sm">
        <CardHeader className="border-b pb-6 px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <CardTitle className="text-xl font-headline">All Enquiries</CardTitle>
            <CardDescription>
              Approve status or delete customer entries safely.
            </CardDescription>
          </div>
          <BookingSearch />
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-[10px] uppercase tracking-widest text-muted-foreground bg-muted/30 border-b">
                <tr>
                  <th className="px-6 py-4 font-bold text-center w-16">ID</th>
                  <th className="px-6 py-4 font-bold min-w-[150px]">Name</th>
                  <th className="px-6 py-4 font-bold">Details</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground italic font-light">
                      No enquiries logged in the system.
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking, idx) => (
                    <tr key={booking.id} className="hover:bg-muted/10 transition-colors">
                      <td className="px-6 py-4 font-mono font-bold text-sm text-center text-primary">
                        {idx + 1}
                      </td>
                      <td className="px-6 py-4 font-semibold text-primary">
                        {booking.user_name}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-2 text-xs text-muted-foreground max-w-2xl">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5">
                            <div><strong className="text-foreground font-semibold">Event Name:</strong> {booking.event_name}</div>
                            {booking.venue && <div><strong className="text-foreground font-semibold">Venue:</strong> {booking.venue}</div>}
                            <div>
                              <strong className="text-foreground font-semibold">Start:</strong> {new Date(booking.start_date || booking.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </div>
                            <div>
                              <strong className="text-foreground font-semibold">End:</strong> {new Date(booking.end_date || booking.start_date || booking.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </div>
                            {booking.guest_count && <div><strong className="text-foreground font-semibold">Guests:</strong> {booking.guest_count}</div>}
                            {booking.reach_method && <div><strong className="text-foreground font-semibold">Preferred Contact:</strong> {booking.reach_method}</div>}
                          </div>
                          <div className="pt-2 border-t border-border/40 flex flex-wrap gap-x-4 gap-y-1 mt-1 text-[11px]">
                            <span><strong className="text-foreground font-semibold">Email:</strong> {booking.user_email}</span>
                            {booking.user_phone && <span><strong className="text-foreground font-semibold">Phone:</strong> {booking.user_phone}</span>}
                            {booking.contact_details && <span><strong className="text-foreground font-semibold">Alt Contact:</strong> {booking.contact_details}</span>}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          booking.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 
                          booking.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <MarkBookingDoneButton id={booking.id} status={booking.status} />
                          <DeleteBookingButton id={booking.id} />
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
