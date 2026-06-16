import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft, ShieldCheck } from 'lucide-react';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-muted/20 flex flex-col">
      <div className="p-6">
        <Button variant="ghost" asChild className="text-muted-foreground">
          <Link href="/"><ChevronLeft size={18} className="mr-2" /> Back to Home</Link>
        </Button>
      </div>
      <div className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="max-w-xl w-full space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-headline font-bold text-primary">EverAfter</h1>
            <p className="text-xs uppercase tracking-[0.3em] font-light text-muted-foreground">Enterprise Registration</p>
          </div>
          
          <Card className="border-none shadow-2xl">
            <CardHeader className="space-y-1 pt-8 px-8 border-b bg-muted/10">
              <CardTitle className="text-2xl font-headline">Begin Your Journey</CardTitle>
              <CardDescription className="font-light italic">Create your enterprise account for elite event management.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <form className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Full Name</Label>
                  <Input placeholder="Alexander Luxe" className="h-11 bg-muted/30 border-none focus-visible:ring-primary" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Business Email</Label>
                  <Input type="email" placeholder="alexander@luxe.com" className="h-11 bg-muted/30 border-none focus-visible:ring-primary" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Contact Number</Label>
                  <Input placeholder="+1 (555) 000-0000" className="h-11 bg-muted/30 border-none focus-visible:ring-primary" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Company (Optional)</Label>
                  <Input placeholder="Luxe Events Inc." className="h-11 bg-muted/30 border-none focus-visible:ring-primary" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Password</Label>
                  <Input type="password" placeholder="••••••••" className="h-11 bg-muted/30 border-none focus-visible:ring-primary" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Confirm Password</Label>
                  <Input type="password" placeholder="••••••••" className="h-11 bg-muted/30 border-none focus-visible:ring-primary" />
                </div>
                <div className="md:col-span-2 space-y-6 pt-4">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <ShieldCheck size={20} className="text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-muted-foreground font-light leading-relaxed">
                      By registering, you agree to our <Link href="#" className="text-primary font-bold">Terms of Service</Link> and <Link href="#" className="text-primary font-bold">Privacy Policy</Link>. All data is encrypted with enterprise-grade standards.
                    </p>
                  </div>
                  <Button className="w-full h-12 bg-primary hover:bg-accent text-white font-semibold text-base" asChild>
                    <Link href="/dashboard">Register Enterprise Account</Link>
                  </Button>
                </div>
              </form>
              
              <div className="text-center text-sm font-light text-muted-foreground">
                Already have an account? <Link href="/login" className="text-primary font-bold hover:underline">Sign In</Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
