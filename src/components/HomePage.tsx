"use client";

import React, { useMemo, useState } from "react";
import { CalendarPlus2, UsersRound, Presentation, TicketsPlane, Instagram, CalendarCheck2, MessageCircle, Facebook, Youtube, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { InfiniteHero } from "@/components/InfiniteHero";

type Service = {
  title: string;
  description: string;
  icon: React.ElementType;
  image: string;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

export interface HomePageProps {
  className?: string;
  style?: React.CSSProperties;
  defaultOpenQuote?: boolean;
}

function useServices(): Service[] {
  return useMemo(
    () => [
      {
        title: "Corporate Events",
        description:
          "Seamless offsites, summits, and holiday parties that reflect your brand and culture.",
        icon: Presentation,
        image:
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757675549484-ejgsvjn5bxj.png",
      },
      {
        title: "Weddings",
        description:
          "From intimate ceremonies to grand celebrations—every detail perfectly orchestrated.",
        icon: CalendarCheck2,
        image:
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757675574695-11iqgo3lnq7p.png",
      },
      {
        title: "Conferences",
        description:
          "Program design, speaker management, and attendee experience optimized end‑to‑end.",
        icon: Presentation,
        image:
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757675626742-jfizhnteim.png",
      },
      {
        title: "Concerts & Shows",
        description:
          "Production, ticketing, and crowd flow—engineered for unforgettable performances.",
        icon: TicketsPlane,
        image:
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757675667159-045scq9vjrl9.png",
      },
      {
        title: "Community Events",
        description:
          "Festivals, fundraisers, and pop‑ups that bring people together with ease.",
        icon: UsersRound,
        image:
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757675673856-ms7iycj9man.png",
      },
      {
        title: "Launch Parties",
        description:
          "Make a bold entrance for your product with experiential, share‑worthy moments.",
        icon: CalendarPlus2,
        image:
          "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757675774836-ydjhw9yjmip.png",
      },
    ],
    []
  );
}

function useTestimonials(): Testimonial[] {
  return useMemo(
    () => [
      {
        quote:
          "Flawless execution from start to finish. Our leadership summit ran smoother than ever.",
        name: "Jordan Smith",
        role: "VP Operations, Northwave",
        avatar:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
      },
      {
        quote:
          "They anticipated needs we didn't even know we had. The wedding was magical and stress-free.",
        name: "Ava Martinez",
        role: "Bride",
        avatar:
          "https://images.unsplash.com/photo-1541534401786-2077eed87a72?q=80&w=400&auto=format&fit=crop",
      },
      {
        quote:
          "Attendance hit a record high and feedback was outstanding. A+ logistics and stage management.",
        name: "Daniel Lee",
        role: "Conference Director, TechPulse",
        avatar:
          "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop",
      },
    ],
    []
  );
}

export default function HomePage({ className, style, defaultOpenQuote = false }: HomePageProps) {
  const services = useServices();
  const testimonials = useTestimonials();

  const [open, setOpen] = useState(defaultOpenQuote);
  const [loading, setLoading] = useState(false);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);

  // Uploaded testimonial images (carousel)
  const testimonialImages = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663458755-hlwuh7je86k.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663461183-96jfenmftuq.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663464472-q7hidilpqfe.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663467078-sapccq3dva.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663469610-mm787d7hr0b.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663472056-8eaov9gl1n.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663474225-ilnn1c7sec.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663476927-f6ebcl7epei.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663479465-hz7i1u60c19.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663481856-phkbz8vy89.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663484465-e9azr9x00i7.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663486364-28l2hflv7o1.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663488884-h588xy55vzo.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663491507-sv3rb11qxhn.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663494171-4964n1wsty8.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757663496613-ir8q8vpt07p.png",
  ];

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = (fd.get("name") as string)?.trim();
    const email = (fd.get("email") as string)?.trim();
    const message = (fd.get("message") as string)?.trim();

    if (!name || !email || !message) {
      toast.error("Please complete all fields.");
      return;
    }

    const text = `Hello, I'm ${name} (${email}). I would like to request an event.\n\nDetails:\n${message}`;
    const url = `https://wa.me/919553176333?text=${encodeURIComponent(text)}`;
    window.location.href = url;
  }

  function scrollToServices() {
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className={["w-full max-w-full bg-background text-foreground", className].filter(Boolean).join(" ")} style={style}>
      {/* Hero */}
      <InfiniteHero
        onOpenQuote={() => setOpen(true)}
        onViewServices={scrollToServices}
      />

      {/* Testimonials */}
      <section id="testimonials" aria-label="Testimonials" className="border-t border-border bg-background">
        <div className="container max-w-7xl py-12 sm:py-16 md:py-20">
          <header className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Testimonials
              </span>
            </h2>
            <p className="mt-3 text-muted-foreground">What our clients say about us.</p>
          </header>

          <div className="mt-8 overflow-hidden">
            <div className="flex gap-4 md:gap-6 w-[200%] animate-[marquee-left_35s_linear_infinite] hover:[animation-play-state:paused]">
              {[...testimonialImages, ...testimonialImages].map((src, i) => (
                <div key={i} className="shrink-0">
                  <img
                    src={src}
                    alt="Client testimonial"
                    loading="lazy"
                    onClick={() => setPreviewSrc(src)}
                    className="h-44 sm:h-52 md:h-56 w-auto rounded-xl border border-border bg-card object-contain cursor-zoom-in"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Preview Dialog */}
      <Dialog open={!!previewSrc} onOpenChange={(o) => !o && setPreviewSrc(null)}>
        <DialogContent className="bg-card text-foreground border-border sm:max-w-3xl md:max-w-4xl">
          <button
            type="button"
            aria-label="Close"
            onClick={() => setPreviewSrc(null)}
            className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card/80 hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="max-h-[80vh] w-full overflow-hidden rounded-md">
            {previewSrc && (
              <img
                src={previewSrc}
                alt="Enlarged testimonial"
                className="mx-auto h-auto max-h-[80vh] w-auto max-w-full object-contain"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Companies we have partnered with */}
      <section id="partners" aria-label="Companies we have partnered with" className="border-t border-border bg-background">
        <div className="container max-w-7xl py-8 sm:py-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
            <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Companies we have partnered with
            </span>
          </h2>
        </div>
        <img
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757673001898-bb0ada72bb.png"
          alt="Partner companies logos"
          className="w-full h-auto"
          loading="lazy"
        />
      </section>

      {/* Services */}
      <section id="services" aria-label="Services" className="border-t border-border bg-background">
        <div className="container max-w-7xl py-12 sm:py-16 md:py-20">
          <header className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Services built for unforgettable moments
              </span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              Every engagement is crafted to your goals with meticulous planning, creative storytelling, and operational excellence.
            </p>
          </header>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Card key={s.title} className="group bg-card/80 hover:bg-card transition-colors border-border">
                <div className="relative">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-t-xl">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/0 to-transparent" />
                  </div>
                </div>
                <CardHeader className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <s.icon className="h-4 w-4 text-secondary" aria-hidden="true" />
                    <span className="min-w-0 truncate">{s.title}</span>
                  </div>
                  <CardTitle className="text-lg text-foreground">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground">
                    {s.description}
                  </p>
                  <div className="mt-4">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-foreground hover:bg-muted"
                      onClick={() => setOpen(true)}
                      aria-label={`Get a quote for ${s.title}`}
                    >
                      Get a quote
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer aria-label="Footer" className="border-t border-border bg-background">
        <div className="container max-w-7xl py-10">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757600659066-4xliwythymn.png"
                  alt="Perfect Event Management logo"
                  className="h-8 w-8 rounded-full ring-2 ring-primary shadow-md"
                />
                <span className="text-lg font-semibold">Perfect Event Management</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground max-w-prose">
                Premium event strategy, design, and production. We bring your vision to life—on time, on budget, and beyond expectations.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <a
                  href="https://www.instagram.com/perfecteventmanagement14/profilecard/?igsh=OGhyeXc5dHdjMm90"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Perfect Event Management on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://wa.me/c/917842839103"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Message us on WhatsApp"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://www.facebook.com/anand.nandu.378?mibextid=ZbWKwL"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Perfect Event Management on Facebook"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://www.youtube.com/@perfecteventmanagement5144"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit Perfect Event Management on YouTube"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Contact</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="mailto:Perfecteventmanagement14@gmail.com" className="hover:text-foreground">
                      Perfecteventmanagement14@gmail.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+917842839103" className="hover:text-foreground">
                      +91 7842839103
                    </a>
                  </li>
                  <li>
                    <a href="tel:+919553176333" className="hover:text-foreground">
                      +91 95531 76333
                    </a>
                  </li>
                  <li>
                    <a href="https://www.Perfecteventmanagement.com" target="_blank" rel="noreferrer" className="hover:text-foreground">
                      www.Perfecteventmanagement.com
                    </a>
                  </li>
                  <li className="text-left">
                    Kothapet, Dilsukhnagar, Hyderabad.
                  </li>
                  <li>
                    <button
                      onClick={() => setOpen(true)}
                      className="text-left hover:text-foreground"
                    >
                      Request a proposal
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">Quick links</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li>
                    <button className="text-left hover:text-foreground" onClick={scrollToServices}>
                      Services
                    </button>
                  </li>
                  <li>
                    <button className="text-left hover:text-foreground" onClick={() => setOpen(true)}>
                      Get a quote
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Perfect Event Management. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Quote Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card text-foreground border-border sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground">Plan your event</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Tell us a bit about your event. We'll respond within 1 business day.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Your full name"
                className="bg-input border-border text-foreground"
                autoComplete="name"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@company.com"
                className="bg-input border-border text-foreground"
                autoComplete="email"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Event details</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Date, location, estimated guests, event type..."
                className="bg-input border-border text-foreground min-h-[96px]"
                required
              />
            </div>
            <DialogFooter className="gap-2 sm:gap-3">
              <Button
                type="button"
                variant="outline"
                className="border-border bg-card hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-primary text-primary-foreground hover:opacity-90"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send request"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}