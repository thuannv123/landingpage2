import { ArrowRight, Briefcase, Mic, Store, UserRound } from "lucide-react";
import { audience } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

const icons = [Mic, Store, Briefcase, UserRound];

export function Audience() {
  return (
    <section id="doi-tuong" aria-labelledby="audience-title" className="bg-surface-alt py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading id="audience-title" eyebrow="Khoá học dành cho ai" title={audience.title} />
            <p data-reveal className="mt-6 rounded-card bg-white px-5 py-4 text-[0.9375rem] text-muted">
              {audience.note}
            </p>
          </div>

          <ul className="grid gap-3">
            {audience.rows.map((r, i) => {
              const Icon = icons[i];
              return (
                <li
                  key={r.who}
                  data-reveal
                  className="grid items-center gap-4 rounded-card border border-line bg-white p-5 sm:grid-cols-[1fr_auto_1fr] sm:gap-6"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-container text-primary-strong">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <div>
                      <p className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-muted">Bạn là</p>
                      <h3 className="font-bold leading-snug">{r.who}</h3>
                    </div>
                  </div>
                  <ArrowRight aria-hidden className="hidden size-5 text-primary sm:block" />
                  <div>
                    <p className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-accent-green">Bạn nhận được</p>
                    <p className="text-[0.9375rem] leading-snug text-ink/85">{r.gets}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
