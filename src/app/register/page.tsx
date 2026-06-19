'use client';

import React, { useActionState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft, ShieldCheck, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { signUpAction } from '@/app/actions/auth';

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(signUpAction, null);

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col">
      <div className="p-6">
        <Button variant="ghost" asChild className="text-muted-foreground">
          <Link href="/"><ChevronLeft size={18} className="mr-2" /> Back to Home</Link>
        </Button>
      </div>
      <div className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="max-w-xl w-full space-y-8">
          <div className="flex flex-col items-center justify-center space-y-2">
            <p className="text-xs uppercase tracking-[0.3em] font-light text-muted-foreground mt-2">Enterprise Registration</p>
          </div>
          
          <Card className="border-none shadow-2xl">
            <CardHeader className="space-y-1 pt-8 px-8 border-b bg-muted/10">
              <CardTitle className="text-2xl font-headline">Begin Your Journey</CardTitle>
              <CardDescription className="font-light italic">Create your enterprise account for elite event management.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <form action={formAction} className="grid md:grid-cols-2 gap-6">
                {state?.error && (
                  <div className="md:col-span-2 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium">
                    {state.error}
                  </div>
                )}
                {state?.success && (
                  <div className="md:col-span-2 p-4 rounded-xl bg-emerald/10 border border-emerald/20 text-emerald-800 text-sm font-medium">
                    {state.message}
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Name</Label>
                  <Input 
                    id="fullName"
                    name="fullName"
                    placeholder="Name" 
                    required 
                    className="h-11 bg-muted/30 border-none focus-visible:ring-primary" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Business Email</Label>
                  <Input 
                    id="email"
                    name="email"
                    type="email" 
                    placeholder="Email" 
                    required 
                    className="h-11 bg-muted/30 border-none focus-visible:ring-primary" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Contact Number</Label>
                  <Input 
                    id="phone"
                    name="phone"
                    placeholder="+91 " 
                    required 
                    className="h-11 bg-muted/30 border-none focus-visible:ring-primary" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Company (Optional)</Label>
                  <Input 
                    id="company"
                    name="company"
                    className="h-11 bg-muted/30 border-none focus-visible:ring-primary" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Password</Label>
                  <Input 
                    id="password"
                    name="password"
                    type="password" 
                    placeholder="••••••••" 
                    required 
                    className="h-11 bg-muted/30 border-none focus-visible:ring-primary" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Confirm Password</Label>
                  <Input 
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password" 
                    placeholder="••••••••" 
                    required 
                    className="h-11 bg-muted/30 border-none focus-visible:ring-primary" 
                  />
                </div>
                <div className="md:col-span-2 space-y-6 pt-4">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <ShieldCheck size={20} className="text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-muted-foreground font-light leading-relaxed">
                      By registering, you agree to our <Link href="#" className="text-primary font-bold">Terms of Service</Link> and <Link href="#" className="text-primary font-bold">Privacy Policy</Link>. All data is encrypted with enterprise-grade standards.
                    </p>
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isPending}
                    className="w-full h-12 bg-primary hover:bg-accent text-white font-semibold text-base flex items-center justify-center gap-2"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        Registering...
                      </>
                    ) : (
                      'Register'
                    )}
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
