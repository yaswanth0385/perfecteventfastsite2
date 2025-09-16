"use client"

import React, { useMemo, useState } from "react"
import { Calendar, HandPlatter, Martini, Presentation, ConciergeBell, TicketPercent, Phone, ContactRound } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import clsx from "clsx"

type CategoryKey = "corporate" | "weddings" | "social" | "conferences" | "specialty"

interface ServicesPageProps {
  className?: string
  style?: React.CSSProperties
  defaultCategory?: CategoryKey
  showSearch?: boolean
  layout?: "compact" | "full"
}

interface Package {
  id: string
  name: string
  price: string
  description: string
  features: string[]
  highlight?: boolean
  ctaLabel?: string
}

interface ServiceCategory {
  key: CategoryKey
  label: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  image: string
  blurb: string
  features: string[]
  packages: Package[]
  comparison: {
    headers: string[]
    rows: { feature: string; values: Record<string, string | boolean> }[]
  }
}

const CATEGORIES: ServiceCategory[] = [
  {
    key: "corporate",
    label: "Corporate Events",
    icon: Presentation,
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=1600&auto=format&fit=crop",
    blurb:
      "From product launches to annual galas, we deliver polished corporate experiences that impress stakeholders and delight guests.",
    features: [
      "End-to-end project management",
      "Vendor and venue negotiations",
      "A/V production and stage design",
      "Run-of-show and staffing",
      "Sponsorship and branding integration",
    ],
    packages: [
      {
        id: "corp-basic",
        name: "Essentials",
        price: "From $3,500",
        description: "Professional coordination for small-scale corporate functions.",
        features: ["Venue sourcing", "Run-of-show", "Day-of coordination"],
      },
      {
        id: "corp-pro",
        name: "Professional",
        price: "From $7,500",
        description: "Comprehensive planning with premium vendor management.",
        features: ["All Essentials", "A/V coordination", "Stage management", "Brand assets"],
        highlight: true,
        ctaLabel: "Book Consultation",
      },
      {
        id: "corp-elite",
        name: "Executive",
        price: "Custom",
        description: "Bespoke executive experiences with white-glove delivery.",
        features: ["Creative direction", "Sponsor ops", "VIP handling", "On-site technical team"],
      },
    ],
    comparison: {
      headers: ["Essentials", "Professional", "Executive"],
      rows: [
        { feature: "Venue Sourcing", values: { Essentials: true, Professional: true, Executive: true } },
        { feature: "A/V Coordination", values: { Essentials: false, Professional: true, Executive: true } },
        { feature: "Creative Direction", values: { Essentials: false, Professional: false, Executive: true } },
        { feature: "Dedicated Producer", values: { Essentials: "Shared", Professional: "Dedicated", Executive: "Senior Team" } },
      ],
    },
  },
  {
    key: "weddings",
    label: "Weddings",
    icon: HandPlatter,
    image:
      "https://images.unsplash.com/photo-1460364157752-926555421a7e?q=80&w=1600&auto=format&fit=crop",
    blurb:
      "Timeless, personalized weddings—meticulous planning, thoughtful details, and seamless day-of execution.",
    features: [
      "Full or partial planning",
      "Design and concept styling",
      "Vendor selection and management",
      "Timeline and rehearsal",
      "Day-of coordination",
    ],
    packages: [
      {
        id: "wed-partial",
        name: "Partial Planning",
        price: "From $4,200",
        description: "Support for couples who have a vision and key vendors booked.",
        features: ["Timeline build", "Vendor coordination", "Rehearsal + day-of"],
      },
      {
        id: "wed-full",
        name: "Full Planning",
        price: "From $8,900",
        description: "All-inclusive planning with design, logistics, and vendor management.",
        features: ["Design board", "Budget tracking", "All vendor mgmt", "Month-of prep"],
        highlight: true,
      },
      {
        id: "wed-signature",
        name: "Signature",
        price: "Custom",
        description: "High-touch signature experiences for destination or multi-day weddings.",
        features: ["Multi-day events", "Guest concierge", "Travel logistics"],
      },
    ],
    comparison: {
      headers: ["Partial", "Full", "Signature"],
      rows: [
        { feature: "Design + Styling", values: { Partial: "Light", Full: "Comprehensive", Signature: "Bespoke" } },
        { feature: "Vendor Management", values: { Partial: "Selected", Full: "All", Signature: "All + Concierge" } },
        { feature: "Rehearsal + Day-of", values: { Partial: true, Full: true, Signature: true } },
        { feature: "Destination Support", values: { Partial: false, Full: "Optional", Signature: true } },
      ],
    },
  },
  {
    key: "social",
    label: "Social Celebrations",
    icon: Martini,
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1600&auto=format&fit=crop",
    blurb:
      "Birthdays, anniversaries, and milestone moments with stylish themes and effortless hosting.",
    features: [
      "Theme and decor styling",
      "Entertainment booking",
      "Catering coordination",
      "Invitations and RSVPs",
      "On-site coordination",
    ],
    packages: [
      {
        id: "soc-mini",
        name: "Mini",
        price: "From $1,500",
        description: "Small gatherings up to 50 guests with curated details.",
        features: ["Theme moodboard", "Vendor recs", "2 on-site coordinators"],
      },
      {
        id: "soc-classic",
        name: "Classic",
        price: "From $3,200",
        description: "Complete planning for memorable parties up to 150 guests.",
        features: ["Catering + bar", "Entertainment", "Decor + rentals"],
        highlight: true,
      },
      {
        id: "soc-grand",
        name: "Grand",
        price: "Custom",
        description: "Bigger productions with custom builds and live shows.",
        features: ["Custom builds", "Show calling", "Premium entertainment"],
      },
    ],
    comparison: {
      headers: ["Mini", "Classic", "Grand"],
      rows: [
        { feature: "Guest Capacity", values: { Mini: "≤ 50", Classic: "≤ 150", Grand: "150+" } },
        { feature: "Entertainment", values: { Mini: "Playlist/DJ", Classic: "DJ/Band", Grand: "Headline Acts" } },
        { feature: "Custom Fabrication", values: { Mini: false, Classic: "Optional", Grand: true } },
      ],
    },
  },
  {
    key: "conferences",
    label: "Conferences",
    icon: Calendar,
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1600&auto=format&fit=crop",
    blurb:
      "Content-rich conferences with smooth registration, engaging stages, and seamless sponsor operations.",
    features: [
      "Agenda and speaker ops",
      "Registration and ticketing",
      "Sponsor booths and branding",
      "A/V and streaming",
      "Volunteer and staffing",
    ],
    packages: [
      {
        id: "conf-core",
        name: "Core",
        price: "From $6,000",
        description: "Essential conference planning with registration and A/V coordination.",
        features: ["Registration", "Speaker ops", "Stage mgmt"],
      },
      {
        id: "conf-plus",
        name: "Plus",
        price: "From $12,000",
        description: "Extended services with sponsor management and multi-track support.",
        features: ["All Core", "Sponsor ops", "Multi-track support"],
        highlight: true,
      },
      {
        id: "conf-ultimate",
        name: "Ultimate",
        price: "Custom",
        description: "Large-scale production with broadcast-level streaming.",
        features: ["Broadcast streaming", "Expo management", "App + analytics"],
      },
    ],
    comparison: {
      headers: ["Core", "Plus", "Ultimate"],
      rows: [
        { feature: "Tracks", values: { Core: "Single", Plus: "Multi", Ultimate: "Multi + Expo" } },
        { feature: "Sponsorship", values: { Core: "Basic", Plus: "Advanced", Ultimate: "Enterprise" } },
        { feature: "Streaming", values: { Core: "Optional", Plus: "HD", Ultimate: "Broadcast" } },
      ],
    },
  },
  {
    key: "specialty",
    label: "Specialty Events",
    icon: ConciergeBell,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    blurb:
      "Nonprofit galas, cultural festivals, pop-ups, and experiential brand activations tailored to unique goals.",
    features: [
      "Creative concepting",
      "Permitting and compliance",
      "Community/vendor relations",
      "Site plans and logistics",
      "Impact measurement",
    ],
    packages: [
      {
        id: "spec-studio",
        name: "Studio",
        price: "From $5,000",
        description: "Creative direction and production oversight for unique formats.",
        features: ["Concept deck", "Budget plan", "Vendor sourcing"],
      },
      {
        id: "spec-activ",
        name: "Activation",
        price: "From $10,000",
        description: "Turnkey experiential activations and pop-ups.",
        features: ["Fabrication", "Brand partnerships", "Staffing + training"],
        highlight: true,
      },
      {
        id: "spec-bespoke",
        name: "Bespoke",
        price: "Custom",
        description: "One-of-a-kind large-scale productions with measurable impact.",
        features: ["Impact modeling", "Press ops", "360° delivery"],
      },
    ],
    comparison: {
      headers: ["Studio", "Activation", "Bespoke"],
      rows: [
        { feature: "Permits", values: { Studio: "Guidance", Activation: "Managed", Bespoke: "Managed" } },
        { feature: "Fabrication", values: { Studio: "Optional", Activation: "Included", Bespoke: "Custom" } },
        { feature: "Impact Reporting", values: { Studio: "Basic", Activation: "Standard", Bespoke: "Advanced" } },
      ],
    },
  },
]

const gradientRing = "ring-1 ring-primary/30"
const gradientBg = "bg-gradient-to-tr from-primary/20 via-secondary/20 to-accent/20"
const surface = "bg-card text-card-foreground"
const mutedText = "text-muted-foreground"

function PackageCard({
  pkg,
  onSelect,
}: {
  pkg: Package
  onSelect: (pkg: Package) => void
}) {
  return (
    <Card
      className={clsx(
        surface,
        "relative flex h-full w-full flex-col overflow-hidden rounded-lg border border-border transition-colors",
        pkg.highlight ? gradientRing : ""
      )}
      aria-label={`${pkg.name} package`}
    >
      {pkg.highlight && (
        <div className={clsx("absolute inset-x-0 top-0 h-1", "bg-gradient-to-r from-primary via-secondary to-accent")} />
      )}
      <CardHeader className="space-y-1">
        <CardTitle className={clsx("text-lg sm:text-xl")}>{pkg.name}</CardTitle>
        <CardDescription className={clsx("text-base text-foreground")}>{pkg.price}</CardDescription>
        {pkg.highlight ? (
          <Badge variant="secondary" className="w-fit bg-secondary text-secondary-foreground">Most Popular</Badge>
        ) : null}
      </CardHeader>
      <CardContent className="min-w-0 space-y-3">
        <p className={clsx(mutedText, "text-sm")}>{pkg.description}</p>
        <ul className="space-y-2">
          {pkg.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <TicketPercent className="mt-0.5 size-4 text-primary" aria-hidden />
              <span className="text-sm leading-5">{f}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="mt-auto">
        <Button onClick={() => onSelect(pkg)} className="w-full">
          {pkg.ctaLabel ?? "Inquire"}
        </Button>
      </CardFooter>
    </Card>
  )
}

function ComparisonTable({
  headers,
  rows,
}: {
  headers: string[]
  rows: { feature: string; values: Record<string, string | boolean> }[]
}) {
  return (
    <div className={clsx("w-full overflow-x-auto rounded-lg border border-border", surface)}>
      <table className="w-full min-w-[560px] table-fixed border-collapse text-left">
        <thead className="bg-muted/50">
          <tr>
            <th className="w-1/3 p-3 text-sm font-semibold">Feature</th>
            {headers.map((h) => (
              <th key={h} className="p-3 text-sm font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.feature} className="border-t border-border">
              <td className="p-3 align-top text-sm">{r.feature}</td>
              {headers.map((h) => {
                const v = r.values[h]
                return (
                  <td key={h} className="p-3 align-top text-sm">
                    {typeof v === "boolean" ? (
                      <span
                        className={clsx(
                          "inline-flex items-center rounded-full px-2 py-0.5 text-xs",
                          v ? "bg-secondary/20 text-secondary-foreground" : "bg-muted text-muted-foreground"
                        )}
                        aria-label={v ? "Included" : "Not included"}
                      >
                        {v ? "Included" : "—"}
                      </span>
                    ) : (
                      <span className="break-words">{v}</span>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function InquiryForm({
  categoryKey,
  categoryLabel,
  defaultPackage,
  compact,
}: {
  categoryKey: CategoryKey
  categoryLabel: string
  defaultPackage?: string
  compact?: boolean
}) {
  const [loading, setLoading] = useState(false)
  const [budget, setBudget] = useState<string | undefined>(undefined)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      category: categoryKey,
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      eventDate: data.get("date"),
      guests: data.get("guests"),
      package: data.get("package"),
      budget: budget,
      message: data.get("message"),
    }
    try {
      setLoading(true)
      await new Promise((r) => setTimeout(r, 800))
      // In production, send payload to API endpoint here.
      toast.success("Inquiry sent. Our team will reach out shortly.")
      form.reset()
      setBudget(undefined)
    } catch {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className={clsx(surface, "border border-border")}>
      <CardHeader>
        <CardTitle className="text-lg sm:text-xl">Inquiry for {categoryLabel}</CardTitle>
        <CardDescription>Tell us about your event and we&#39;ll tailor a proposal.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className={clsx("grid grid-cols-1 gap-4", compact ? "" : "sm:grid-cols-2")}>
          <div className="space-y-2">
            <Label htmlFor={`name-${categoryKey}`}>Full name</Label>
            <Input id={`name-${categoryKey}`} name="name" placeholder="Alex Morgan" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`email-${categoryKey}`}>Email</Label>
            <Input id={`email-${categoryKey}`} type="email" name="email" placeholder="alex@example.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`phone-${categoryKey}`}>Phone</Label>
            <Input id={`phone-${categoryKey}`} name="phone" placeholder="+1 (555) 555-1234" />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`date-${categoryKey}`}>Event date</Label>
            <Input id={`date-${categoryKey}`} type="date" name="date" />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`guests-${categoryKey}`}>Guest count</Label>
            <Input id={`guests-${categoryKey}`} name="guests" type="number" min={1} placeholder="Approx. guests" />
          </div>
          <div className="space-y-2">
            <Label>Budget range</Label>
            <Select value={budget} onValueChange={setBudget}>
              <SelectTrigger aria-label="Budget range">
                <SelectValue placeholder="Select budget" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="under-5k">Under $5,000</SelectItem>
                <SelectItem value="5k-10k">$5,000 – $10,000</SelectItem>
                <SelectItem value="10k-25k">$10,000 – $25,000</SelectItem>
                <SelectItem value="25k-50k">$25,000 – $50,000</SelectItem>
                <SelectItem value="50k-plus">$50,000+</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor={`package-${categoryKey}`}>Interested package</Label>
            <Input
              id={`package-${categoryKey}`}
              name="package"
              placeholder="Type package name (e.g., Professional)"
              defaultValue={defaultPackage}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor={`message-${categoryKey}`}>Additional details</Label>
            <Textarea id={`message-${categoryKey}`} name="message" placeholder="Venue, theme, timing, special requests..." className="min-h-[96px]" />
          </div>
          <div className="flex items-center justify-between gap-4 sm:col-span-2">
            <div className="flex items-center gap-2">
              <Switch id={`call-${categoryKey}`} />
              <Label htmlFor={`call-${categoryKey}`} className={clsx(mutedText)}>Request a call back</Label>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="size-4 text-secondary" aria-hidden />
              <span className="text-sm">Prefer phone? +1 (800) 000-0000</span>
            </div>
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" disabled={loading} className="w-full sm:w-auto">
              {loading ? "Sending..." : "Send Inquiry"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default function ServicesPage({
  className,
  style,
  defaultCategory = "corporate",
  showSearch = true,
  layout = "full",
}: ServicesPageProps) {
  const [query, setQuery] = useState("")
  const [active, setActive] = useState<CategoryKey>(defaultCategory)

  const categories = useMemo(() => CATEGORIES, [])
  const activeCategory = useMemo(
    () => categories.find((c) => c.key === active) ?? categories[0],
    [active, categories]
  )

  const Icon = activeCategory.icon

  const filteredFeatures = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return activeCategory.features
    return activeCategory.features.filter((f) => f.toLowerCase().includes(q))
  }, [activeCategory.features, query])

  function handlePackageSelect(pkg: Package) {
    toast.message(`Selected "${pkg.name}"`, {
      description: "Scroll to the inquiry form below to finalize your request.",
    })
    const el = document.getElementById(`inquiry-${active}`)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section className={clsx("w-full", className)} style={style} aria-label="Services">
      <div className={clsx("mb-6 flex w-full flex-col gap-3 rounded-xl border border-border p-4", surface, gradientRing)}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Icon className="size-6 shrink-0 text-primary" aria-hidden />
            <h2 className={clsx("truncate text-xl font-bold sm:text-2xl")}>Our Services</h2>
          </div>
          <Badge className="bg-primary text-primary-foreground">Perfect Event Management</Badge>
        </div>
        <p className={clsx(mutedText, "max-w-prose text-sm sm:text-base")}>
          Explore our end-to-end event solutions. Compare packages, preview what&#39;s included, and send an inquiry in seconds.
        </p>
        {showSearch && (
          <div className="relative mt-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter features (e.g., A/V, decor, registration)"
              className="pl-10"
              aria-label="Filter features"
            />
            <Calendar className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          </div>
        )}
      </div>

      <Tabs value={active} onValueChange={(v) => setActive(v as CategoryKey)} className="w-full">
        <TabsList className={clsx("flex w-full flex-wrap justify-start gap-2 bg-transparent p-0", "mb-4")}>
          {categories.map((c) => {
            const TIcon = c.icon
            return (
              <TabsTrigger
                key={c.key}
                value={c.key}
                className={clsx(
                  "data-[state=active]:text-foreground",
                  "rounded-full border border-border px-3 py-2",
                  "data-[state=active]:bg-card data-[state=active]:ring-1 data-[state=active]:ring-primary/40"
                )}
                aria-label={c.label}
              >
                <span className="flex items-center gap-2">
                  <TIcon className="size-4 text-secondary" aria-hidden />
                  <span className="text-sm">{c.label}</span>
                </span>
              </TabsTrigger>
            )
          })}
        </TabsList>

        {categories.map((c) => (
          <TabsContent key={c.key} value={c.key} className="space-y-6">
            <CategorySection category={c} features={c.key === active ? filteredFeatures : c.features} layout={layout} onSelectPackage={handlePackageSelect} />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}

function CategorySection({
  category,
  features,
  layout,
  onSelectPackage,
}: {
  category: ServiceCategory
  features: string[]
  layout: "compact" | "full"
  onSelectPackage: (pkg: Package) => void
}) {
  return (
    <div className="space-y-6">
      <Card className={clsx(surface, "overflow-hidden border border-border")}>
        <div className={clsx("relative w-full")}>
          <div className="relative aspect-[16/7] w-full overflow-hidden">
            <img
              src={category.image}
              alt={`${category.label} cover`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className={clsx("pointer-events-none absolute inset-0", "bg-gradient-to-t from-background/70 via-background/10 to-transparent")} />
          </div>
          <div className={clsx("absolute inset-x-0 bottom-0")}>
            <div className={clsx("flex flex-col gap-2 p-4 sm:flex-row sm:items-end sm:justify-between")}>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <category.icon className="size-5 text-primary" aria-hidden />
                  <h3 className="text-xl font-semibold sm:text-2xl">{category.label}</h3>
                </div>
                <p className={clsx(mutedText, "mt-1 max-w-3xl break-words text-sm sm:text-base")}>{category.blurb}</p>
              </div>
              <div className={clsx("flex items-center gap-2 rounded-full", gradientBg, "px-3 py-1.5")}>
                <ConciergeBell className="size-4 text-accent" aria-hidden />
                <span className="text-xs sm:text-sm">White-glove coordination</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className={clsx("grid gap-4", layout === "compact" ? "md:grid-cols-3" : "md:grid-cols-3")}>
        <Card className={clsx(surface, "border border-border")}>
          <CardHeader>
            <CardTitle className="text-lg">What&#39;s Included</CardTitle>
            <CardDescription>Key capabilities tailored to your event.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex min-w-0 items-start gap-2">
                  <TicketPercent className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden />
                  <span className="min-w-0 break-words text-sm">{f}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className={clsx(surface, "border border-border md:col-span-2")}>
          <CardHeader>
            <CardTitle className="text-lg">Compare Packages</CardTitle>
            <CardDescription>Find the right balance of support and production.</CardDescription>
          </CardHeader>
          <CardContent>
            <ComparisonTable headers={category.comparison.headers} rows={category.comparison.rows} />
          </CardContent>
        </Card>
      </div>

      <div className={clsx("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3")}>
        {category.packages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} onSelect={onSelectPackage} />
        ))}
      </div>

      <div id={`inquiry-${category.key}`} className="space-y-4">
        <Separator className="bg-border" />
        <InquiryForm
          categoryKey={category.key}
          categoryLabel={category.label}
          defaultPackage={category.packages.find((p) => p.highlight)?.name}
          compact={layout === "compact"}
        />
      </div>
    </div>
  )
}