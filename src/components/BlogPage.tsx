"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Newspaper,
  CalendarDays,
  BookMarked,
  LayoutList,
  CalendarSearch,
  ScrollText,
  LibraryBig,
} from "lucide-react";

type Category = "planning" | "trends" | "vendors";

interface Author {
  name: string;
  role: string;
  avatar: string; // Unsplash URL
}

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  date: string; // ISO
  readTime: number; // minutes
  image: string; // Unsplash URL
  author: Author;
  featured?: boolean;
}

const ARTICLES: Article[] = [
  {
    id: "art-001",
    title: "The Ultimate Event Timeline: From Vision to Execution",
    excerpt:
      "A step-by-step timeline that helps you move from initial concept to flawless day-of execution—without the stress.",
    content:
      "Planning a memorable event starts long before the invitations go out. In this guide, we’ll walk through a month-by-month timeline that keeps you focused and in control. Begin with a clear objective and budget, then secure your venue early—availability will define many of your next decisions. As you confirm vendors, create a shared run-of-show that includes setup buffers, contingency plans, and key milestones. Communication is everything: schedule weekly check-ins, maintain a single source of truth for files, and document decisions to avoid last-minute surprises. On event week, simplify. Lock versions, delegate roles, and rehearse flows. Finally, remember why you’re gathering: design moments that delight guests and reinforce your event’s purpose.\n\nPro tips:\n- Build a vendor call sheet with backup contacts.\n- Color-code your timeline by responsibility.\n- Run a tech rehearsal with all AV stakeholders.\n\nWith structure and empathy, your event becomes both organized and unforgettable.",
    category: "planning",
    date: "2025-06-04",
    readTime: 9,
    image:
      "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?q=80&w=1600&auto=format&fit=crop",
    author: {
      name: "Jordan Lee",
      role: "Senior Event Producer",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
    },
    featured: true,
  },
  {
    id: "art-002",
    title: "2025 Event Design Trends: Immersive, Sustainable, Memorable",
    excerpt:
      "From sensory-driven experiences to low-impact builds, here’s what’s shaping high-impact events in 2025.",
    content:
      "Experiential design continues to lead the way, but with a sharper focus on sustainability and accessibility. Think modular staging, recycled materials, and lighting that does more with less power. Immersive zones blend scent design, dynamic projections, and tactile installations to create flow and discovery. Meanwhile, inclusive layouts and clear wayfinding ensure every guest feels welcome. Data is steering decisions: dwell times and heatmaps inform where to invest in interactivity. Finally, brand stories are moving from monologues to dialogues—inviting attendees to co-create moments and artifacts they’ll want to share.",
    category: "trends",
    date: "2025-04-22",
    readTime: 6,
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1600&auto=format&fit=crop",
    author: {
      name: "Riley Park",
      role: "Creative Director",
      avatar:
        "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=800&auto=format&fit=crop",
    },
    featured: true,
  },
  {
    id: "art-003",
    title: "How to Build a Vendor Dream Team",
    excerpt:
      "Selecting and managing vendors is equal parts art and process. Here’s how to find partners who deliver.",
    content:
      "Vendors can make or break an event. Start with clarity: draft scopes that define deliverables, constraints, timelines, and success criteria. Vet three options per category and request examples that mirror your event scale. During onboarding, align on communication cadence and decision points. Use a shared tracker for dependencies and approvals. On-site, establish a calm command center and keep vendor contact lines open. Post-event, host a debrief to capture learnings and nurture relationships for future collaborations.",
    category: "vendors",
    date: "2025-03-08",
    readTime: 7,
    image:
      "https://images.unsplash.com/photo-1529429612779-c8e40ef2f36f?q=80&w=1600&auto=format&fit=crop",
    author: {
      name: "Amira Chen",
      role: "Vendor Relations Lead",
      avatar:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=800&auto=format&fit=crop",
    },
  },
  {
    id: "art-004",
    title: "Budget Basics: Where to Spend and Where to Save",
    excerpt:
      "Smart allocation creates impact without overspend. These are the line items that matter most.",
    content:
      "Allocate budget toward guest experience: venue quality, sound, lighting, and key touchpoints. Save on decor by repurposing elements across zones and using lighting to define space. Consider scalable catering formats and prioritize menu balance over volume. Negotiate value adds (extended setup windows, rehearsal time), and always include a contingency buffer of 10–15%. Track actuals against estimates weekly to avoid surprises.",
    category: "planning",
    date: "2025-01-26",
    readTime: 5,
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop",
    author: {
      name: "Marcus Flynn",
      role: "Operations Manager",
      avatar:
        "https://images.unsplash.com/photo-1544005316-04d3b1de3a96?q=80&w=800&auto=format&fit=crop",
    },
  },
  {
    id: "art-005",
    title: "Run-of-Show: The Backbone of Live Events",
    excerpt:
      "A polished run-of-show coordinates teams, technology, and timing. Here’s a template and best practices.",
    content:
      "Your run-of-show is your blueprint. Include timestamps, cue owners, transitions, and contingency notes. Keep it concise and readable. Color-code by team, and distribute both a summary and a detailed version. Conduct a table read with stakeholders and run a tech rehearsal to iron out gaps. After the event, annotate what changed and why for future use.",
    category: "planning",
    date: "2024-12-12",
    readTime: 8,
    image:
      "https://images.unsplash.com/photo-1515165562835-c3b8c8f1a3da?q=80&w=1600&auto=format&fit=crop",
    author: {
      name: "Sasha Kumar",
      role: "Showcaller",
      avatar:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=800&auto=format&fit=crop",
    },
  },
  {
    id: "art-006",
    title: "Sourcing Sustainable Materials Without Sacrificing Aesthetics",
    excerpt:
      "Beautiful, responsible builds are possible. These suppliers and materials lead the way.",
    content:
      "Sustainability thrives at the intersection of design and logistics. Explore modular systems, recycled textiles, and plant-based composites. Ask suppliers for material passports and disposal plans. Track waste, encourage reuse, and educate stakeholders on why choices matter. The result: spaces that resonate and respect the planet.",
    category: "trends",
    date: "2025-02-10",
    readTime: 4,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    author: {
      name: "Devon Brooks",
      role: "Sustainability Strategist",
      avatar:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=800&auto=format&fit=crop",
    },
  },
];

const CATEGORY_META: Record<
  Category,
  { label: string; gradient: string; style: React.CSSProperties }
> = {
  planning: {
    label: "Planning Tips",
    gradient: "brand-gradient-1",
    style: {
      backgroundImage: "linear-gradient(90deg, var(--primary), var(--secondary))",
      color: "var(--primary-foreground)",
      border: "1px solid var(--border)",
    },
  },
  trends: {
    label: "Trends",
    gradient: "brand-gradient-2",
    style: {
      backgroundImage: "linear-gradient(90deg, var(--secondary), var(--accent))",
      color: "var(--secondary-foreground)",
      border: "1px solid var(--border)",
    },
  },
  vendors: {
    label: "Vendor Guides",
    gradient: "brand-gradient-3",
    style: {
      backgroundImage: "linear-gradient(90deg, var(--accent), var(--primary))",
      color: "var(--primary-foreground)",
      border: "1px solid var(--border)",
    },
  },
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function getYearsRange(articles: Article[]): number[] {
  const years = new Set<number>();
  articles.forEach((a) => years.add(new Date(a.date).getFullYear()));
  return Array.from(years).sort((a, b) => b - a);
}

interface BlogPageProps {
  className?: string;
  initialCategory?: Category | "all";
}

export default function BlogPage({ className, initialCategory = "all" }: BlogPageProps) {
  const [search, setSearch] = React.useState<string>("");
  const [category, setCategory] = React.useState<Category | "all">(initialCategory);
  const [sortOrder, setSortOrder] = React.useState<"newest" | "oldest">("newest");
  const [yearFilter, setYearFilter] = React.useState<string>("all");
  const [selectedArticleId, setSelectedArticleId] = React.useState<string | null>(null);
  const years = React.useMemo(() => getYearsRange(ARTICLES), []);

  const filtered = React.useMemo(() => {
    const s = search.trim().toLowerCase();
    let items = ARTICLES.filter((a) => {
      const matchText =
        !s ||
        a.title.toLowerCase().includes(s) ||
        a.excerpt.toLowerCase().includes(s) ||
        a.content.toLowerCase().includes(s) ||
        a.author.name.toLowerCase().includes(s);
      const matchCategory = category === "all" ? true : a.category === category;
      const matchYear = yearFilter === "all" ? true : new Date(a.date).getFullYear().toString() === yearFilter;
      return matchText && matchCategory && matchYear;
    });
    items.sort((a, b) => {
      const da = new Date(a.date).getTime();
      const db = new Date(b.date).getTime();
      return sortOrder === "newest" ? db - da : da - db;
    });
    return items;
  }, [search, category, yearFilter, sortOrder]);

  const featured = React.useMemo(() => filtered.filter((a) => a.featured).slice(0, 2), [filtered]);

  const selectedArticle = React.useMemo(
    () => (selectedArticleId ? ARTICLES.find((a) => a.id === selectedArticleId) || null : null),
    [selectedArticleId]
  );

  const relatedArticles = React.useMemo(() => {
    if (!selectedArticle) return [];
    return ARTICLES.filter(
      (a) => a.id !== selectedArticle.id && a.category === selectedArticle.category
    ).slice(0, 3);
  }, [selectedArticle]);

  const onClearFilters = () => {
    setSearch("");
    setCategory("all");
    setYearFilter("all");
    setSortOrder("newest");
  };

  return (
    <section className={cn("w-full bg-background text-foreground", className)}>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <Header onReset={onClearFilters} />
        {!selectedArticle ? (
          <>
            <SearchAndFilters
              search={search}
              setSearch={setSearch}
              category={category}
              setCategory={setCategory}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              yearFilter={yearFilter}
              setYearFilter={setYearFilter}
              years={years}
            />

            <FeaturedSection articles={featured} onOpen={(id) => setSelectedArticleId(id)} />

            <Tabs defaultValue={category === "all" ? "all" : category} className="w-full">
              <TabsList className="bg-muted">
                <TabsTrigger value="all" onClick={() => setCategory("all")}>
                  All
                </TabsTrigger>
                <TabsTrigger value="planning" onClick={() => setCategory("planning")}>
                  Planning
                </TabsTrigger>
                <TabsTrigger value="trends" onClick={() => setCategory("trends")}>
                  Trends
                </TabsTrigger>
                <TabsTrigger value="vendors" onClick={() => setCategory("vendors")}>
                  Vendors
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6">
                <ArticleGrid articles={filtered} onOpen={(id) => setSelectedArticleId(id)} />
              </TabsContent>
              <TabsContent value="planning" className="mt-6">
                <ArticleGrid
                  articles={filtered.filter((a) => a.category === "planning")}
                  onOpen={(id) => setSelectedArticleId(id)}
                />
              </TabsContent>
              <TabsContent value="trends" className="mt-6">
                <ArticleGrid
                  articles={filtered.filter((a) => a.category === "trends")}
                  onOpen={(id) => setSelectedArticleId(id)}
                />
              </TabsContent>
              <TabsContent value="vendors" className="mt-6">
                <ArticleGrid
                  articles={filtered.filter((a) => a.category === "vendors")}
                  onOpen={(id) => setSelectedArticleId(id)}
                />
              </TabsContent>
            </Tabs>
          </>
        ) : (
          <ArticleView
            article={selectedArticle}
            onBack={() => setSelectedArticleId(null)}
            onOpen={(id) => setSelectedArticleId(id)}
            related={relatedArticles}
          />
        )}
      </div>
    </section>
  );
}

function Header({ onReset }: { onReset: () => void }) {
  return (
    <div className="w-full mb-8 sm:mb-10">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div
            aria-hidden
            className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
            style={{
              backgroundImage: "linear-gradient(90deg, var(--primary), var(--secondary))",
              color: "var(--primary-foreground)",
              border: "1px solid var(--border)",
            }}
          >
            <LibraryBig className="mr-2 h-3.5 w-3.5" />
            Perfect Event Resources
          </div>
          <h1 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
            Blog, Tips, and Industry Insights
          </h1>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl">
            Practical playbooks and inspiration to plan unforgettable events—faster, smarter, and
            stress-free.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={onReset}
          className="shrink-0 bg-card hover:bg-muted"
          aria-label="Reset all filters"
        >
          Reset
        </Button>
      </div>
    </div>
  );
}

function SearchAndFilters({
  search,
  setSearch,
  category,
  setCategory,
  sortOrder,
  setSortOrder,
  yearFilter,
  setYearFilter,
  years,
}: {
  search: string;
  setSearch: (v: string) => void;
  category: Category | "all";
  setCategory: (c: Category | "all") => void;
  sortOrder: "newest" | "oldest";
  setSortOrder: (s: "newest" | "oldest") => void;
  yearFilter: string;
  setYearFilter: (y: string) => void;
  years: number[];
}) {
  return (
    <Card className="mb-8 bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
          <Newspaper className="h-5 w-5 text-primary" />
          Explore Articles
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Search and filter by category or date to find exactly what you need.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label htmlFor="search" className="sr-only">
            Search articles
          </label>
          <div className="relative">
            <ScrollText className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles, topics, or authors"
              className="pl-9 bg-input"
              aria-label="Search articles"
            />
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-center text-xs text-muted-foreground gap-2">
            <LayoutList className="h-3.5 w-3.5" />
            Category
          </div>
          <Select
            value={category}
            onValueChange={(v: "all" | Category) => setCategory(v)}
          >
            <SelectTrigger className="bg-input">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="planning">Planning Tips</SelectItem>
              <SelectItem value="trends">Trends</SelectItem>
              <SelectItem value="vendors">Vendor Guides</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="mb-2 flex items-center text-xs text-muted-foreground gap-2">
              <CalendarSearch className="h-3.5 w-3.5" />
              Year
            </div>
            <Select
              value={yearFilter}
              onValueChange={(v: string) => setYearFilter(v)}
            >
              <SelectTrigger className="bg-input">
                <SelectValue placeholder="Any year" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="all">Any</SelectItem>
                {years.map((y) => (
                  <SelectItem key={y} value={String(y)}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <div className="mb-2 flex items-center text-xs text-muted-foreground gap-2">
              <CalendarDays className="h-3.5 w-3.5" />
              Sort
            </div>
            <Select
              value={sortOrder}
              onValueChange={(v: "newest" | "oldest") => setSortOrder(v)}
            >
              <SelectTrigger className="bg-input">
                <SelectValue placeholder="Sort by date" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="newest">Newest first</SelectItem>
                <SelectItem value="oldest">Oldest first</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          Quick filters:
          <QuickTag label="Planning" onClick={() => setCategory("planning")} style={CATEGORY_META.planning.style} />
          <QuickTag label="Trends" onClick={() => setCategory("trends")} style={CATEGORY_META.trends.style} />
          <QuickTag label="Vendors" onClick={() => setCategory("vendors")} style={CATEGORY_META.vendors.style} />
        </div>
      </CardFooter>
    </Card>
  );
}

function QuickTag({
  label,
  onClick,
  style,
}: {
  label: string;
  onClick: () => void;
  style: React.CSSProperties;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium transition-colors hover:opacity-90 focus:outline-none focus:ring-2"
      style={{ ...style, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)" }}
      aria-label={`Filter by ${label}`}
    >
      {label}
    </button>
  );
}

function FeaturedSection({
  articles,
  onOpen,
}: {
  articles: Article[];
  onOpen: (id: string) => void;
}) {
  if (articles.length === 0) return null;
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <BookMarked className="h-5 w-5 text-accent" />
          Featured Articles
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} onOpen={onOpen} featured />
        ))}
      </div>
    </div>
  );
}

function ArticleGrid({
  articles,
  onOpen,
}: {
  articles: Article[];
  onOpen: (id: string) => void;
}) {
  if (articles.length === 0) {
    return (
      <Card className="bg-card">
        <CardContent className="py-10 text-center text-muted-foreground">
          No articles match your filters. Try adjusting your search or date.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <ArticleCard key={a.id} article={a} onOpen={onOpen} />
      ))}
    </div>
  );
}

function ArticleCard({
  article,
  onOpen,
  featured = false,
}: {
  article: Article;
  onOpen: (id: string) => void;
  featured?: boolean;
}) {
  const meta = CATEGORY_META[article.category];
  return (
    <Card
      className={cn(
        "group bg-card overflow-hidden transition-colors border-border",
        featured ? "ring-1 ring-[color:var(--primary)]/30" : ""
      )}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={article.image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3">
          <Badge
            className="rounded-full font-medium"
            style={{ ...meta.style }}
            aria-label={meta.label}
          >
            {meta.label}
          </Badge>
        </div>
      </div>
      <CardHeader className="space-y-2">
        <CardTitle className="text-base sm:text-lg leading-snug min-w-0 break-words">
          {article.title}
        </CardTitle>
        <CardDescription className="text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" />
              {formatDate(article.date)}
            </span>
            <span aria-hidden>•</span>
            <span className="inline-flex items-center gap-1.5">
              <Newspaper className="h-3.5 w-3.5" />
              {article.readTime} min read
            </span>
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground line-clamp-3">{article.excerpt}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={article.author.avatar}
            alt=""
            className="h-7 w-7 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="text-sm truncate">{article.author.name}</p>
            <p className="text-xs text-muted-foreground truncate">{article.author.role}</p>
          </div>
        </div>
        <Button
          size="sm"
          className="bg-primary text-primary-foreground hover:opacity-90"
          onClick={() => onOpen(article.id)}
          aria-label={`Read article: ${article.title}`}
        >
          Read
        </Button>
      </CardFooter>
    </Card>
  );
}

function ArticleView({
  article,
  onBack,
  onOpen,
  related,
}: {
  article: Article;
  onBack: () => void;
  onOpen: (id: string) => void;
  related: Article[];
}) {
  const meta = CATEGORY_META[article.category];

  return (
    <div className="w-full">
      <Button
        variant="outline"
        onClick={onBack}
        className="mb-6 bg-card hover:bg-muted"
        aria-label="Back to articles"
      >
        ← Back to articles
      </Button>

      <article className="rounded-lg overflow-hidden bg-card border border-border">
        <div className="relative">
          <img
            src={article.image}
            alt=""
            className="w-full h-auto max-h-[420px] object-cover"
          />
          <div className="absolute left-4 top-4">
            <Badge className="rounded-full font-medium" style={{ ...meta.style }}>
              {meta.label}
            </Badge>
          </div>
        </div>
        <div className="p-4 sm:p-6">
          <header className="mb-4">
            <h1 className="text-2xl sm:text-3xl font-bold leading-tight">{article.title}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" />
                {formatDate(article.date)}
              </span>
              <span aria-hidden>•</span>
              <span className="inline-flex items-center gap-1.5">
                <Newspaper className="h-4 w-4" />
                {article.readTime} min read
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <img
                src={article.author.avatar}
                alt=""
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium leading-tight">{article.author.name}</p>
                <p className="text-sm text-muted-foreground leading-tight">{article.author.role}</p>
              </div>
            </div>
          </header>

          <Separator className="my-4" />

          <div className="prose prose-invert max-w-none">
            {article.content.split("\n\n").map((para, i) => (
              <p key={i} className="mb-4 text-base leading-7 text-foreground">
                {para}
              </p>
            ))}
          </div>

          <footer className="mt-6">
            <div className="rounded-md p-4"
              style={{
                backgroundImage: "linear-gradient(90deg, var(--primary), var(--secondary))",
                color: "var(--primary-foreground)",
              }}
            >
              <p className="text-sm">
                Like this article? Explore more in {CATEGORY_META[article.category].label}.
              </p>
            </div>
          </footer>
        </div>
      </article>

      {related.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <LibraryBig className="h-5 w-5 text-secondary" />
            Related Articles
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} onOpen={onOpen} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}