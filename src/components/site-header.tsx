"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CONTACT, NAV_LINKS, SITE } from "@/lib/farm-content";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href == "/" ? pathname == "/" : pathname.startsWith(href);
}

function Logo() {
  return (
    <>
      <Image src="/images/logo-mark.png" alt="" width={325} height={273} loading="eager" className="h-9 w-auto" />
      <span className="font-brand leading-none">
        <span className="block text-[1.05rem] font-extrabold tracking-tight text-brand-700">TOSSY</span>
        <span className="block text-[0.6rem] font-bold tracking-[0.34em] text-brand-700">FARMS</span>
      </span>
    </>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // While the menu is open: lock page scroll, keep focus inside, and close on Escape or on reaching desktop width
  useEffect(() => {
    if (!menuOpen) return;

    const trigger = openButton.current;
    const page = document.querySelectorAll<HTMLElement>("main, footer, header");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setMenuOpen(false);
    const onKey = (event: KeyboardEvent) => event.key == "Escape" && close();

    document.body.style.overflow = "hidden";
    page.forEach((element) => (element.inert = true));
    closeButton.current?.focus();
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);

    return () => {
      document.body.style.overflow = "";
      page.forEach((element) => (element.inert = false));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
      trigger?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:top-6 sm:px-6 lg:px-8">
        <div className="pointer-events-auto mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 rounded-full border border-ink/10 bg-white pr-2.5 pl-5">
          <Link href="/" className="flex cursor-pointer items-center gap-2.5" aria-label={`${SITE.name} home`}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "cursor-pointer rounded-full px-4 py-2 text-[0.95rem] font-semibold transition-colors",
                    active ? "bg-brand-100 text-brand-800" : "text-ink/75 hover:bg-mist hover:text-ink",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Button asChild variant="lime" size="sm" className="hidden lg:inline-flex">
            <Link href="/contact">Visit the farm</Link>
          </Button>

          <button
            ref={openButton}
            type="button"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-lime-500 text-brand-950 transition-colors hover:bg-lime-400 lg:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!menuOpen}
        className={cn(
          "fixed inset-0 z-60 flex flex-col overflow-y-auto bg-brand-950 px-4 pt-4 pb-8 text-white transition-opacity duration-300 sm:px-6 sm:pt-6 lg:hidden",
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between rounded-full bg-white pr-2.5 pl-5">
          <Link
            href="/"
            className="flex cursor-pointer items-center gap-2.5"
            aria-label={`${SITE.name} home`}
            onClick={() => setMenuOpen(false)}
          >
            <Logo />
          </Link>
          <button
            ref={closeButton}
            type="button"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-brand-950 text-white transition-colors hover:bg-brand-800"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <X className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="my-auto py-8">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block cursor-pointer py-1.5 font-display text-[2.6rem] leading-none font-extrabold tracking-[-0.035em] transition-colors font-stretch-108%",
                      active ? "text-lime-500" : "text-white hover:text-lime-400",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0">
          <Button asChild variant="lime" size="lg" className="w-full">
            <Link href="/contact" onClick={() => setMenuOpen(false)}>
              Visit the farm
            </Link>
          </Button>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-white/65">Telephone</dt>
              <dd className="mt-0.5 font-semibold">{CONTACT.phone ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-white/65">Email</dt>
              <dd className="mt-0.5 font-semibold break-words">{CONTACT.email ?? "—"}</dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  );
}
