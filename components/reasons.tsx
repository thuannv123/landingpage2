import Image from "next/image";
import { reasons } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

export function Reasons() {
  return (
    <section id="vi-sao" aria-labelledby="reasons-title" className="relative isolate overflow-hidden bg-secondary-strong py-20 text-white lg:py-28">
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 size-[520px] rounded-full bg-primary/20 blur-[120px]" />
      <Container>
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <SectionHeading id="reasons-title" tone="dark" eyebrow="Vì sao nên học AI ở VTV Nam Bộ?" title={reasons.title} lead={reasons.lead} />
          <figure data-reveal className="overflow-hidden rounded-panel ring-1 ring-white/10">
            <Image
              src="/images/course/podcast-micro.jpg"
              alt="Không gian thu âm, ghi hình trong studio"
              width={1154}
              height={461}
              sizes="(min-width: 1024px) 460px, 100vw"
              className="aspect-[16/9] h-auto w-full object-cover"
            />
          </figure>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {reasons.items.map((r, i) => (
            <li key={r.title} data-reveal className="flex flex-col rounded-card bg-white/[0.06] p-6 ring-1 ring-white/10">
              <span className="text-3xl font-extrabold tracking-tight text-primary-on-dark">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-bold leading-snug">{r.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-secondary-muted">{r.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
