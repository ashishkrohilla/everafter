import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Calendar, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Users, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardOverview() {
  const kpis = [
    { label: 'Active Bookings', value: '3', icon: Calendar, color: 'text-blue-600', trend: '+1 this month' },
    { label: 'Total Spent', value: '$4,250', icon: CreditCard, color: 'text-emerald-600', trend: 'Silver & Gold Pkgs' },
    { label: 'Completed Events', value: '12', icon: CheckCircle2, color: 'text-primary', trend: 'Lifetime total' },
    { label: 'Pending Quotes', value: '1', icon: Clock, color: 'text-amber-600', trend: 'Expiring in 2 days' },
  ];

  const recentBookings = [
    { id: 'EV-8821', event: 'Royal Wedding Gala', date: 'June 12, 2024', status: 'Confirmed', amount: '$1,499' },
    { id: 'EV-9902', event: 'Tech Conference 2024', date: 'July 05, 2024', status: 'Pending', amount: '$899' },
    { id: 'EV-7712', event: 'Sweet 16 Birthday', date: 'Aug 18, 2024', status: 'Under Review', amount: '$499' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold text-primary">Welcome Back, Alexander</h1>
          <p className="text-muted-foreground font-light italic">Your next event is in 14 days at The Ritz-Carlton Grand Ballroom.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="h-11 px-6">View Calendar</Button>
          <Button className="h-11 px-6 bg-primary hover:bg-accent text-white" asChild>
            <Link href="/dashboard/bookings/new">Book New Event</Link>
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <Card key={idx} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-muted/50 ${kpi.color}`}>
                  <kpi.icon size={20} />
                </div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{kpi.trend}</span>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
                <p className="text-3xl font-headline font-bold text-primary">{kpi.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xl font-headline">Recent Bookings</CardTitle>
              <CardDescription>Status tracking for your upcoming luxury experiences.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary gap-1">View All <ArrowUpRight size={14} /></Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-[10px] uppercase tracking-widest text-muted-foreground bg-muted/30">
                  <tr>
                    <th className="px-6 py-4 font-bold">Booking ID</th>
                    <th className="px-6 py-4 font-bold">Event Name</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                    <th className="px-6 py-4 font-bold text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {recentBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-muted/10 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs text-primary">{booking.id}</td>
                      <td className="px-6 py-4 font-medium">{booking.event}</td>
                      <td className="px-6 py-4 text-muted-foreground">{booking.date}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          booking.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 
                          booking.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-primary">{booking.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-primary text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Sparkles size={120} />
          </div>
          <CardHeader>
            <CardTitle className="text-xl font-headline">AI Package Architect</CardTitle>
            <CardDescription className="text-white/60">Let our enterprise AI design the perfect configuration for your next event.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 text-sm italic font-light">
              "Based on your 12 past events, I recommend the Platinum Package with the 'Ethereal Forest' backdrop for your upcoming Gala."
            </div>
            <Button className="w-full bg-white text-primary hover:bg-white/90 h-11" asChild>
              <Link href="/dashboard/ai-architect">Try AI Architect</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
