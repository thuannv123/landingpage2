import { Award, Clapperboard, MapPin, Repeat } from "lucide-react";
import { CTA_LABEL, HERO_VIDEO, REGISTER_ANCHOR, course, hero, quickFacts } from "@/lib/content";
import { FbVideo } from "./fb-video";
import { BrandRibbon, ButtonLink, Container, Eyebrow } from "./ui";

const factIcons = [Clapperboard, MapPin, Award, Repeat];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-secondary-strong text-white">
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[640px] rounded-full bg-primary/25 blur-[120px]" />
      <div aria-hidden className="absolute -bottom-48 -left-32 -z-10 size-[420px] rounded-full bg-accent-blue/20 blur-[120px]" />

      <Container className="pb-14 pt-[calc(var(--header-h)+2.5rem)] lg:pb-20 lg:pt-[calc(var(--header-h)+4rem)]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
          {/* Copy */}
          <div>
            <Eyebrow tone="dark">{hero.eyebrow}</Eyebrow>
            <h1
              id="hero-title"
              className="mt-5 text-[clamp(2.25rem,1.4rem+3vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em]"
            >
              Lớp Bồi dưỡng Nghiệp vụ{" "}
              <span className="relative whitespace-nowrap text-primary-on-dark">
                Livestream
                <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-2.5 w-full text-primary">
                  <path d="M2 9C50 3 150 2 198 7" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </span>{" "}
              TMĐT
            </h1>

            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-secondary-muted sm:text-lg">{hero.sub}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:whitespace-nowrap">
              <ButtonLink href={REGISTER_ANCHOR} arrow>
                {CTA_LABEL}
              </ButtonLink>
              <ButtonLink href="#loi-ich" variant="ghost-dark">
                Xem quyền lợi khoá học
              </ButtonLink>
            </div>

            <p className="mt-8 max-w-xl border-l-2 border-primary pl-4 text-[0.9375rem] leading-relaxed text-white/80">
              Nơi các nghệ sĩ{" "}
              <span className="font-semibold text-white">{hero.alumniLine.join(", ")}</span>… đã học nghiệp vụ livestream.
            </p>
          </div>

          {/* Visual — video + next-intake strip, one dark "monitor" unit */}
          <div className="relative mx-auto w-full max-w-[400px]">
            <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-primary/25 blur-[90px]" />

            <div className="rounded-[32px] bg-white/[0.06] p-2.5 ring-1 ring-white/15 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.8)] backdrop-blur">
              {/* Header bar */}
              <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
                <span className="inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-white/70">
                  <BrandRibbon />
                  Học viên tại VTV Nam Bộ
                </span>
                <a
                  href={HERO_VIDEO.url}
                  target="_blank"
                  rel="noopener"
                  className="text-[0.75rem] font-medium text-white/55 underline-offset-2 hover:text-white hover:underline"
                >
                  Xem trên Facebook
                </a>
              </div>

              <div className="overflow-hidden rounded-[22px] bg-black">
                <FbVideo href={HERO_VIDEO.url} />
              </div>

              {/* Next-intake strip */}
              <div className="mt-2.5 rounded-[22px] bg-white/[0.07] p-4">
                <p className="flex items-center gap-2 text-[0.8125rem] font-semibold">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-green opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex size-2 rounded-full bg-accent-green" />
                  </span>
                  Lớp tiếp theo đang nhận đăng ký
                </p>
                <dl className="mt-3 grid grid-cols-2 divide-x divide-white/10 text-[0.8125rem]">
                  <div className="pr-3">
                    <dt className="text-white/55">Khai giảng</dt>
                    <dd className="mt-0.5 font-semibold text-white">{course.intake}</dd>
                  </div>
                  <div className="pl-4">
                    <dt className="text-white/55">Học phí</dt>
                    <dd className="mt-0.5 text-base font-bold text-accent-gold">7.000.000đ</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* S02 · Quick facts */}
      <div className="border-t border-white/10 bg-secondary/60 backdrop-blur">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {quickFacts.map(({ label, value }, i) => {
              const Icon = factIcons[i];
              return (
                <div
                  key={label}
                  className={`flex items-start gap-3 py-5 sm:py-6 ${i % 2 === 1 ? "border-l border-white/10 pl-4 sm:pl-6" : "pr-4"} ${
                    i > 0 ? "lg:border-l lg:border-white/10 lg:pl-6" : ""
                  } ${i < 2 ? "border-b border-white/10 lg:border-b-0" : ""}`}
                >
                  <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-primary-on-dark" />
                  <div>
                    <dt className="text-[0.75rem] uppercase tracking-[0.1em] text-white/55">{label}</dt>
                    <dd className="mt-0.5 text-[0.9375rem] font-semibold leading-snug">{value}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </Container>
      </div>
    </section>
  );
}
