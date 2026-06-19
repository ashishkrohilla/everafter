'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, Play, X, Image as ImageIcon, MapPin, Mail, Phone } from 'lucide-react';
import { getGalleryAction, GalleryData, MediaItem } from '@/app/actions/gallery';
import { getLocationsAction } from '@/app/actions/locations';
import { LOCATIONS } from '@/app/lib/mock-data';
import { createClient } from '@/lib/supabase/client';

export default function ExperiencesPage() {
  const [user, setUser] = useState<any>(null);
  const [profileName, setProfileName] = useState<string>('');
  const [galleryData, setGalleryData] = useState<GalleryData | null>(null);
  const [lightboxMedia, setLightboxMedia] = useState<MediaItem | null>(null);
  const [locationsList, setLocationsList] = useState<any[]>([]);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      setUser(user);
      if (user) {
        let name = user.user_metadata?.full_name || '';
        if (!name) {
          name = user.email?.split('@')[0] || '';
        }
        try {
          const { data: profile } = await supabase
            .from('profiles')
            .select('full_name')
            .eq('id', user.id)
            .single();
          if (profile?.full_name) {
            name = profile.full_name;
          }
        } catch (e) {
          console.error("Error fetching profile name:", e);
        }
        setProfileName(name);
      }
    });

    getGalleryAction().then(data => {
      setGalleryData(data);
    });

    getLocationsAction().then(res => {
      if (res && res.length > 0) {
        setLocationsList(res);
      } else {
        setLocationsList(LOCATIONS);
      }
    });
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 relative flex-shrink-0">
              <Image src="/logo.png" alt="Everafter Logo" fill className="object-contain" priority />
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-primary text-lg leading-none">EverAfter</span>
              <span className="text-[8px] uppercase tracking-[0.3em] text-muted-foreground font-bold mt-1">Photobooth</span>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild className="text-muted-foreground hover:bg-primary/5 hover:text-primary">
              <Link href="/"><ChevronLeft size={16} className="mr-1" /> Back to Home</Link>
            </Button>
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-foreground hidden sm:inline">Hello, {profileName}</span>
                <Button 
                  onClick={async () => {
                    const supabase = createClient();
                    await supabase.auth.signOut();
                    window.location.reload();
                  }}
                  className="bg-destructive hover:bg-destructive/90 text-white"
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/login">Sign In</Link>
                </Button>
                <Button asChild className="bg-primary hover:bg-accent text-white">
                  <Link href="/register">Reserve Date</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary">Past Experiences</h1>
            <p className="text-muted-foreground font-light italic">
              Step inside a few of our most cherished, high-fidelity setups and dynamic activations.
            </p>
          </div>

          {!galleryData?.experiences || galleryData.experiences.length === 0 ? (
            <div className="text-center py-24 text-muted-foreground italic font-light animate-in fade-in">
              No past experiences uploaded yet.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {galleryData.experiences.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => setLightboxMedia(item)}
                  className="group relative aspect-video bg-black rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer botanical-glow"
                >
                  {item.type === 'video' ? (
                    <div className="w-full h-full relative">
                      <video 
                        src={item.url} 
                        muted 
                        loop 
                        playsInline
                        autoPlay
                        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" 
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                      <div className="absolute top-4 left-4 bg-primary text-white p-2 rounded-full shadow-lg">
                        <Play size={14} fill="currentColor" />
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full relative">
                      <Image 
                        src={item.url} 
                        alt={item.caption} 
                        fill 
                        className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" 
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                      <div className="absolute top-4 left-4 bg-primary text-white p-2 rounded-full shadow-lg">
                        <ImageIcon size={14} />
                      </div>
                    </div>
                  )}
                  {/* Caption Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-xs text-white/90 font-light italic">
                      {item.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Fullscreen Lightbox */}
      {lightboxMedia && (
        <div 
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/95 p-4 animate-in fade-in duration-200"
          onClick={() => setLightboxMedia(null)}
        >
          <button 
            onClick={() => setLightboxMedia(null)}
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors focus:outline-none"
          >
            <X size={24} />
          </button>
          
          <div 
            className="max-w-5xl w-full max-h-[80vh] flex flex-col items-center justify-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[70vh] flex items-center justify-center">
              {lightboxMedia.type === 'video' ? (
                <video src={lightboxMedia.url} className="max-w-full max-h-full rounded-lg" controls autoPlay />
              ) : (
                <div className="relative w-full h-full">
                  <Image src={lightboxMedia.url} alt={lightboxMedia.caption} fill className="object-contain rounded-lg" />
                </div>
              )}
            </div>
            {lightboxMedia.caption && (
              <p className="text-white/90 text-sm font-light italic text-center max-w-xl px-4">
                {lightboxMedia.caption}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t py-24 mt-auto">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-16">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-headline font-bold text-primary">EverAfter</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-light text-muted-foreground mt-2">Photobooth</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed font-light italic">
              Preserve the moment.
            </p>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary flex items-center gap-2">
              <MapPin size={12} /> Locations
            </h4>
            <ul className="space-y-4 text-sm text-muted-foreground font-light">
              {locationsList.map((loc, idx) => (
                <li key={loc.id || idx} className={`flex items-center gap-2 ${loc.status !== 'active' ? 'opacity-50 italic' : ''}`}>
                  <div className={`w-1 h-1 rounded-full ${loc.status === 'active' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                  {loc.name} {loc.status !== 'active' && <span className="text-[8px] uppercase tracking-tighter">— {loc.status}</span>}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Contact Us</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0">
                  <Mail size={14} />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Email</span>
                  <Link href="mailto:everaftermumbai@gmail.com" className="text-sm text-primary hover:underline font-light italic">everaftermumbai@gmail.com</Link>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0">
                  <Phone size={14} />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Call Us</span>
                  <Link href="tel:+919321299060" className="text-sm text-primary hover:underline font-light">+91 93212 99060</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-24 pt-10 border-t text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold text-center">
          © 2026 EverAfter Photobooth. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
