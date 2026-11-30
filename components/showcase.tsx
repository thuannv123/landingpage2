"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { showcase } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

type Item = (typeof showcase.items)[number];

/**
 * Thumbnail first, YouTube player only after a click: keeps the page light with 6 videos,
 * and because the click happens before the player loads, it can start with sound.
 */
function VideoCard({ item }: { item: Item }) {
  const [playing, setPlaying] = useState(false);

  return (
    <li data-reveal className="flex flex-col">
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
            <span className="absolute left-3 top-3 rounded-md bg-black/55 px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-white backdrop-blur">
              {item.kind}
            </span>
            <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-strong text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.6)] transition-transform group-hover:scale-110">
              <Play aria-hidden className="ml-0.5 size-6 fill-current" />
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 font-semibold text-white">{item.title}</p>
    </li>
  );
}

export function Showcase() {
  return (
    <section id="san-pham" aria-labelledby="showcase-title" className="relative isolate overflow-hidden bg-secondary-strong py-20 text-white lg:py-28">
      <div aria-hidden className="absolute -right-40 top-0 -z-10 size-[520px] rounded-full bg-primary/20 blur-[120px]" />
      <Container>
        <SectionHeading id="showcase-title" tone="dark" eyebrow="Sản phẩm học viên và giảng viên" title={showcase.title} />

        <ul className="mt-12 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {showcase.items.map((item) => (
            <VideoCard key={item.id} item={item} />
          ))}
        </ul>

        <p data-reveal className="mt-10 text-[0.875rem] text-white/60">
          {showcase.credit}
        </p>
      </Container>
    </section>
  );
}
