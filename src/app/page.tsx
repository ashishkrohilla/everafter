import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Briefcase, Sparkles, Megaphone, ChevronRight, CheckCircle2 } from 'lucide-react';
import { SERVICES, STATS, PACKAGES } from '@/app/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 glass-card">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-headline font-bold text-primary">EverAfter</span>
            <span className="text-xs uppercase tracking-[0.2em] font-light text-muted-foreground mt-1">Luxury</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
            <Link href="#packages" className="text-sm font-medium hover:text-primary transition-colors">Packages</Link>
            <Link href="#gallery" className="text-sm font-medium hover:text-primary transition-colors">Gallery</Link>
            <Link href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild className="bg-primary hover:bg-accent text-white">
              <Link href="/register">Book Now</Link>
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
                alt="Luxury Event"
                fill
                className="object-cover brightness-50"
                priority
                data-ai-hint="luxury wedding"
              />
            ) : (
              <div className="w-full h-full bg-muted animate-pulse" />
            )}
          </div>
          <div className="container mx-auto px-6 relative z-10 text-white">
            <div className="max-w-3xl space-y-6">
              <h1 className="text-5xl md:text-7xl font-headline leading-tight animate-in fade-in slide-in-from-bottom-8 duration-700">
                Timeless Memories, <br />
                <span className="italic">Exquisite</span> Execution.
              </h1>
              <p className="text-lg md:text-xl font-light text-white/80 max-w-xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                EverAfter Luxury provides enterprise-grade photobooth experiences for the world's most prestigious events. From royal weddings to corporate galas.
              </p>
              <div className="flex flex-wrap gap-4 pt-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 px-8 h-14 text-base font-semibold">
                  Start Your Journey
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 h-14 text-base">
                  View Our Portfolio
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {STATS.map((stat, idx) => (
                <div key={idx} className="text-center space-y-2">
                  <p className="text-4xl md:text-5xl font-headline font-bold text-primary">{stat.value}</p>
                  <p className="text-sm uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl md:text-5xl font-headline">Tailored Experiences</h2>
              <p className="text-muted-foreground font-light">Whether it's a grand wedding or a bespoke corporate activation, we curate every detail to reflect your unique vision.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service, idx) => {
                const IconMap: any = { Heart, Briefcase, Sparkles, Megaphone };
                const Icon = IconMap[service.icon] || Heart;
                return (
                  <Card key={idx} className="border-none shadow-none bg-muted/20 hover:bg-muted/40 transition-colors group">
                    <CardContent className="p-8 space-y-4">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <Icon size={24} />
                      </div>
                      <h3 className="text-xl font-headline">{service.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                      <Link href="/register" className="inline-flex items-center text-xs font-semibold uppercase tracking-widest text-primary hover:gap-2 transition-all">
                        Explore <ChevronRight size={14} />
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Packages Section */}
        <section id="packages" className="py-24 bg-muted/20">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl md:text-5xl font-headline italic">The Collection</h2>
              <p className="text-muted-foreground font-light">Select the perfect level of luxury for your celebration.</p>
            </div>
            <div className="grid lg:grid-cols-3 gap-8">
              {PACKAGES.map((pkg, idx) => (
                <Card key={idx} className={`relative overflow-hidden border-none ${idx === 1 ? 'shadow-2xl scale-105 z-10' : 'shadow-xl'}`}>
                  {idx === 1 && (
                    <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold uppercase px-3 py-1 tracking-tighter">
                      Most Selected
                    </div>
                  )}
                  <CardContent className="p-10 space-y-8">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-headline">{pkg.name}</h3>
                      <p className="text-sm text-muted-foreground font-light">{pkg.description}</p>
                    </div>
                    <div className="text-4xl font-headline font-bold text-primary">
                      <span className="text-lg font-light align-top mr-1">$</span>
                      {pkg.price}
                      <span className="text-sm font-light text-muted-foreground ml-1">/ event</span>
                    </div>
                    <ul className="space-y-4">
                      {pkg.features.map((feature, fidx) => (
                        <li key={fidx} className="flex items-center gap-3 text-sm text-muted-foreground">
                          <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className={`w-full h-12 ${idx === 1 ? 'bg-primary' : 'bg-muted text-foreground hover:bg-muted/80'}`} asChild>
                      <Link href="/register">Reserve Now</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 bg-accent text-white relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10 text-center space-y-8">
            <h2 className="text-4xl md:text-6xl font-headline max-w-4xl mx-auto leading-tight">
              Ready to create your <span className="italic">Happily Ever After?</span>
            </h2>
            <p className="text-xl font-light text-white/70 max-w-2xl mx-auto">
              Join hundreds of elite event planners who trust EverAfter Luxury for their most important moments.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" className="bg-white text-accent hover:bg-white/90 px-10 h-14 text-base font-semibold shadow-xl">
                Book Your Date
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-10 h-14 text-base">
                Get a Custom Quote
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-headline font-bold text-primary">EverAfter</span>
              <span className="text-[10px] uppercase tracking-widest font-light text-muted-foreground mt-1">Luxury</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              Redefining the event experience with luxury photobooth solutions and enterprise-grade management software.
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Experience</h4>
            <ul className="space-y-4 text-sm text-muted-foreground font-light">
              <li><Link href="#" className="hover:text-primary transition-colors">Wedding Collection</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Corporate Gallery</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Luxury Backdrops</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Interactive Props</Link></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Company</h4>
            <ul className="space-y-4 text-sm text-muted-foreground font-light">
              <li><Link href="#" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Locations</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Reviews</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Career</Link></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Concierge</h4>
            <p className="text-sm text-muted-foreground font-light">Sign up for exclusive event inspiration and luxury updates.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Your Email" className="bg-muted/50 border-none px-4 py-2 text-sm w-full focus:ring-1 focus:ring-primary outline-none" />
              <Button size="sm" className="bg-primary text-white">Join</Button>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-20 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground uppercase tracking-widest font-light">
          <p>© 2024 EverAfter Luxury Photobooth. All Rights Reserved.</p>
          <div className="flex gap-8">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
