"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CONTACT, NAV_LINKS, SITE } from "@/lib/farm-content";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href == "/" ? pathname == "/" : pathname.startsWith(href);
}

function Wordmark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="leading-none">
      <span
        className={cn(
          "block font-brand text-[1.05rem] font-extrabold tracking-tight",
          tone == "dark" ? "text-brand-800" : "text-cream",
        )}
      >
        TOSSY
      </span>
      <span
        className={cn(
          "block font-brand text-[0.6rem] font-bold tracking-[0.34em]",
          tone == "dark" ? "text-lime-600" : "text-lime-400",
        )}
      >
        FARMS
      </span>
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  // Hide while scrolling down, show again on any scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setHidden(y > 160 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll behind the full-screen menu; Escape closes it
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => event.key == "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out",
          hidden && !menuOpen && "-translate-y-full",
        )}
      >
        <div
          className={cn(
            "border-b transition-colors duration-300",
            scrolled ? "border-ink/10 bg-cream/85 backdrop-blur-md" : "border-transparent bg-transparent",
          )}
        >
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex cursor-pointer items-center gap-3" aria-label={`${SITE.name} home`}>
              <Image src="/images/logo-mark.png" alt="" width={325} height={273} className="h-9 w-auto" />
              <Wordmark />
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex cursor-pointer items-center gap-2 text-sm font-medium transition-colors",
                      active ? "text-ink" : "text-ink/60 hover:text-ink",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "size-1.5 rounded-full bg-lime-500 transition-opacity",
                        active ? "opacity-100" : "opacity-0 group-hover:opacity-40",
                      )}
                    />
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:block">
              <Button asChild size="sm">
                <Link href="/contact">
                  Visit the farm
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>

            <button
              type="button"
              className="flex cursor-pointer items-center gap-2.5 rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              Menu
              <span aria-hidden className="flex w-4 flex-col gap-1">
                <span className="h-px w-full bg-ink" />
                <span className="h-px w-2/3 bg-ink" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu: a sibling of the header so transforms and blur don't trap it */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "fixed inset-0 z-[60] flex flex-col bg-brand-950 text-cream transition-[opacity,visibility] duration-300 lg:hidden",
          menuOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="flex h-20 items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex cursor-pointer items-center gap-3" onClick={() => setMenuOpen(false)}>
            <span className="flex size-10 items-center justify-center rounded-full bg-cream p-1">
              <Image src="/images/logo-mark.png" alt="" width={325} height={273} className="h-auto w-full" />
            </span>
            <Wordmark tone="light" />
          </Link>
          <button
            type="button"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-cream"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <X className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 pt-8 sm:px-6">
          <ol>
            {NAV_LINKS.map((link, index) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href} className="border-b border-cream/10">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="flex cursor-pointer items-baseline gap-5 py-4"
                  >
                    <span className="font-serif text-sm text-lime-400 italic">{String(index + 1).padStart(2, "0")}</span>
                    <span className={cn("font-serif text-4xl", active ? "text-lime-400" : "text-cream")}>
                      {link.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="space-y-1 px-4 py-8 text-sm text-cream/60 sm:px-6">
          <p className="font-serif text-lg text-cream italic">{SITE.tagline}</p>
          <p>{CONTACT.email ?? "—"}</p>
          <p>{CONTACT.phone ?? "—"}</p>
        </div>
      </div>
    </>
  );
}
