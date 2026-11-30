import { Bot, Clapperboard, Film, Megaphone, Palette, Tv } from "lucide-react";
import { experts } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

const icons = [Tv, Megaphone, Film, Palette, Bot, Clapperboard];

export function Experts() {
  return (
    <section id="giang-vien" aria-labelledby="experts-title" className="bg-surface-alt py-20 lg:py-28">
      <Container>
        <SectionHeading id="experts-title" eyebrow="Giảng viên" title={experts.title} />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {experts.groups.map((g, i) => {
            const Icon = icons[i];
            return (
              <article key={g.group} data-reveal className="flex flex-col rounded-card border border-line bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary-container text-primary-strong">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="text-lg font-bold">{g.group}</h3>
                </div>
                <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink/85">{g.who}</p>
                <p className="mt-4 border-t border-line pt-4 text-[0.875rem]">
                  <span className="font-semibold uppercase tracking-[0.1em] text-secondary">Có mặt ở khoá: </span>
                  <span className="text-muted">{g.courses}</span>
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
