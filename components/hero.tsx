import Image from "next/image";
import { BadgePercent, Clapperboard, Film, Sparkles } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, courses, hero } from "@/lib/content";
import { BrandRibbon, ButtonLink, Container, Eyebrow } from "./ui";

const courseIcons = [Sparkles, Clapperboard, Film];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-secondary-strong text-white">
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[640px] rounded-full bg-primary/25 blur-[120px]" />
      <div aria-hidden className="absolute -bottom-48 -left-32 -z-10 size-[420px] rounded-full bg-accent-blue/20 blur-[120px]" />

      <Container className="pb-16 pt-[calc(var(--top-h)+2.5rem)] lg:pb-24 lg:pt-[calc(var(--top-h)+4rem)]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
          {/* Copy */}
          <div>
            <Eyebrow tone="dark">{hero.eyebrow}</Eyebrow>
            <h1
              id="hero-title"
              className="mt-5 text-[clamp(2.125rem,1.3rem+3.2vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em]"
            >
              {hero.title.before}
              <span className="text-primary-on-dark">{hero.title.highlight}</span>
              {hero.title.after}
            </h1>

            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-secondary-muted sm:text-lg">{hero.sub}</p>

            <p className="mt-7 inline-flex items-center gap-2.5 rounded-2xl bg-accent-gold px-4 py-2.5 text-[0.9375rem] font-bold text-secondary-strong shadow-[0_10px_30px_-12px_rgb(255_213_106/0.7)]">
              <BadgePercent aria-hidden className="size-5 shrink-0" />
              {hero.badge}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:whitespace-nowrap">
              <ButtonLink href={REGISTER_ANCHOR} arrow>
                {CTA_LABEL}
              </ButtonLink>
              <ButtonLink href="#khoa-hoc" variant="ghost-dark">
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>

          {/* Visual — real class photo + the three courses at a glance */}
          <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
            <div className="relative overflow-hidden rounded-panel border border-white/10 bg-secondary shadow-[0_40px_100px_-30px_rgb(0_0_0/0.7)]">
              <Image
                src="/images/course/lop-hoc-vtv-nam-bo.jpg"
                alt="Học viên và ban tổ chức tại một lớp học của VTV Nam Bộ"
                width={1184}
                height={1035}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="aspect-[4/3] h-auto w-full object-cover object-[50%_60%]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-secondary-strong/80 via-transparent to-transparent" />
              <span className="absolute left-5 top-5 rounded-md bg-black/45 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider backdrop-blur">
                Lớp học tại VTV Nam Bộ
              </span>
            </div>

            <ul className="relative mx-3 -mt-12 grid gap-2 rounded-card border border-line bg-white p-4 text-ink shadow-[0_24px_60px_-20px_rgb(6_18_43/0.55)] sm:mx-6 lg:-mt-16">
              <li className="flex items-center justify-between px-1 pb-1">
                <span className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-muted">3 khoá học</span>
                <BrandRibbon />
              </li>
              {courses.items.map((c, i) => {
                const Icon = courseIcons[i];
                return (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      className="flex items-center gap-3 rounded-xl bg-surface-alt px-3 py-2.5 transition-colors hover:bg-primary-container"
                    >
                      <Icon aria-hidden className="size-5 shrink-0 text-primary-strong" />
                      <span className="flex-1 font-semibold">{c.name}</span>
                      <span className="text-[0.8125rem] text-muted">{c.duration}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
