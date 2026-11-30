"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { OrganizerLogos } from "./organizer-logos";
import { CTA_LABEL, REGISTER_ANCHOR, navLinks, offer, site } from "@/lib/content";
import { Countdown } from "./countdown";
import { ButtonLink, cn } from "./ui";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
        solid ? "bg-white/95 shadow-[0_1px_0_var(--color-border)] backdrop-blur" : "bg-transparent",
      )}
    >
      <a
        href="#noi-dung"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-btn focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Bỏ qua điều hướng
      </a>
      {/* S02 · Offer bar — stays on top while scrolling */}
      <a
        href={REGISTER_ANCHOR}
        className="flex h-[var(--bar-h)] items-center justify-center gap-2 bg-primary-strong px-4 text-[0.8125rem] font-semibold text-white transition-colors hover:bg-primary-deep sm:gap-3 sm:text-[0.875rem]"
      >
        <span className="truncate">{offer.bar}</span>
        <span aria-hidden className="text-white/50">·</span>
        <span className="shrink-0">
          Còn <Countdown className="text-accent-gold" />
        </span>
        <span className="hidden shrink-0 underline underline-offset-2 sm:inline">Giữ ưu đãi →</span>
      </a>

      <div className="mx-auto flex h-[var(--header-h)] max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="VTV Nam Bộ — về đầu trang">
          <OrganizerLogos priority className={cn("transition-shadow", solid && "px-0")} />
          <span
            className={cn(
              "hidden border-l pl-3 text-[0.8125rem] font-semibold leading-tight xl:block",
              solid ? "border-line text-ink" : "border-white/30 text-white",
            )}
          >
            {site.headerLabel[0]}
            <br />
            {site.headerLabel[1]}
          </span>
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-2.5 py-2 text-[0.9375rem] font-medium transition-colors",
                    solid ? "text-ink hover:text-primary-strong" : "text-white/85 hover:text-white",
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href={REGISTER_ANCHOR} className="min-h-11 whitespace-nowrap px-5">
              {CTA_LABEL}
            </ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-btn lg:hidden",
              solid ? "text-ink hover:bg-surface-alt" : "text-white hover:bg-white/10",
            )}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="h-[calc(100dvh-var(--top-h))] overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <nav aria-label="Điều hướng di động" className="px-4 pb-10 pt-4 sm:px-6">
          <ul className="divide-y divide-line">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 text-lg font-semibold text-ink"
                >
                  {l.label}
                  <span aria-hidden className="text-primary-strong">→</span>
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href={REGISTER_ANCHOR} onClick={() => setOpen(false)} className="mt-6 w-full" arrow>
            {CTA_LABEL}
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
