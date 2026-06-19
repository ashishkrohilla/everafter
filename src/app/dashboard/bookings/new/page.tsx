'use client';

import React, { useActionState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronLeft, Calendar, Loader2, Sparkles, Users, AlertCircle, MapPin, CheckCircle2 } from 'lucide-react';
import { createBookingAction } from '@/app/actions/bookings';

export default function BookNewEventPage() {
  const [state, formAction, isPending] = useActionState(createBookingAction, null);

  if (state?.success) {
    return (
      <div className="space-y-8 max-w-2xl mx-auto py-12">
        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-md p-8 text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
          <CardContent className="pt-6 space-y-6">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <CheckCircle2 size={36} className="animate-bounce" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-headline font-bold text-primary">Enquiry sent successfully</h2>
              <p className="text-muted-foreground font-light italic text-base">
                we'll get back to you soon
              </p>
            </div>
            <div className="pt-4 flex justify-center gap-4">
              <Button asChild className="bg-primary hover:bg-accent text-white px-8">
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Button variant="ghost" asChild className="text-muted-foreground p-0 hover:bg-transparent hover:text-primary mb-2">
            <Link href="/"><ChevronLeft size={16} className="mr-1" /> Back to Home</Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary flex items-center gap-2">
            <Sparkles className="text-primary animate-pulse" size={28} />
            Reserve Your Experience
          </h1>
          <p className="text-muted-foreground font-light italic">
            Schedule a high-fidelity botanical or corporate photobooth experience.
          </p>
        </div>
      </div>

      <div>
        <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-headline">Enter details about your upcoming celebration.</CardTitle>
            </CardHeader>
            <CardContent>
              <form action={formAction} className="space-y-6">
                {state?.error && (
                  <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-xs text-destructive flex items-center gap-3 animate-in fade-in duration-300">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{state.error}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="clientName" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Name</Label>
                  <Input id="clientName" name="clientName" required placeholder="Name" className="h-11 bg-muted/20 border-none" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="eventName" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Event Name</Label>
                  <Input id="eventName" name="eventName" required placeholder="" className="h-11 bg-muted/20 border-none" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="venue" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Event Venue</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-muted-foreground" size={16} />
                    <Input id="venue" name="venue" required placeholder="" className="pl-10 h-11 bg-muted/20 border-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Starting Date</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 text-muted-foreground" size={16} />
                      <Input id="startDate" name="startDate" type="date" required className="pl-10 h-11 bg-muted/20 border-none" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endDate" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Ending Date</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 text-muted-foreground" size={16} />
                      <Input id="endDate" name="endDate" type="date" required className="pl-10 h-11 bg-muted/20 border-none" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="guestCount" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Guest Count</Label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3 text-muted-foreground" size={16} />
                      <Input id="guestCount" name="guestCount" type="number" min="1" placeholder="150" className="pl-10 h-11 bg-muted/20 border-none" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactDetails" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Contact Details</Label>
                    <Input id="contactDetails" name="contactDetails" required placeholder="Phone number or secondary email" className="h-11 bg-muted/20 border-none" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reachMethod" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Preferred Contact Method</Label>
                    <Select name="reachMethod" defaultValue="Phone Call">
                      <SelectTrigger className="h-11 bg-muted/20 border-none">
                        <SelectValue placeholder="Select contact method..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Phone Call">Phone Call</SelectItem>
                        <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                        <SelectItem value="Email">Email</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button type="submit" disabled={isPending} className="w-full h-12 bg-primary hover:bg-accent text-white font-semibold text-base mt-4 shadow-lg shadow-primary/10">
                  {isPending ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={18} />
                      Submitting...
                    </>
                  ) : (
                    'Submit'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }
