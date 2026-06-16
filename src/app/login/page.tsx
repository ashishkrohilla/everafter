import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-muted/20 flex flex-col">
      <div className="p-6">
        <Button variant="ghost" asChild className="text-muted-foreground">
          <Link href="/"><ChevronLeft size={18} className="mr-2" /> Back to Home</Link>
        </Button>
      </div>
      <div className="flex-grow flex items-center justify-center px-6 pb-20">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-headline font-bold text-primary">EverAfter</h1>
            <p className="text-xs uppercase tracking-[0.3em] font-light text-muted-foreground">Luxury Enterprise Platform</p>
          </div>
          
          <Card className="border-none shadow-2xl">
            <CardHeader className="space-y-1 pt-8 px-8">
              <CardTitle className="text-2xl font-headline">Welcome Back</CardTitle>
              <CardDescription className="font-light italic">Access your luxury event management dashboard.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-4 space-y-6">
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Email Address</Label>
                  <Input type="email" placeholder="alexander@luxe.com" className="h-12 bg-muted/30 border-none focus-visible:ring-primary" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Password</Label>
                    <Link href="#" className="text-[10px] uppercase tracking-widest text-primary font-bold hover:underline">Forgot?</Link>
                  </div>
                  <Input type="password" placeholder="••••••••" className="h-12 bg-muted/30 border-none focus-visible:ring-primary" />
                </div>
                <Button className="w-full h-12 bg-primary hover:bg-accent text-white font-semibold text-base mt-2" asChild>
                  <Link href="/dashboard">Sign In to Dashboard</Link>
                </Button>
              </form>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-muted" /></div>
                <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold"><span className="bg-white px-4 text-muted-foreground">Or Secure Login</span></div>
              </div>

              <div className="text-center text-sm font-light text-muted-foreground">
                Don't have an account? <Link href="/register" className="text-primary font-bold hover:underline">Register your interest</Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
