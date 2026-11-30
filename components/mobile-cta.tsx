"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, contact, course } from "@/lib/content";
import { cn } from "./ui";

/** Sticky registration bar on small screens. Hidden over the hero and the registration form. */
export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const form = document.getElementById("dang-ky");
    if (!hero || !form) return;

    const state = { pastHero: false, onForm: false };
    const update = () => setVisible(state.pastHero && !state.onForm);

    const heroObs = new IntersectionObserver(([e]) => {
      state.pastHero = !e.isIntersecting;
      update();
    });
    const formObs = new IntersectionObserver(([e]) => {
      state.onForm = e.isIntersecting;
      update();
    });
    heroObs.observe(hero);
    formObs.observe(form);
    return () => {
      heroObs.disconnect();
      formObs.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 backdrop-blur transition-transform duration-300 lg:hidden",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <a
          href={contact.hotline.href}
          tabIndex={visible ? 0 : -1}
          aria-label={`Gọi hotline ${contact.hotline.label}`}
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-btn border border-line-strong text-ink"
        >
          <Phone aria-hidden className="size-5" />
        </a>
        <a
          href={REGISTER_ANCHOR}
          tabIndex={visible ? 0 : -1}
          className="flex min-h-12 flex-1 flex-col items-center justify-center rounded-btn bg-primary-strong px-4 text-white"
        >
          <span className="text-[0.9375rem] font-semibold leading-tight">{CTA_LABEL}</span>
          <span className="text-[0.75rem] leading-tight text-white/80">{course.intake} · Học phí 7.000.000đ</span>
        </a>
      </div>
    </div>
  );
}
