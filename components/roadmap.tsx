import { ArrowRight, Clapperboard, Film, Sparkles } from "lucide-react";
import { courses, roadmap } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

const byId = Object.fromEntries(courses.items.map((c) => [c.id, c]));

export function Roadmap() {
  return (
    <section id="lo-trinh" aria-labelledby="roadmap-title" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading id="roadmap-title" eyebrow="Lộ trình học" title={roadmap.title} />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Path diagram: Video AI → TVC AI / Phim AI */}
          <div data-reveal className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
            <a
              href="#video-ai"
              className="flex flex-col items-center gap-2 rounded-card bg-secondary px-4 py-6 text-center text-white transition-transform hover:-translate-y-0.5"
            >
              <Sparkles aria-hidden className="size-7 text-accent-gold" />
              <span className="text-lg font-extrabold uppercase">Video AI</span>
              <span className="text-[0.8125rem] text-white/70">Nền tảng</span>
            </a>

            <svg aria-hidden viewBox="0 0 60 120" className="h-28 w-10 text-line-strong sm:w-14" fill="none">
              <path d="M2 60 C 30 60, 30 18, 56 18" stroke="currentColor" strokeWidth="2.5" />
              <path d="M2 60 C 30 60, 30 102, 56 102" stroke="currentColor" strokeWidth="2.5" />
              <path d="M50 12 L57 18 L50 24 M50 96 L57 102 L50 108" stroke="currentColor" strokeWidth="2.5" />
            </svg>

            <div className="grid gap-3">
              <a href="#tvc-ai" className="flex items-center gap-3 rounded-card border border-line bg-white p-4 transition-colors hover:border-primary/50">
                <Clapperboard aria-hidden className="size-6 shrink-0 text-primary-strong" />
                <span>
                  <span className="block font-extrabold uppercase">TVC AI</span>
                  <span className="text-[0.8125rem] text-muted">Làm quảng cáo cho nhãn hàng</span>
                </span>
              </a>
              <a href="#phim-ai" className="flex items-center gap-3 rounded-card border border-line bg-white p-4 transition-colors hover:border-primary/50">
                <Film aria-hidden className="size-6 shrink-0 text-primary-strong" />
                <span>
                  <span className="block font-extrabold uppercase">Phim AI</span>
                  <span className="text-[0.8125rem] text-muted">Làm phim ngắn, mini-drama</span>
                </span>
              </a>
            </div>
          </div>

          {/* Where to start */}
          <ul className="grid gap-3">
            {roadmap.paths.map((p) => (
              <li key={p.who} data-reveal>
                <a
                  href={`#${p.course}`}
                  className="flex items-center gap-4 rounded-card border border-line bg-white p-5 transition-colors hover:border-primary/50"
                >
                  <div className="flex-1">
                    <p className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-muted">{p.who}</p>
                    <p className="mt-1 font-bold">{p.go}</p>
                  </div>
                  <span className="hidden text-[0.8125rem] text-muted sm:block">{byId[p.course]?.duration}</span>
                  <ArrowRight aria-hidden className="size-5 shrink-0 text-primary-strong" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
