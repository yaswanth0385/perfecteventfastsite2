"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

type NavItem = {
  label: string
  href: string
}

export interface NavigationProps {
  className?: string
  items?: NavItem[]
}

const defaultItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Clients Videos", href: "/clients-videos" },
  { label: "Our Team", href: "/team" },
  { label: "Events Gallery", href: "/events-gallery" },
  { label: "Our Specials", href: "/specials" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
]

function clsx(...args: Array<string | undefined | false>) {
  return args.filter(Boolean).join(" ")
}

export default function Navigation({ className, items = defaultItems }: NavigationProps) {
  const pathname = usePathname()

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-[70] w-full bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border pointer-events-auto",
        className
      )}
      role="banner"
    >
      {/* Accent gradient bar */}
      <div
        aria-hidden="true"
        className="h-0.5 w-full bg-gradient-to-r from-primary via-secondary to-primary/80"
      />

      <nav
        className="container mx-auto flex h-16 items-center justify-between gap-4"
        role="navigation"
        aria-label="Primary"
      >
        {/* Logo + Brand */}
        <div className="flex items-center gap-3 min-w-0 ml-[-2rem] md:ml-0">
          <div
            aria-hidden="true"
            className="relative h-8 w-8 shrink-0 rounded-full overflow-hidden"
          >
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757600827573-z63w03fpx5.png"
              alt="Perfect Event Management logo"
              fill
              className="object-cover"
              sizes="32px"
            />
          </div>
          <Link href="/" className="flex items-center gap-2 min-w-0 group">
            <span className="text-primary tracking-tight font-semibold text-lg">
              Perfect Event Management
            </span>
          </Link>
        </div>

        {/* Desktop navigation */}
        <ul className="hidden md:flex items-center gap-1">
          {items.map((item) => {
            const active = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "relative inline-flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    active ? "text-primary" : "text-foreground/80 hover:text-foreground"
                  )}
                >
                  <span className="min-w-0 truncate">{item.label}</span>
                  {/* Hover/active underline */}
                  <span
                    aria-hidden="true"
                    className={clsx(
                      "pointer-events-none absolute inset-x-2 -bottom-0.5 h-0.5 origin-left rounded-full transition-transform",
                      active
                        ? "scale-x-100 bg-gradient-to-r from-primary via-secondary to-primary/80"
                        : "scale-x-0 group-hover:scale-x-100 bg-gradient-to-r from-primary/70 via-secondary/70 to-primary/60"
                    )}
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Mobile hamburger + side sheet (from right) */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open menu"
                aria-haspopup="dialog"
                type="button"
                className="cursor-pointer touch-manipulation pointer-events-auto text-foreground border-border bg-background/60 backdrop-blur"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-card text-card-foreground border-border">
              <nav className="mt-6">
                <ul className="flex flex-col gap-2">
                  {items.map((item) => {
                    const active = pathname === item.href
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={clsx(
                            "block rounded-md px-3 py-2 text-base font-medium transition-colors",
                            active ? "text-primary" : "text-foreground/90 hover:text-foreground"
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}