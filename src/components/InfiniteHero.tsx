"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Users } from "lucide-react";
import React from "react";

interface InfiniteHeroProps {
  onOpenQuote: () => void;
  onViewServices: () => void;
  className?: string;
}

const marqueeItems = [
  'Corporate Events',
  'Weddings',
  'Conferences',
  'Concerts',
  'Launch Parties',
  'Community',
  'Festivals',
  'Summits',
  'Offsites',
  'Gala Nights',
  'Brand Activations',
  'Trade Shows',
  'Award Ceremonies',
  'Private Parties',
  'Fundraisers',
  'Exhibitions'];


// Client-provided hero images (autoplay carousel)
const heroImages: string[] = [
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757941650632-o3eusoglq48.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757941657704-k6feyig1h1i.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757941662696-o6dnyxlqmf.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757941672775-t79k8v3nmir.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757941674472-a1lxhm1k3ym.jpg",
];


export const InfiniteHero = ({ onOpenQuote, onViewServices, className = "" }: InfiniteHeroProps) => {
  const [index, setIndex] = React.useState(0);
  const [origin, setOrigin] = React.useState("");

  React.useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % heroImages.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  return (
    <section aria-label="Hero" className={`relative overflow-hidden ${className}`}>
      {/* Background gradient decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-[500px] w-[500px] rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl" />
        </div>
        <div className="absolute left-1/4 top-1/3">
          <div className="h-[300px] w-[300px] rounded-full bg-gradient-to-r from-accent/20 to-primary/20 blur-2xl" />
        </div>
        <div className="absolute right-1/4 top-2/3">
          <div className="h-[350px] w-[350px] rounded-full bg-gradient-to-r from-secondary/20 to-accent/20 blur-2xl" />
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-16 sm:py-24 md:py-32">
        {/* Autoplay, looping, brandless video */}
        <div className="mb-10 overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          <div className="relative h-56 sm:h-64 md:h-80 lg:h-96 w-full">
            <iframe
              className="absolute inset-0 h-full w-full pointer-events-none"
              src={`https://www.youtube.com/embed/8U6bXC0ZckA?autoplay=1&mute=1&loop=1&playlist=8U6bXC0ZckA&controls=0&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&enablejsapi=1${origin ? `&origin=${encodeURIComponent(origin)}` : ""}`}
              title="Background video"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen; accelerometer; clipboard-write; gyroscope; web-share"
              referrerPolicy="strict-origin-when-cross-origin" />

          </div>
        </div>

        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Left column: Content */}
          <div className="space-y-6">
            {/* Logo */}
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757600659066-4xliwythymn.png"
              alt="Perfect Event Management logo"
              className="h-16 w-16 rounded-full ring-2 ring-primary shadow-md"
              loading="eager" />


            {/* Badge */}
            <div className="inline-flex items-center rounded-full border border-border bg-card/70 px-3 py-1 text-sm text-muted-foreground">
              <Calendar className="mr-2 h-4 w-4 text-primary" />
              Event Management Specialists
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Perfect events,
              <br />
              perfectly executed.
            </h1>

            {/* Subheading */}
            <p className="text-lg text-muted-foreground sm:text-xl">
              Seamless planning, stunning design, and stress-free production for corporate events, weddings, conferences, concerts, and more.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-6">
              <Button
                size="lg"
                onClick={onOpenQuote}
                className="group">

                Plan your event
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={onViewServices}>

                View services
              </Button>
            </div>

            {/* Trust metrics */}
            <div className="mt-12 grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Events Executed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-secondary !whitespace-pre-line">100%</p>
                <p className="text-sm text-muted-foreground">Client Satisfaction</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">15+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Right column: Visual */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-2xl">
              <div className="relative h-[18rem] sm:h-[22rem] md:h-[26rem] w-full overflow-hidden rounded-xl">
                {heroImages.map((src, i) =>
                <img
                  key={src}
                  src={src}
                  alt="Client event"
                  className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${index === i ? 'opacity-100' : 'opacity-0'}`}
                  loading={i === 0 ? 'eager' : 'lazy'} />

                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-background/10" />
                {/* Dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                  {heroImages.map((_, i) =>
                  <span
                    key={i}
                    className={`h-1.5 w-1.5 rounded-full ${index === i ? 'bg-primary' : 'bg-muted'}`} />

                  )}
                </div>
              </div>
              <div className="absolute bottom-6 right-6 rounded-xl border border-border bg-card/90 p-4 shadow-lg backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-primary/20 p-2">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Trusted by 1000+</p>
                    <p className="text-xs text-muted-foreground">Happy clients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee rows */}
      <div className="relative mt-16 space-y-4">
        {/* Top marquee - Left to right */}
        <div className="relative overflow-hidden whitespace-nowrap [mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_80%,transparent_100%)]">
          <div className="animate-[marquee-left_35s_linear_infinite] inline-block">
            {marqueeItems.concat(marqueeItems).map((item, index) =>
            <span
              key={`left-${index}`}
              className="inline-flex items-center rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors mr-4">

                {item}
              </span>
            )}
          </div>
        </div>

        {/* Bottom marquee - Right to left */}
        <div className="relative overflow-hidden whitespace-nowrap [mask-image:linear-gradient(to_left,transparent_0%,black_20%,black_80%,transparent_100%)]">
          <div className="animate-[marquee-right_28s_linear_infinite] inline-block">
            {marqueeItems.concat(marqueeItems).map((item, index) =>
            <span
              key={`right-${index}`}
              className="inline-flex items-center rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors ml-4">

                {item}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>);

};