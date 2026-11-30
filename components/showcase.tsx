"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { type ShowcaseGroup, showcase, showcaseGroups } from "@/lib/content";
import { Container, SectionHeading, cn } from "./ui";

type Item = (typeof showcase.items)[number];
type Filter = "all" | ShowcaseGroup;

const groupLabel = Object.fromEntries(showcaseGroups.map((g) => [g.id, g.label])) as Record<ShowcaseGroup, string>;

/**
 * Thumbnail first, YouTube player only after a click: keeps the page light,
 * and because the click happens before the player loads, it can start with sound.
 */
function VideoCard({ item }: { item: Item }) {
  const [playing, setPlaying] = useState(false);
  const student = item.by === "student";

  return (
    <li className="flex flex-col">
      <div className="relative overflow-hidden rounded-card bg-black ring-1 ring-white/10">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
            title={item.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="block aspect-video w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Phát video ${item.title}`}
            className="group relative block aspect-video w-full"
          >
            <Image
              src={`/images/products/${item.id}.jpg`}
              alt=""
              fill
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <span
              className={cn(
                "absolute left-3 top-3 rounded-md px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wider backdrop-blur",
                student ? "bg-accent-gold text-secondary-strong" : "bg-black/55 text-white",
              )}
            >
              {student ? "Sản phẩm học viên" : "Sản phẩm giảng viên"}
            </span>
            <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-strong text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.6)] transition-transform group-hover:scale-110">
              <Play aria-hidden className="ml-0.5 size-6 fill-current" />
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 font-semibold text-white">{item.title}</p>
      <p className="text-[0.8125rem] text-white/55">{groupLabel[item.group]}</p>
    </li>
  );
}

export function Showcase() {
  const [filter, setFilter] = useState<Filter>("all");

  // Only show tabs for groups that already have videos.
  const groups = showcaseGroups.filter((g) => showcase.items.some((i) => i.group === g.id));
  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "Tất cả", count: showcase.items.length },
    ...groups.map((g) => ({ id: g.id, label: g.label, count: showcase.items.filter((i) => i.group === g.id).length })),
  ];
  const visible = filter === "all" ? showcase.items : showcase.items.filter((i) => i.group === filter);

  return (
    <section id="san-pham" aria-labelledby="showcase-title" className="relative isolate overflow-hidden bg-secondary-strong py-20 text-white lg:py-28">
      <div aria-hidden className="absolute -right-40 top-0 -z-10 size-[520px] rounded-full bg-primary/20 blur-[120px]" />
      <Container>
        <SectionHeading id="showcase-title" tone="dark" eyebrow="Sản phẩm học viên và giảng viên" title={showcase.title} />

        {tabs.length > 2 && (
          <div role="tablist" aria-label="Lọc theo nhóm sản phẩm" className="mt-10 flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={filter === t.id}
                onClick={() => setFilter(t.id)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.9375rem] font-semibold transition-colors",
                  filter === t.id ? "bg-white text-secondary-strong" : "bg-white/10 text-white/80 hover:bg-white/15 hover:text-white",
                )}
              >
                {t.label}
                <span className={cn("text-[0.8125rem]", filter === t.id ? "text-muted" : "text-white/50")}>{t.count}</span>
              </button>
            ))}
          </div>
        )}

        <ul className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <VideoCard key={item.id} item={item} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
