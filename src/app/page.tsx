'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Briefcase, Sparkles, Megaphone, GraduationCap, Music, ChevronRight, Star, Quote, PenTool, MapPin, Mail, Phone, Play, X, Maximize2, Image as ImageIcon } from 'lucide-react';
import { SERVICES, STATS, REVIEWS, LOCATIONS } from '@/app/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { getReviewsAction, Review } from '@/app/actions/reviews';
import { createClient } from '@/lib/supabase/client';
import { ReviewForm } from '@/components/ReviewForm';
import { getGalleryAction, GalleryData, MediaItem } from '@/app/actions/gallery';
import { getLocationsAction } from '@/app/actions/locations';

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef<any>(null);
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [user, setUser] = useState<any>(null);
  const [profileName, setProfileName] = useState<string>('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [galleryData, setGalleryData] = useState<GalleryData | null>(null);
  const [activeDiscoverService, setActiveDiscoverService] = useState<string | null>(null);
  const [lightboxMedia, setLightboxMedia] = useState<MediaItem | null>(null);
  const [locationsList, setLocationsList] = useState<any[]>([]);

  React.useEffect(() => {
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

    getReviewsAction().then(res => {
      if (res && res.length > 0) {
        setReviewsList(res);
      } else {
        // Fallback to static reviews if file is empty
        const fallbackReviews = REVIEWS.map((r, i) => ({
          id: `rev-${i}`,
          ...r
        }));
        setReviewsList(fallbackReviews);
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

  React.useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        setSeconds(0);
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
          setSeconds(prev => prev + 1);
        }, 1000);
      }).catch((err) => {
        console.log("Playback interrupted or blocked:", err);
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    // Calculate rotation angles (max 8 degrees for subtle effect)
    const rotateX = -(y / (box.height / 2)) * 8;
    const rotateY = (x / (box.width / 2)) * 8;
    
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.1s ease-out'
    });
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setSeconds(0);
    setTiltStyle({
      transform: `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      transition: 'transform 0.5s ease-out'
    });
  };

  const formatTime = (secs: number) => {
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    return `00:${mm}:${ss}`;
  };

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
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
            <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">Our Story</Link>
            <Link href="#reviews" className="text-sm font-medium hover:text-primary transition-colors">Kind Words</Link>
          </nav>
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-foreground">Hello, {profileName}</span>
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

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section 
          className="relative min-h-[85vh] flex items-center overflow-hidden py-12 md:py-20 cursor-pointer bg-gradient-to-tr from-background via-muted/10 to-background"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Headings & CTA */}
              <div className="lg:col-span-7 space-y-8 animate-in fade-in slide-in-from-left-6 duration-700">
                <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-[10px] uppercase tracking-[0.3em] font-bold">
                  Timeless Moments Captured Instantly
                </div>
                <h1 className="text-6xl md:text-8xl font-headline leading-tight">
                  EverAfter <br />
                  <span className="italic text-primary font-light">Photobooth</span>
                </h1>
                <p className="text-lg md:text-xl font-light text-muted-foreground max-w-xl italic leading-relaxed">
                  Vintage charm meets modern clarity. Preserve the laughter, the styling, and the connections of your celebrations.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button size="lg" asChild className="bg-primary text-white hover:bg-accent px-10 h-14 text-base font-semibold shadow-lg shadow-primary/20">
                    <Link href="/dashboard/bookings/new">Begin Your Journey</Link>
                  </Button>
                  <Button 
                    asChild
                    size="lg" 
                    variant="outline" 
                    className="border-primary text-primary hover:bg-primary/5 px-10 h-14 text-base"
                  >
                    <Link href="/experiences">View Experiences</Link>
                  </Button>
                </div>
              </div>

              {/* Right Column: Video Polaroid Card */}
              <div 
                className="lg:col-span-5 flex justify-center items-center animate-in fade-in slide-in-from-right-6 duration-700 select-none relative py-8"
                style={{ perspective: '1000px' }}
              >
                {/* Glowing decorative background blob */}
                <div className="absolute w-60 h-60 bg-primary/10 rounded-full blur-3xl pointer-events-none z-0" />

                {/* Polaroid Frame */}
                <div 
                  className="relative w-[270px] bg-[#faf8f5] p-3 pb-12 rounded-xl shadow-2xl border border-border/40 transition-all cursor-pointer group z-10"
                  style={tiltStyle}
                  onMouseEnter={handleMouseEnter}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Frosted Tape Deco */}
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-7 bg-white/40 backdrop-blur-[2px] shadow-sm border border-white/20 -rotate-2 group-hover:rotate-0 transition-transform duration-500 z-20 pointer-events-none" />

                  {/* 9:16 Video Container */}
                  <div className="relative w-full aspect-[9/16] bg-black rounded-lg overflow-hidden border border-border/10">
                    <video
                      ref={videoRef}
                      src="/video-bg.mp4"
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover opacity-100"
                      preload="auto"
                    />

                    {/* Viewfinder Overlays */}
                    {/* Corners */}
                    <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white/60 pointer-events-none animate-in fade-in duration-300" />
                    <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white/60 pointer-events-none animate-in fade-in duration-300" />
                    <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white/60 pointer-events-none animate-in fade-in duration-300" />
                    <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white/60 pointer-events-none animate-in fade-in duration-300" />

                    {/* Live REC Indicator */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] tracking-widest text-white font-mono pointer-events-none">
                      <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-white/40'}`} />
                      {isPlaying ? 'REC' : 'STANDBY'}
                    </div>

                    {/* Time Counter Overlay */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-md text-[11px] font-mono tracking-wider text-white/90 pointer-events-none">
                      {formatTime(seconds)}
                    </div>
                  </div>

                  {/* Polaroid handwritten-style label */}
                  <div className="absolute bottom-4 left-0 right-0 text-center flex flex-col items-center justify-center pointer-events-none">
                    <span className="font-serif italic text-primary/80 text-lg font-medium tracking-wide">
                      {isPlaying ? "capturing magic..." : "hover to begin"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-white/40 border-y">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
              {STATS.map((stat, idx) => (
                <div key={idx} className="text-center space-y-2">
                  <p className="text-5xl md:text-6xl font-headline font-bold text-primary">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
              <h2 className="text-4xl md:text-6xl font-headline">Bespoke Curation</h2>
              <p className="text-muted-foreground font-light italic">A tailored collection of experiences for every milestone.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((service, idx) => {
                const IconMap: any = { Heart, Briefcase, Sparkles, Megaphone, GraduationCap, Music };
                const Icon = IconMap[service.icon] || Heart;
                return (
                  <Card key={idx} className="border-none shadow-sm hover:shadow-xl transition-all group botanical-glow">
                    <CardContent className="p-10 space-y-6">
                      <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <Icon size={28} />
                      </div>
                      <h3 className="text-2xl font-headline">{service.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed font-light">{service.description}</p>
                      <button 
                        onClick={() => setActiveDiscoverService(service.title)}
                        className="inline-flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-primary hover:gap-3 transition-all cursor-pointer font-bold text-primary focus:outline-none"
                      >
                        Discover <ChevronRight size={14} />
                      </button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>



        {/* Discover Service Modal */}
        {activeDiscoverService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-300">
            <div className="bg-[#f8f8f3] rounded-3xl max-w-4xl w-full max-h-[85vh] overflow-hidden shadow-2xl flex flex-col border border-primary/10">
              {/* Modal Header */}
              <div className="p-8 border-b flex items-center justify-between bg-primary/5">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold">Past Event Captures</span>
                  <h3 className="text-2xl font-headline font-semibold text-primary">{activeDiscoverService}</h3>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setActiveDiscoverService(null)} 
                  className="text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-full"
                >
                  <X size={20} />
                </Button>
              </div>

              {/* Modal Content / Gallery */}
              <div className="p-8 overflow-y-auto flex-grow">
                {!galleryData?.services[activeDiscoverService] || galleryData.services[activeDiscoverService].length === 0 ? (
                  <div className="text-center py-20 text-muted-foreground italic font-light">
                    No past event media has been uploaded for this service yet.
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {galleryData.services[activeDiscoverService].map((item) => (
                      <div 
                        key={item.id} 
                        onClick={() => setLightboxMedia(item)}
                        className="group relative aspect-video bg-black rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                      >
                        {item.type === 'video' ? (
                          <div className="w-full h-full relative">
                            <video 
                              src={item.url} 
                              muted 
                              loop 
                              playsInline 
                              autoPlay 
                              className="w-full h-full object-cover opacity-80" 
                            />
                            <div className="absolute top-3 left-3 bg-primary text-white p-1.5 rounded-full">
                              <Play size={12} fill="currentColor" />
                            </div>
                          </div>
                        ) : (
                          <div className="w-full h-full relative">
                            <Image src={item.url} alt={item.caption} fill className="object-cover opacity-90" sizes="(max-width: 768px) 100vw, 50vw" />
                            <div className="absolute top-3 left-3 bg-primary text-white p-1.5 rounded-full">
                              <ImageIcon size={12} />
                            </div>
                          </div>
                        )}
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/60 text-white text-[11px] font-light italic opacity-0 group-hover:opacity-100 transition-opacity">
                          {item.caption}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t bg-muted/20 flex justify-end">
                <Button onClick={() => setActiveDiscoverService(null)} className="bg-primary hover:bg-accent text-white px-6">
                  Close Gallery
                </Button>
              </div>
            </div>
          </div>
        )}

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

        {/* About Us Section */}
        <section id="about" className="py-32 bg-white/40 border-t">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              {/* Left Column: Visual/Title */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-[10px] uppercase tracking-[0.3em] font-bold">
                  The Hearts Behind the Lens
                </div>
                <h2 className="text-4xl md:text-6xl font-headline leading-tight">
                  Our Story
                </h2>
                <p className="text-muted-foreground font-light italic text-base leading-relaxed">
                  Three friends, one shared vision: capturing life's happiest moments and preserving them "ever after."
                </p>
                {/* Polaroid Stack */}
                <div className="pt-4 hidden lg:block animate-in fade-in duration-500">
                  <div className="relative w-64 bg-[#faf8f5] p-3.5 rounded-lg shadow-xl border border-border/40 -rotate-3 hover:rotate-0 transition-all duration-500 group cursor-pointer">
                    <div className="relative w-full aspect-[3/4] bg-muted rounded overflow-hidden border border-border/10">
                      <Image
                        src="/photo-strip.jpg"
                        alt="EverAfter Team Photo Strip"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="256px"
                      />
                    </div>
                    <div className="flex items-center justify-center pt-4 pb-1">
                      <span className="font-headline font-bold text-[#24211e] text-[10px] tracking-wider">three friends. one camera.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative Copy */}
              <div className="lg:col-span-7 space-y-8 text-muted-foreground font-light text-base leading-relaxed">
                <p>
                  Hi! We’re the team behind <strong className="text-primary font-medium">Everafter Photobooth</strong>—three friends who turned a shared passion for photography, events, and creating memorable experiences into something we truly love. What started as an idea among friends quickly grew into a mission: to make every celebration more fun, interactive, and unforgettable.
                </p>
                <p>
                  Over the years, we’ve seen how a single photo can capture genuine laughter, emotions, and moments that people cherish long after an event ends. That’s why we created Everafter Photobooth—to give guests more than just pictures. We wanted to create an experience where people can come together, have fun, and leave with memories they can hold in their hands.
                </p>
                <p>
                  Whether it’s a wedding, birthday, corporate event, college fest, or any special occasion, we treat every event as if it were our own. From setting up the booth to designing personalized photo templates and ensuring everything runs smoothly, we put our heart into every detail. For us, it’s not just about taking photos—it’s about being a small part of some of life’s happiest moments and helping create memories that truly last ever after.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Kind Words (Reviews) Section */}
        <section id="reviews" className="py-32 bg-primary/5">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
              <h2 className="text-4xl md:text-6xl font-headline italic">Kind Words</h2>
              <p className="text-muted-foreground font-light">The stories behind the memories we've preserved.</p>
            </div>
            <div className="grid lg:grid-cols-3 gap-10">
              {reviewsList.map((review, idx) => (
                <Card key={review.id || idx} className="border-none shadow-lg bg-white overflow-hidden hover:-translate-y-1 transition-transform">
                  <CardContent className="p-10 space-y-6 flex flex-col h-full">
                    <div className="flex items-center gap-1 text-primary">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <div className="relative">
                      <Quote className="absolute -top-2 -left-2 text-primary/10 w-12 h-12" />
                      <p className="text-sm text-muted-foreground leading-relaxed font-light italic relative z-10">
                        "{review.comment}"
                      </p>
                    </div>
                    <div className="mt-auto pt-6 border-t flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0 relative border border-primary/10">
                        {review.image && (
                          <Image src={review.image} alt={review.name} fill className="object-cover" />
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-headline font-bold text-primary">{review.name}</span>
                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">{review.role}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Write Your Own Story Section */}
        <section className="py-32 bg-white relative overflow-hidden">
          <div className="container mx-auto px-6 text-center space-y-8 relative z-10">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
              <PenTool size={28} />
            </div>
            <h2 className="text-4xl md:text-6xl font-headline">Write Your Own Story</h2>
            <p className="text-lg text-muted-foreground font-light italic max-w-2xl mx-auto">
              Every celebration is a unique narrative waiting to be told. Let us help you curate the magic of your next chapter with organic elegance.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 pt-4">
              {!showReviewForm ? (
                <Button 
                  onClick={() => {
                    if (user) {
                      setShowReviewForm(true);
                    } else {
                      window.location.href = '/register';
                    }
                  }}
                  size="lg" 
                  className="bg-primary hover:bg-accent text-white px-12 h-14 text-lg font-semibold shadow-xl shadow-primary/10"
                >
                  Begin Your Narrative
                </Button>
              ) : (
                <Card className="max-w-md w-full border border-border/40 shadow-xl text-left bg-[#f8f8f3] p-8">
                  <CardContent className="p-0">
                    <ReviewForm />
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl opacity-50" />
        </section>
      </main>

      <footer className="bg-white border-t py-24">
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
