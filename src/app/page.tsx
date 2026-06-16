import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Briefcase, Sparkles, Megaphone, ChevronRight, Star, Quote, PenTool, MapPin, Mail, Phone } from 'lucide-react';
import { SERVICES, STATS, REVIEWS, LOCATIONS } from '@/app/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-headline font-bold text-primary">EverAfter</span>
            <span className="text-xs uppercase tracking-[0.2em] font-light text-muted-foreground mt-1">Photobooth</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
            <Link href="#reviews" className="text-sm font-medium hover:text-primary transition-colors">Kind Words</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild className="bg-primary hover:bg-accent text-white">
              <Link href="/register">Reserve Date</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative h-[85vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {heroImg?.imageUrl ? (
              <Image
                src={heroImg.imageUrl}
                alt="EverAfter Botanical"
                fill
                className="object-cover opacity-30"
                priority
                data-ai-hint="watercolor botanical"
              />
            ) : null}
          </div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl space-y-8">
              <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-[10px] uppercase tracking-[0.3em] font-bold">
                Timeless Moments Captured Naturally
              </div>
              <h1 className="text-6xl md:text-8xl font-headline leading-tight">
                EverAfter <br />
                <span className="italic text-primary">Photobooth</span>
              </h1>
              <p className="text-lg md:text-xl font-light text-muted-foreground max-w-xl italic">
                Preserve the moment.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button size="lg" asChild className="bg-primary text-white hover:bg-accent px-10 h-14 text-base font-semibold shadow-lg shadow-primary/20">
                  <Link href="/register">Begin Your Journey</Link>
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5 px-10 h-14 text-base">
                  View Experiences
                </Button>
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
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service, idx) => {
                const IconMap: any = { Heart, Briefcase, Sparkles, Megaphone };
                const Icon = IconMap[service.icon] || Heart;
                return (
                  <Card key={idx} className="border-none shadow-sm hover:shadow-xl transition-all group botanical-glow">
                    <CardContent className="p-10 space-y-6">
                      <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <Icon size={28} />
                      </div>
                      <h3 className="text-2xl font-headline">{service.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed font-light">{service.description}</p>
                      <Link href="/register" className="inline-flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-primary hover:gap-3 transition-all">
                        Discover <ChevronRight size={14} />
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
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
              {REVIEWS.map((review, idx) => (
                <Card key={idx} className="border-none shadow-lg bg-white overflow-hidden hover:-translate-y-1 transition-transform">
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
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="bg-primary hover:bg-accent text-white px-12 h-14 text-lg font-semibold shadow-xl shadow-primary/10">
                <Link href="/register">Begin Your Narrative</Link>
              </Button>
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl opacity-50" />
        </section>
      </main>

      <footer className="bg-white border-t py-24">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-16">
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
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Experience</h4>
            <ul className="space-y-4 text-sm text-muted-foreground font-light">
              <li>Botanical Frames</li>
              <li>Watercolor Filters</li>
              <li>Bespoke Props</li>
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary flex items-center gap-2">
              <MapPin size={12} /> Locations
            </h4>
            <ul className="space-y-4 text-sm text-muted-foreground font-light">
              {LOCATIONS.map((loc, idx) => (
                <li key={idx} className={`flex items-center gap-2 ${loc.status !== 'active' ? 'opacity-50 italic' : ''}`}>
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
          © 2024 EverAfter Photobooth. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
