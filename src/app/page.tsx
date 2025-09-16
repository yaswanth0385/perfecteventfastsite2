"use client";

import * as React from "react";
import Navigation from "@/components/Navigation";
import HomePage from "@/components/HomePage";
import AboutPage from "@/components/AboutPage";
import ServicesPage from "@/components/ServicesPage";
import PortfolioPage from "@/components/PortfolioPage";
import ContactPage from "@/components/ContactPage";
import BlogPage from "@/components/BlogPage";
import { Button } from "@/components/ui/button";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { StarsBackground } from "@/components/ui/stars-background";

type PageKey = "home" | "about" | "services" | "portfolio" | "contact" | "blog";

const PAGES: { key: PageKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "about", label: "About" },
  { key: "services", label: "Services" },
  { key: "portfolio", label: "Portfolio" },
  { key: "contact", label: "Contact" },
  { key: "blog", label: "Blog" },
];

function clsx(...args: Array<string | false | undefined>) {
  return args.filter(Boolean).join(" ");
}

export default function Page() {
  const [active, setActive] = React.useState<PageKey>("home");

  // Ensure media loads after first paint: lazify images/videos globally
  React.useEffect(() => {
    const applyMediaHints = (root: ParentNode | Document = document) => {
      root.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
        if (img.loading !== "lazy") img.loading = "lazy";
        if (img.decoding !== "async") img.decoding = "async";
        // @ts-ignore - fetchPriority is supported in modern browsers
        if ((img as any).fetchPriority !== "low") (img as any).fetchPriority = "low";
      });
      root.querySelectorAll<HTMLVideoElement>("video").forEach((vid) => {
        if (!vid.hasAttribute("preload")) vid.setAttribute("preload", "none");
      });
    };

    applyMediaHints();

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            applyMediaHints(node);
          }
        });
      }
    });

    observer.observe(document.documentElement, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  // Sync with hash for instant client navigation without full page reload.
  React.useEffect(() => {
    const toKey = (hash: string | null): PageKey | null => {
      const val = (hash || "").replace(/^#/, "");
      if (PAGES.some((p) => p.key === val)) return val as PageKey;
      return null;
    };
    const initial = toKey(typeof window !== "undefined" ? window.location.hash : null);
    if (initial && initial !== active) setActive(initial);

    const onHashChange = () => {
      const next = toKey(window.location.hash);
      if (next) setActive(next);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    const current = (typeof window !== "undefined" && window.location.hash.replace(/^#/, "")) || "";
    if (current !== active) {
      history.replaceState(null, "", `#${active}`);
    }
  }, [active]);

  const renderActive = React.useCallback(() => {
    switch (active) {
      case "home":
        return <HomePage />;
      case "about":
        return (
          <div className="container max-w-6xl">
            <AboutPage />
          </div>
        );
      case "services":
        return (
          <div className="container max-w-6xl">
            <ServicesPage />
          </div>
        );
      case "portfolio":
        return (
          <div className="container max-w-6xl">
            <PortfolioPage />
          </div>
        );
      case "contact":
        return (
          <div className="container max-w-6xl">
            <ContactPage />
          </div>
        );
      case "blog":
        return (
          <div className="container max-w-6xl">
            <BlogPage />
          </div>
        );
      default:
        return <HomePage />;
    }
  }, [active]);

  return (
    <div className="min-h-dvh w-full bg-background text-foreground">
      <Navigation />

      {/* Background brand accents */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 relative">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full blur-3xl opacity-20 bg-[conic-gradient(var(--primary),var(--secondary),#8b5cf6,var(--primary))]" />
        <div className="absolute bottom-[-8rem] right-[-6rem] h-72 w-72 rounded-full blur-2xl opacity-25 bg-gradient-to-tr from-secondary via-primary to-secondary" />
        {active === "home" && (
          <>
            <StarsBackground />
            <ShootingStars />
          </>
        )}
      </div>

      <main className="pt-16">
        {/* Page content area */}
        <section aria-live="polite" className="w-full">
          {renderActive()}
        </section>
      </main>
    </div>
  );
}