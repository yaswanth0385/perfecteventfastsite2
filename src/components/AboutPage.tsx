"use client"

import * as React from "react"
import { History, Users, CalendarFold, Linkedin, Presentation, GalleryVertical, X } from "lucide-react"
import { Dialog, DialogContent, DialogTrigger, DialogClose } from "@/components/ui/dialog"

export type TeamMember = {
  id: string
  name: string
  role: string
  bio: string
  imageUrl: string
}

export interface AboutPageProps {
  className?: string
  style?: React.CSSProperties
  stats?: {
    eventsManaged: number
    yearsInBusiness: number
    satisfiedClients: number
  }
  team?: TeamMember[]
}

const defaultTeam: TeamMember[] = [
  {
    id: "tm1",
    name: "Ava Thompson",
    role: "Founder & Creative Director",
    bio: "Ava leads vision and creative strategy, crafting memorable experiences from concept to curtain call.",
    imageUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "tm2",
    name: "Noah Williams",
    role: "Head of Operations",
    bio: "Noah orchestrates logistics, vendor relations, and timelines to deliver flawless, on‑schedule events.",
    imageUrl:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "tm3",
    name: "Sophia Martinez",
    role: "Client Experience Lead",
    bio: "Sophia champions client advocacy and guest journeys, ensuring every detail feels thoughtful and personal.",
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "tm4",
    name: "Liam Chen",
    role: "Technical Producer",
    bio: "Liam engineers stage, lighting, and audiovisual to elevate atmosphere with precision and reliability.",
    imageUrl:
      "https://images.unsplash.com/photo-1547425260-79a2dbc8d9be?q=80&w=1200&auto=format&fit=crop",
  },
]

const defaultStats = {
  eventsManaged: 1200,
  yearsInBusiness: 12,
  satisfiedClients: 980,
}

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-px w-full bg-gradient-to-r from-primary via-secondary to-accent opacity-70"
    />
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
  ariaLabel,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  label: string
  value: string
  ariaLabel: string
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="rounded-xl bg-card/70 ring-1 ring-border p-5 transition-colors hover:bg-card focus-within:bg-card"
    >
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 ring-1 ring-border">
          <Icon className="size-5 text-primary" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <div className="text-2xl font-semibold tracking-tight text-foreground">{value}</div>
          <div className="text-sm text-muted-foreground">{label}</div>
        </div>
      </div>
    </div>
  )
}

export default function AboutPage({
  className,
  style,
  stats = defaultStats,
  team = defaultTeam,
}: AboutPageProps) {
  const combinedClassName = ["w-full", className].filter(Boolean).join(" ")

  return (
    <section className={combinedClassName} style={style} aria-labelledby="about-title">
      {/* Intro */}
      <div className="w-full max-w-5xl">
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary/15 via-secondary/15 to-accent/15 px-3 py-1 text-xs font-medium text-primary ring-1 ring-border">
            <Presentation className="size-3.5" aria-hidden="true" />
            About Perfect Event Management
          </span>
        </div>

        {/* Featured image */}
        <figure className="mb-6">
          <img
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757657039513-wfxs0jln1ai.png"
            alt="Anand Somala banner"
            className="block h-auto w-screen max-w-none relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]"
          />
          <figcaption className="mt-2 text-center text-sm font-bold text-primary">
            Anand Somala - CEO and Managing Director @perfecteventmanagement
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr,640px]">
          <div>
            <h1
              id="about-title"
              className="text-balance text-3xl font-extrabold leading-tight text-primary sm:text-4xl"
            >
              About Us – Anand Somala CEO and Managing Director
            </h1>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
              Founded in 2016 by Anand Somala and his close friends, Perfect Event Management stands as a testament to passion, creativity, and dedication in creating unforgettable experiences. Under the leadership of Anand, our Managing Director and CEO, the company has grown into one of the premier event management firms in the industry.
            </p>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
              Anand brings a wealth of expertise from his corporate career. Starting at ICICI Bank as a Bank Officer and later becoming a Relationship Manager, he honed strong skills in leadership and client relations. He then moved to Wipro, excelling in diverse roles and gaining valuable insights into strategic planning and execution. With this rich professional background, Anand envisioned Perfect Event Management as a platform to transform ordinary moments into extraordinary memories.
            </p>
          </div>
          <figure className="mx-auto md:mx-0 flex items-center gap-3 text-left">
            <Dialog>
              <DialogTrigger asChild>
                <button type="button" className="shrink-0">
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757681828295-7d1azc4kel7.png"
                    alt="Anand Somala"
                    className="h-[32rem] w-[32rem] cursor-zoom-in rounded-lg object-contain bg-muted/30 ring-2 ring-border transition hover:ring-primary"
                  />
                </button>
              </DialogTrigger>
              <DialogContent className="p-0 max-w-[100vw] sm:max-w-[100vw] bg-transparent">
                <div className="relative">
                  <img
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757681828295-7d1azc4kel7.png"
                    alt="Anand Somala"
                    className="mx-auto h-auto max-h-screen w-auto max-w-[100vw] rounded-lg object-contain"
                  />
                  <DialogClose aria-label="Close image" className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-md bg-muted/80 text-foreground ring-1 ring-border backdrop-blur hover:bg-muted">
                    <X className="size-5" aria-hidden="true" />
                  </DialogClose>
                </div>
              </DialogContent>
            </Dialog>
            <figcaption className="text-xs font-bold text-primary">
              Anand Somala - CEO and Managing Director @perfecteventmanagement
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="my-10">
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-primary via-secondary to-accent opacity-70"
        />
      </div>

      {/* Who We Are & Our Services */}
      <div className="mt-0 grid w-full grid-cols-1 gap-8 lg:grid-cols-2">
        <article
          aria-labelledby="who-we-are"
          className="rounded-xl bg-card/70 p-6 ring-1 ring-border"
        >
          <div className="flex items-center gap-2">
            <History className="size-4 text-secondary" aria-hidden="true" />
            <h2 id="who-we-are" className="text-xl font-bold tracking-tight">
              Who We Are
            </h2>
          </div>
          <p className="mt-3 text-pretty text-muted-foreground">
            Perfect Event Management is a premier event management company dedicated to delivering extraordinary, seamless, and impactful event experiences. With a passion for creativity, meticulous attention to detail, and a customer-first approach, we specialize in planning and executing a wide range of events, including:
          </p>
          <ul className="mt-4 grid list-disc gap-2 pl-5 text-muted-foreground">
            <li className="marker:text-secondary">Weddings</li>
            <li className="marker:text-secondary">Corporate Functions</li>
            <li className="marker:text-secondary">Festivals</li>
            <li className="marker:text-secondary">Private Celebrations</li>
          </ul>
          <div className="mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-primary via-secondary to-accent" />
        </article>

        <article
          aria-labelledby="our-services"
          className="rounded-xl bg-card/70 p-6 ring-1 ring-border"
        >
          <div className="flex items-center gap-2">
            <GalleryVertical className="size-4 text-secondary" aria-hidden="true" />
            <h2 id="our-services" className="text-xl font-bold tracking-tight">
              Our Services
            </h2>
          </div>
          <ul className="mt-3 grid list-disc gap-3 pl-5 text-muted-foreground">
            <li className="marker:text-secondary">
              <span className="text-foreground">Event Planning & Coordination</span> – Ensuring smooth execution by handling logistics, timelines, and communication between vendors, clients, and guests.
            </li>
            <li className="marker:text-secondary">
              <span className="text-foreground">Staffing Solutions</span> – Providing trained personnel such as coordinators, ushers, security, registration staff, and technicians.
            </li>
            <li className="marker:text-secondary">
              <span className="text-foreground">On-Site Management</span> – Experienced managers oversee every detail, address issues promptly, and keep events running according to plan.
            </li>
            <li className="marker:text-secondary">
              <span className="text-foreground">Vendor Management</span> – Coordinating catering, audiovisual, decorators, and other third-party vendors for timely delivery.
            </li>
            <li className="marker:text-secondary">
              <span className="text-foreground">Guest Services</span> – Assisting guests with registration, directions, hospitality, and enhancing overall guest experience.
            </li>
            <li className="marker:text-secondary">
              <span className="text-foreground">Post-Event Services</span> – Handling clean-up, feedback collection, and follow-up tasks to ensure a complete wrap-up.
            </li>
          </ul>
        </article>
      </div>

      <div className="my-10">
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-primary via-secondary to-accent opacity-70"
        />
      </div>

      {/* Our Promise */}
      <div className="w-full rounded-xl bg-card/70 p-6 ring-1 ring-border">
        <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <Presentation className="size-4 text-secondary" aria-hidden="true" />
          Our Promise
        </h2>
        <p className="mt-3 text-pretty text-muted-foreground">
          By providing a full spectrum of professional services, we ensure that every event is managed with creativity, precision, and excellence. Our mission is simple:
        </p>
        <blockquote className="mt-4 rounded-lg bg-muted/40 p-4 text-sm text-muted-foreground ring-1 ring-border">
          ✨ Let clients focus on enjoying the event while we handle the execution seamlessly.
        </blockquote>
      </div>

      <div className="my-10">
        <SectionDivider />
      </div>

      {/* Company stats */}
      <div
        className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        role="list"
        aria-label="Company statistics"
      >
        <StatCard
          icon={CalendarFold}
          label="Events Managed"
          value={Intl.NumberFormat().format(stats.eventsManaged)}
          ariaLabel={`${stats.eventsManaged} events managed`}
        />
        <StatCard
          icon={History}
          label="Years in Business"
          value={Intl.NumberFormat().format(stats.yearsInBusiness)}
          ariaLabel={`${stats.yearsInBusiness} years in business`}
        />
        <StatCard
          icon={Users}
          label="Satisfied Clients"
          value={Intl.NumberFormat().format(stats.satisfiedClients)}
          ariaLabel={`${stats.satisfiedClients} satisfied clients`}
        />
      </div>

      {/* Story & Mission */}
      <div className="mt-12 grid w-full grid-cols-1 gap-8 lg:grid-cols-2">
        <article
          aria-labelledby="our-story"
          className="rounded-xl bg-card/70 p-6 ring-1 ring-border"
        >
          <div className="flex items-center gap-2">
            <History className="size-4 text-secondary" aria-hidden="true" />
            <h2 id="our-story" className="text-xl font-bold tracking-tight">
              Our Story
            </h2>
          </div>
          <p className="mt-3 text-pretty text-muted-foreground">
            Perfect Event Management began with a simple idea: every event should feel effortless for
            hosts and unforgettable for guests. What started as a boutique operation has grown into
            a full-service team trusted by global brands and local communities alike. Over the years,
            we've refined a process that balances creativity with operational excellence—delivering
            on time, on budget, and beyond expectations.
          </p>
          <div className="mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-primary via-secondary to-accent" />
        </article>

        <article
          aria-labelledby="our-mission"
          className="rounded-xl bg-card/70 p-6 ring-1 ring-border"
        >
          <div className="flex items-center gap-2">
            <GalleryVertical className="size-4 text-secondary" aria-hidden="true" />
            <h2 id="our-mission" className="text-xl font-bold tracking-tight">
              Mission & Core Values
            </h2>
          </div>
          <ul className="mt-3 grid list-disc gap-3 pl-5 text-muted-foreground">
            <li className="marker:text-secondary">
              Client-first collaboration — we listen, align, and communicate clearly.
            </li>
            <li className="marker:text-secondary">
              Creative excellence — imaginative concepts grounded in real-world feasibility.
            </li>
            <li className="marker:text-secondary">
              Operational rigor — timelines, budgets, and vendor networks you can rely on.
            </li>
            <li className="marker:text-secondary">
              Sustainable choices — responsible partners and materials wherever possible.
            </li>
            <li className="marker:text-secondary">
              Inclusive experiences — welcoming environments for every guest.
            </li>
          </ul>
          <blockquote className="mt-5 rounded-lg bg-muted/40 p-4 text-sm text-muted-foreground ring-1 ring-border">
            Our mission is to design and deliver events that inspire connection and meaningful
            outcomes—every time.
          </blockquote>
        </article>
      </div>

      <div className="my-10">
        <SectionDivider />
      </div>

      {/* Expertise timeline / highlights */}
      <div className="w-full rounded-xl bg-card/70 p-6 ring-1 ring-border">
        <div className="flex items-center gap-2">
          <Presentation className="size-4 text-secondary" aria-hidden="true" />
          <h2 className="text-xl font-bold tracking-tight">Expertise & Highlights</h2>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-4 ring-1 ring-border">
            <h3 className="text-base font-semibold text-foreground">End-to-End Production</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Strategy, creative, vendor management, logistics, and onsite execution handled by one
              accountable team.
            </p>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-4 ring-1 ring-border">
            <h3 className="text-base font-semibold text-foreground">Corporate & Social Events</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Conferences, product launches, galas, weddings, and cultural festivals across diverse
              venues and scales.
            </p>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-4 ring-1 ring-border">
            <h3 className="text-base font-semibold text-foreground">Technical Mastery</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Stage design, lighting, sound, broadcast, and interactive installations engineered for
              reliability and impact.
            </p>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-4 ring-1 ring-border">
            <h3 className="text-base font-semibold text-foreground">Guest Experience</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Wayfinding, accessibility, hospitality, and programming that put people first.
            </p>
          </div>
        </div>
      </div>

      <div className="my-10">
        <SectionDivider />
      </div>

      {/* Closing CTA-like note (non-navigational, informative) */}
      <div className="w-full rounded-xl bg-card/70 p-6 ring-1 ring-border">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-foreground">
              Ready to plan your next event?
            </h3>
            <p className="mt-1 max-w-prose text-sm text-muted-foreground">
              We partner from strategy to showtime. Tell us your goals and we'll design a path to a
              remarkable experience.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="inline-flex select-none items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-3 py-2 text-xs font-semibold text-primary-foreground ring-1 ring-border">
              <CalendarFold className="size-3.5" aria-hidden="true" />
              Over {Intl.NumberFormat().format(stats.eventsManaged)} events delivered
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}