import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Briefcase, Sparkles, Megaphone, ChevronRight, CheckCircle2 } from 'lucide-react';
import { SERVICES, STATS, PACKAGES } from '@/app/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 glass-card">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-headline font-bold text-primary">EverAfter</span>
            <span className="text-xs uppercase tracking-[0.2em] font-light text-muted-foreground mt-1">Photobooth</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
            <Link href="#packages" className="text-sm font-medium hover:text-primary transition-colors">Packages</Link>
            <Link href="#gallery" className="text-sm font-medium hover:text-primary transition-colors">Gallery</Link>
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
        <section className="relative h-[90vh] flex items-center overflow-hidden bg-background">
          <div className="absolute inset-0 z-0 opacity-20">
            {heroImg?.imageUrl ? (
              <Image
                src={heroImg.imageUrl}
                alt="Botanical Background"
                fill
                className="object-cover"
                priority
                data-ai-hint="botanical watercolor"
              />
            ) : null}
          </div>
          <div className="container mx-auto px-6 relative z-10 text-foreground">
            <div className="max-w-3xl space-y-6">
              <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-[10px] uppercase tracking-[0.3em] font-bold mb-4">
                The New Standard of Celebration
              </div>
              <h1 className="text-6xl md:text-8xl font-headline leading-tight animate-in fade-in slide-in-from-bottom-8 duration-700">
                Everafter <br />
                <span className="italic text-primary">Photo Booth</span>
              </h1>
              <p className="text-lg md:text-xl font-light text-muted-foreground max-w-xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                Capturing the organic beauty of your most cherished moments. Our bespoke photobooth experiences blend botanical aesthetics with high-fidelity technology.
              </p>
              <div className="flex flex-wrap gap-4 pt-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
                <Button size="lg" className="bg-primary text-white hover:bg-accent px-10 h-14 text-base font-semibold shadow-lg shadow-primary/20">
                  Begin Your Journey
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5 px-10 h-14 text-base">
                  View Experiences
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 border-y bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
              {STATS.map((stat, idx) => (
                <div key={idx} className="text-center space-y-2 flex flex-col justify-center min-h-[120px]">
                  <p className={cn(
                    "font-headline font-bold text-primary/80 leading-tight transition-all",
                    stat.value.length > 10 ? "text-xl md:text-2xl" : "text-4xl md:text-6xl"
                  )}>
                    {stat.value}
                  </p>
                  <p className="text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
              <h2 className="text-4xl md:text-6xl font-headline">Bespoke Celebrations</h2>
              <p className="text-muted-foreground font-light text-lg italic">"A curated collection of experiences for every milestone."</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service, idx) => {
                const IconMap: any = { Heart, Briefcase, Sparkles, Megaphone };
                const Icon = IconMap[service.icon] || Heart;
                return (
                  <Card key={idx} className="border-none shadow-sm bg-white hover:shadow-xl hover:-translate-y-1 transition-all group">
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

        {/* Packages Section */}
        <section id="packages" className="py-32 bg-primary/5">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
              <h2 className="text-4xl md:text-6xl font-headline italic">The Selection</h2>
              <p className="text-muted-foreground font-light">Find the perfect harmony for your event.</p>
            </div>
            <div className="grid lg:grid-cols-3 gap-10">
              {PACKAGES.map((pkg, idx) => (
                <Card key={idx} className={`relative overflow-hidden border-none ${idx === 1 ? 'shadow-2xl scale-105 z-10' : 'shadow-lg'}`}>
                  {idx === 1 && (
                    <div className="absolute top-0 left-0 right-0 bg-primary text-white text-[10px] font-bold uppercase py-2 text-center tracking-[0.2em]">
                      Most Cherished Choice
                    </div>
                  )}
                  <CardContent className={`p-12 space-y-8 ${idx === 1 ? 'pt-16' : ''}`}>
                    <div className="space-y-3">
                      <h3 className="text-3xl font-headline">{pkg.name}</h3>
                      <p className="text-sm text-muted-foreground font-light italic">{pkg.description}</p>
                    </div>
                    <div className="text-5xl font-headline font-bold text-primary">
                      <span className="text-xl font-light align-top mr-1">$</span>
                      {pkg.price}
                      <span className="text-xs font-light text-muted-foreground ml-1 uppercase tracking-widest">/ experience</span>
                    </div>
                    <div className="h-px bg-border w-full" />
                    <ul className="space-y-5">
                      {pkg.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-start gap-4 text-sm text-muted-foreground font-light">
                          <CheckCircle2 size={18} className="text-primary mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className={`w-full h-14 text-base font-semibold ${idx === 1 ? 'bg-primary text-white hover:bg-accent' : 'bg-muted text-foreground hover:bg-primary hover:text-white transition-colors'}`} asChild>
                      <Link href="/register">Reserve Experience</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-24">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-16">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-headline font-bold text-primary">EverAfter</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-light text-muted-foreground mt-2">Photobooth</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed font-light italic">
              "We don't just take photos; we preserve the soul of your celebration with organic elegance."
            </p>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">The Experience</h4>
            <ul className="space-y-4 text-sm text-muted-foreground font-light">
              <li><Link href="#" className="hover:text-primary transition-colors">Botanical Frames</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Watercolor Filters</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Bespoke Props</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Live Curation</Link></li>
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Our Home</h4>
            <ul className="space-y-4 text-sm text-muted-foreground font-light">
              <li><Link href="#" className="hover:text-primary transition-colors">Our Philosophy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Galleried Works</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">The Studio</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Concierge</Link></li>
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Journal</h4>
            <p className="text-sm text-muted-foreground font-light">Sign up for our seasonal journal of inspiration.</p>
            <div className="flex flex-col gap-3">
              <input type="email" placeholder="Your Email" className="bg-background border-none px-4 py-3 text-sm w-full focus:ring-1 focus:ring-primary outline-none italic" />
              <Button className="bg-primary text-white w-full uppercase tracking-widest text-[10px]">Subscribe</Button>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-24 pt-10 border-t flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold">
          <p>© 2024 EverAfter Photobooth. All Rights Reserved.</p>
          <div className="flex gap-12">
            <Link href="#" className="hover:text-primary">Privacy</Link>
            <Link href="#" className="hover:text-primary">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
