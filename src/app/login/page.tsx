'use client';

import React, { useActionState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { signInAction } from '@/app/actions/auth';

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(signInAction, null);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="p-8">
        <Button variant="ghost" asChild className="text-muted-foreground hover:text-primary">
          <Link href="/"><ChevronLeft size={18} className="mr-2" /> Return Home</Link>
        </Button>
      </div>
      <div className="flex-grow flex items-center justify-center px-6 pb-20">
        <div className="max-w-md w-full space-y-10">
          <div className="flex flex-col items-center justify-center space-y-2">
            <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-muted-foreground mt-2">Studio Access</p>
          </div>
          
          <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm">
            <CardHeader className="space-y-2 pt-10 px-10">
              <CardTitle className="text-3xl font-headline">Welcome Back</CardTitle>
              <CardDescription className="font-light italic text-muted-foreground">Sign in to manage your events and refined collections.</CardDescription>
            </CardHeader>
            <CardContent className="p-10 pt-4 space-y-8">
              <form action={formAction} className="space-y-6">
                {state?.error && (
                  <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium">
                    {state.error}
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[9px] uppercase tracking-[0.2em] text-primary font-bold">Email Address</Label>
                  <Input 
                    id="email"
                    name="email"
                    type="email" 
                    placeholder="Email" 
                    required
                    className="h-12 bg-background border-none focus-visible:ring-1 focus-visible:ring-primary italic" 
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="password" className="text-[9px] uppercase tracking-[0.2em] text-primary font-bold">Password</Label>
                    <Link href="#" className="text-[9px] uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors font-bold">Forgot Access?</Link>
                  </div>
                  <Input 
                    id="password"
                    name="password"
                    type="password" 
                    placeholder="••••••••" 
                    required
                    className="h-12 bg-background border-none focus-visible:ring-1 focus-visible:ring-primary" 
                  />
                </div>
                
                <Button 
                  type="submit" 
                  disabled={isPending}
                  className="w-full h-14 bg-primary hover:bg-accent text-white font-semibold text-lg shadow-lg shadow-primary/10 mt-4 flex items-center justify-center gap-2"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Accessing...
                    </>
                  ) : (
                    'Access Dashboard'
                  )}
                </Button>
              </form>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
                <div className="relative flex justify-center text-[8px] uppercase tracking-[0.3em] font-bold"><span className="bg-white/50 px-6 text-muted-foreground">Secure Entry</span></div>
              </div>

              <div className="text-center text-sm font-light text-muted-foreground italic">
                New to EverAfter? <Link href="/register" className="text-primary font-bold hover:underline not-italic">Join the Studio</Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
