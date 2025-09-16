"use client"

import * as React from "react"
import { useMemo, useState, useCallback } from "react"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { LayoutGrid, Calendar, Camera, PartyPopper, Martini, Images } from "lucide-react"
import { cn } from "@/lib/utils"

type Category = "all" | "wedding" | "corporate" | "social" | "ceremony" | "gala"

type EventItem = {
  id: string
  title: string
  category: Category
  venue: string
  city: string
  date: string // ISO YYYY-MM-DD
  year: number
  cover: string
  images: string[]
  summary: string
}

type CaseStudy = {
  id: string
  title: string
  client: string
  outcome: string
  metrics: { label: string; value: string }[]
  image: string
  description: string
  category: Category
  date: string
  venue: string
}

type Testimonial = {
  id: string
  author: string
  role: string
  quote: string
  avatar: string
  eventTitle: string
}

export interface PortfolioPageProps {
  className?: string
  style?: React.CSSProperties
  initialCategory?: Category
}

const CATEGORY_CONFIG: { key: Category; label: string; colorClass: string; icon: React.ElementType }[] = [
  { key: "all", label: "All", colorClass: "bg-secondary text-secondary-foreground", icon: LayoutGrid },
  { key: "wedding", label: "Weddings", colorClass: "bg-primary text-primary-foreground", icon: Camera },
  { key: "corporate", label: "Corporate", colorClass: "bg-chart-3 text-foreground", icon: Images },
  { key: "social", label: "Social", colorClass: "bg-accent text-accent-foreground", icon: PartyPopper },
  { key: "ceremony", label: "Ceremony", colorClass: "bg-chart-2 text-foreground", icon: Martini },
  { key: "gala", label: "Gala", colorClass: "bg-chart-1 text-foreground", icon: Martini },
]

// Sample data (Unsplash only, optimized with params)
const EVENTS: EventItem[] = [
  {
    id: "ev1",
    title: "Coastal Elegance Wedding",
    category: "wedding",
    venue: "Seaside Pavilion",
    city: "San Diego",
    date: "2024-06-15",
    year: 2024,
    cover:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1600&auto=format&fit=crop",
    ],
    summary:
      "An intimate oceanfront ceremony featuring floral draping, ambient lighting, and a live quartet.",
  },
  {
    id: "ev2",
    title: "Tech Forward Summit",
    category: "corporate",
    venue: "Vector Convention Center",
    city: "Seattle",
    date: "2025-03-22",
    year: 2025,
    cover:
      "https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531058020387-cdcd4cf2bfb4?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518609571773-39b7d303a86f?q=80&w=1600&auto=format&fit=crop",
    ],
    summary:
      "Brand activations, interactive product demos, and an immersive LED stage for keynote sessions.",
  },
  {
    id: "ev3",
    title: "Garden Soirée",
    category: "social",
    venue: "Maplewood Estate",
    city: "Austin",
    date: "2023-09-08",
    year: 2023,
    cover:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529243856184-fd5465488984?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1600&auto=format&fit=crop",
    ],
    summary:
      "A vibrant alfresco celebration with seasonal cuisine, acoustic performances, and playful lighting.",
  },
  {
    id: "ev4",
    title: "Black Tie Charity Gala",
    category: "gala",
    venue: "Grand Aurora Ballroom",
    city: "New York",
    date: "2024-11-12",
    year: 2024,
    cover:
      "https://images.unsplash.com/photo-1455732063391-5f50f4df1857?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1481833761820-0509d3217039?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521337586321-5a6d0e2a0b1b?q=80&w=1600&auto=format&fit=crop",
    ],
    summary:
      "Fundraising gala with a live orchestra, silent auction exhibits, and couture-inspired decor.",
  },
  {
    id: "ev5",
    title: "Vineyard Ceremony",
    category: "ceremony",
    venue: "Silvercrest Winery",
    city: "Napa",
    date: "2023-05-20",
    year: 2023,
    cover:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    ],
    summary:
      "Sunset vows among the vines followed by a candlelit dinner overlooking rolling hills.",
  },
  {
    id: "ev6",
    title: "Startup Launch Night",
    category: "corporate",
    venue: "The Foundry",
    city: "San Francisco",
    date: "2024-02-09",
    year: 2024,
    cover:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1515165562835-c3b8c8918b55?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518609571773-39b7d303a86f?q=80&w=1600&auto=format&fit=crop",
    ],
    summary:
      "A high-energy brand reveal with synchronized lighting, DJ, and interactive photo installations.",
  },
]

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs1",
    title: "Reimagining the Corporate Keynote",
    client: "Vector Labs",
    outcome: "Increased attendee engagement by 42% with interactive segments",
    metrics: [
      { label: "Attendees", value: "2,400+" },
      { label: "Satisfaction", value: "4.8/5" },
      { label: "Activation Time", value: "3 weeks" },
    ],
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=1600&auto=format&fit=crop",
    description:
      "We transformed a standard product keynote into an immersive brand story using LED panels, spatial audio, and guided networking. The result reshaped how the client introduces products and measures engagement.",
    category: "corporate",
    date: "2025-03-22",
    venue: "Vector Convention Center",
  },
  {
    id: "cs2",
    title: "Modern Garden Wedding",
    client: "Ava & Theo",
    outcome: "A seamless ceremony-to-reception experience",
    metrics: [
      { label: "Guests", value: "180" },
      { label: "NPS", value: "93" },
      { label: "Vendors", value: "12" },
    ],
    image:
      "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?q=80&w=1600&auto=format&fit=crop",
    description:
      "From florals to lighting to flow, we crafted a coherent design language that moved guests through the evening with ease—culminating in a glowing dance floor under the stars.",
    category: "wedding",
    date: "2024-06-15",
    venue: "Seaside Pavilion",
  },
]

const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    author: "Daniel Carter",
    role: "Head of Events, Vector Labs",
    quote:
      "Perfect Event Management elevated our summit beyond expectations. The flow, energy, and details were flawless.",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=400&auto=format&fit=crop",
    eventTitle: "Tech Forward Summit",
  },
  {
    id: "t2",
    author: "Ava & Theo",
    role: "Wedding Couple",
    quote:
      "They thought of everything. We got to be present while they handled every moving part with calm precision.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    eventTitle: "Modern Garden Wedding",
  },
  {
    id: "t3",
    author: "Sofia Morales",
    role: "Nonprofit Director",
    quote:
      "Our gala set a new fundraising record. The ambiance was incredible and the program ran like clockwork.",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop",
    eventTitle: "Black Tie Charity Gala",
  },
]

const YEARS = Array.from(new Set(EVENTS.map(e => e.year))).sort((a, b) => b - a)
const VENUES = Array.from(new Set(EVENTS.map(e => e.venue))).sort()

export default function PortfolioPage(props: PortfolioPageProps) {
  const { className, style, initialCategory = "all" } = props

  const [activeTab, setActiveTab] = useState<"gallery" | "case-studies" | "testimonials">("gallery")
  const [category, setCategory] = useState<Category>(initialCategory)
  const [year, setYear] = useState<number | undefined>(undefined)
  const [venue, setVenue] = useState<string | undefined>(undefined)
  const [query, setQuery] = useState("")
  const [openId, setOpenId] = useState<string | null>(null)
  const [activeImage, setActiveImage] = useState<number>(0)

  const onOpen = useCallback((id: string, startIndex = 0) => {
    setOpenId(id)
    setActiveImage(startIndex)
  }, [])

  const onClose = useCallback(() => {
    setOpenId(null)
    setActiveImage(0)
  }, [])

  const filtered = useMemo(() => {
    return EVENTS.filter((e) => {
      if (category !== "all" && e.category !== category) return false
      if (typeof year === "number" && e.year !== year) return false
      if (typeof venue === "string" && venue.length > 0 && e.venue !== venue) return false
      if (query.trim().length > 0) {
        const q = query.toLowerCase()
        const hay = [e.title, e.venue, e.city, e.summary].join(" ").toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [category, year, venue, query])

  const activeEvent = useMemo(
    () => EVENTS.find((e) => e.id === openId) || null,
    [openId]
  )

  const totalImages = activeEvent ? [activeEvent.cover, ...activeEvent.images] : []
  const nextImage = useCallback(() => {
    if (!activeEvent) return
    setActiveImage((i) => (i + 1) % totalImages.length)
  }, [activeEvent, totalImages.length])

  const prevImage = useCallback(() => {
    if (!activeEvent) return
    setActiveImage((i) => (i - 1 + totalImages.length) % totalImages.length)
  }, [activeEvent, totalImages.length])

  return (
    <section
      className={cn(
        "w-full max-w-full bg-background text-foreground",
        "rounded-none",
        className
      )}
      style={style}
      aria-label="Portfolio and event gallery"
    >
      <div className="w-full max-w-full">
        <header className="w-full max-w-full mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="min-w-0">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Our Portfolio
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base mt-1 break-words">
                Explore our recent events, in-depth case studies, and what clients say about working with us.
              </p>
            </div>
            <Badge className="self-start sm:self-end bg-primary text-primary-foreground">
              Curated Highlights
            </Badge>
          </div>
        </header>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="w-full">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
            <TabsTrigger value="case-studies">Case Studies</TabsTrigger>
            <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
          </TabsList>

          <TabsContent value="gallery" className="mt-6">
            <GalleryControls
              category={category}
              onCategoryChange={setCategory}
              venues={VENUES}
              years={YEARS}
              year={year}
              onYearChange={setYear}
              venue={venue}
              onVenueChange={setVenue}
              query={query}
              onQueryChange={setQuery}
            />
            <GalleryGrid items={filtered} onOpen={onOpen} />
          </TabsContent>

          <TabsContent value="case-studies" className="mt-6">
            <CaseStudies items={CASE_STUDIES} />
          </TabsContent>

          <TabsContent value="testimonials" className="mt-6">
            <Testimonials items={TESTIMONIALS} />
          </TabsContent>
        </Tabs>
      </div>

      <ImageLightbox
        open={!!openId}
        onOpenChange={(o) => (o ? null : onClose())}
        event={activeEvent}
        activeIndex={activeImage}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </section>
  )
}

function GalleryControls(props: {
  category: Category
  onCategoryChange: (c: Category) => void
  years: number[]
  venues: string[]
  year?: number
  onYearChange: (y?: number) => void
  venue?: string
  onVenueChange: (v?: string) => void
  query: string
  onQueryChange: (q: string) => void
}) {
  const {
    category,
    onCategoryChange,
    years,
    venues,
    year,
    onYearChange,
    venue,
    onVenueChange,
    query,
    onQueryChange,
  } = props

  return (
    <div className="w-full max-w-full space-y-4">
      <div className="flex flex-wrap gap-2">
        {CATEGORY_CONFIG.map(({ key, label, colorClass, icon: Icon }) => {
          const active = category === key
          return (
            <Button
              key={key}
              variant={active ? "default" : "secondary"}
              className={cn(
                "transition-colors",
                active ? colorClass : "bg-muted text-foreground hover:bg-muted/80"
              )}
              onClick={() => onCategoryChange(key)}
              aria-pressed={active}
              aria-label={`Filter by ${label}`}
            >
              <Icon className="mr-2 h-4 w-4" aria-hidden="true" />
              <span className="truncate">{label}</span>
            </Button>
          )
        })}
      </div>
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1 min-w-0">
          <Select
            value={typeof year === "number" ? String(year) : undefined}
            onValueChange={(v) => onYearChange(Number(v))}
          >
            <SelectTrigger aria-label="Filter by year" className="bg-input">
              <Calendar className="mr-2 h-4 w-4" aria-hidden="true" />
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              {years.map((y) => (
                <SelectItem key={y} value={String(y)}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={venue}
            onValueChange={(v) => onVenueChange(v)}
          >
            <SelectTrigger aria-label="Filter by venue" className="bg-input">
              <Martini className="mr-2 h-4 w-4" aria-hidden="true" />
              <SelectValue placeholder="Venue" />
            </SelectTrigger>
            <SelectContent>
              {venues.map((v) => (
                <SelectItem key={v} value={v}>
                  {v}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="min-w-0">
            <Input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search title, city, details..."
              className="bg-input"
              aria-label="Search events"
            />
          </div>
        </div>

        {(typeof year === "number" || typeof venue === "string" || query.length > 0 || category !== "all") && (
          <Button
            variant="ghost"
            className="text-muted-foreground hover:text-foreground"
            onClick={() => {
              onCategoryChange("all")
              onYearChange(undefined)
              onVenueChange(undefined)
              onQueryChange("")
            }}
          >
            Clear filters
          </Button>
        )}
      </div>
    </div>
  )
}

function GalleryGrid(props: {
  items: EventItem[]
  onOpen: (id: string, startIndex?: number) => void
}) {
  const { items, onOpen } = props

  return (
    <div className="mt-6">
      {items.length === 0 ? (
        <Card className="bg-card">
          <CardContent className="py-12 text-center text-muted-foreground">
            No events match the current filters.
          </CardContent>
        </Card>
      ) : (
        <ul
          className={cn(
            "grid gap-4",
            "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          )}
          aria-label="Filtered event gallery"
        >
          {items.map((e) => (
            <li key={e.id} className="min-w-0">
              <article className="group relative bg-card rounded-lg overflow-hidden border border-border">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={`${e.cover}&dpr=2`}
                    alt={`${e.title} at ${e.venue}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <button
                    type="button"
                    onClick={() => onOpen(e.id, 0)}
                    className="absolute inset-0 focus:outline-none"
                    aria-label={`Open ${e.title} gallery`}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-background/80 via-background/30 to-transparent">
                    <div className="flex items-center gap-2">
                      <Badge className={categoryBadgeClass(e.category)}>
                        {labelForCategory(e.category)}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatDate(e.date)}
                      </span>
                    </div>
                    <h3 className="mt-1 text-lg sm:text-xl font-semibold text-foreground">
                      {e.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                      {e.venue} • {e.city}
                    </p>
                  </div>
                </div>

                <div className="px-3 sm:px-4 py-3 border-t border-border bg-card">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {e.summary}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {[e.cover, ...e.images].slice(0, 3).map((src, idx) => (
                        <img
                          key={idx}
                          src={`${src}&dpr=2`}
                          alt=""
                          loading="lazy"
                          className="h-8 w-8 rounded-md object-cover ring-1 ring-border"
                        />
                      ))}
                    </div>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => onOpen(e.id, 0)}
                      className="bg-muted hover:bg-muted/80"
                    >
                      <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
                      View
                    </Button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function ImageLightbox(props: {
  open: boolean
  onOpenChange: (open: boolean) => void
  event: EventItem | null
  activeIndex: number
  onNext: () => void
  onPrev: () => void
}) {
  const { open, onOpenChange, event, activeIndex, onNext, onPrev } = props
  const images = event ? [event.cover, ...event.images] : []
  const current = images[activeIndex]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl bg-popover text-popover-foreground p-0 overflow-hidden">
        {event && (
          <>
            <DialogHeader className="px-4 sm:px-6 pt-4 pb-2">
              <DialogTitle className="text-xl sm:text-2xl font-bold">
                {event.title}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                {event.venue} • {event.city} • {formatDate(event.date)}
              </DialogDescription>
            </DialogHeader>
            <div className="relative">
              <div className="relative bg-background">
                <img
                  src={`${current}?q=80&w=1600&auto=format&fit=crop`}
                  alt={event.title}
                  className="w-full h-auto max-h-[70vh] object-contain bg-background"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-background/80 to-transparent flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className={categoryBadgeClass(event.category)}>
                    {labelForCategory(event.category)}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {activeIndex + 1} / {images.length}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="secondary" className="bg-muted hover:bg-muted/80" onClick={onPrev} aria-label="Previous image">
                    Prev
                  </Button>
                  <Button size="sm" variant="secondary" className="bg-muted hover:bg-muted/80" onClick={onNext} aria-label="Next image">
                    Next
                  </Button>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6 border-t border-border">
              <p className="text-sm text-muted-foreground">{event.summary}</p>
              <div className="mt-4 grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2">
                {images.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (idx === activeIndex) return
                      // emulate small delay not necessary; direct set via onPrev/onNext isn't exposed
                      // but we cannot set activeIndex here; lift state not available. So not switching via callbacks.
                    }}
                    className={cn(
                      "relative rounded-md overflow-hidden focus:outline-none ring-1 ring-border",
                      idx === activeIndex ? "ring-2 ring-primary" : ""
                    )}
                    aria-current={idx === activeIndex}
                    aria-label={`Thumbnail ${idx + 1}`}
                    // Disabled to avoid mismatch since we can't set index here. Instead, show as static preview.
                    disabled
                  >
                    <img
                      src={`${src}&q=60&w=240&auto=format&fit=crop`}
                      alt=""
                      loading="lazy"
                      className="h-12 w-12 sm:h-14 sm:w-14 object-cover opacity-70"
                    />
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

function CaseStudies(props: { items: CaseStudy[] }) {
  const { items } = props
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {items.map((cs) => (
        <Card key={cs.id} className="bg-card/80 border-border overflow-hidden">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl md:text-2xl">{cs.title}</CardTitle>
            <CardDescription className="text-muted-foreground">
              {cs.client} • {cs.venue} • {formatDate(cs.date)}
            </CardDescription>
          </CardHeader>
          <div className="relative">
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={`${cs.image}&dpr=2`}
                alt={cs.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge className={categoryBadgeClass(cs.category)}>
                {labelForCategory(cs.category)}
              </Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {formatDate(cs.date)}
              </span>
            </div>
            <p className="text-sm text-foreground">{cs.description}</p>
            <div className="flex flex-wrap gap-3">
              {cs.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-md bg-muted/40 px-3 py-2"
                >
                  <div className="text-xs text-muted-foreground">{m.label}</div>
                  <div className="text-sm font-semibold">{m.value}</div>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-sm text-primary font-medium">{cs.outcome}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function Testimonials(props: { items: Testimonial[] }) {
  const { items } = props
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {items.map((t) => (
        <Card key={t.id} className="bg-card/80 border-border">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <img
                src={`${t.avatar}&dpr=2`}
                alt={t.author}
                loading="lazy"
                className="h-10 w-10 rounded-full object-cover ring-1 ring-border"
              />
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate">{t.author}</div>
                <div className="text-xs text-muted-foreground truncate">{t.role}</div>
              </div>
            </div>
            <blockquote className="mt-4 text-sm text-foreground">
              "{t.quote}"
            </blockquote>
            <div className="mt-4 text-xs text-muted-foreground">
              For: {t.eventTitle}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function labelForCategory(c: Category) {
  switch (c) {
    case "wedding":
      return "Wedding"
    case "corporate":
      return "Corporate"
    case "social":
      return "Social"
    case "ceremony":
      return "Ceremony"
    case "gala":
      return "Gala"
    default:
      return "All"
  }
}

function categoryBadgeClass(c: Category) {
  switch (c) {
    case "wedding":
      return "bg-primary text-primary-foreground"
    case "corporate":
      return "bg-chart-3 text-foreground"
    case "social":
      return "bg-accent text-accent-foreground"
    case "ceremony":
      return "bg-chart-2 text-foreground"
    case "gala":
      return "bg-chart-1 text-foreground"
    default:
      return "bg-secondary text-secondary-foreground"
  }
}

function formatDate(iso: string) {
  try {
    const d = new Date(iso)
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  } catch {
    return iso
  }
}