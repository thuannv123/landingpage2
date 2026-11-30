import { Clapperboard, LayoutGrid, Radio, Scale } from "lucide-react";
import { experts } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

const icons = [Scale, Clapperboard, Radio, LayoutGrid];

export function Experts() {
  return (
    <section id="giang-vien" aria-labelledby="experts-title" className="bg-surface-alt py-20 lg:py-28">
      <Container>
        <SectionHeading id="experts-title" eyebrow="Chuyên gia và giảng viên" title={experts.title} />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {experts.groups.map((g, i) => {
            const Icon = icons[i];
            return (
              <article key={g.group} data-reveal className="flex flex-col rounded-card border border-line bg-white p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary-container text-primary-strong">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{g.group}</h3>
                <p className="mt-1 text-[0.9375rem] font-medium text-ink/85">{g.who}</p>
                <p className="mt-4 border-t border-line pt-4 text-[0.9375rem] leading-relaxed text-muted">
                  <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-secondary">Phụ trách</span>
                  {g.focus}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
