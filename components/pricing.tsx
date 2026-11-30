import { CalendarDays, Tag, UsersRound } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, pricing } from "@/lib/content";
import { ButtonLink, Container, SectionHeading } from "./ui";

const icons = [CalendarDays, Tag, UsersRound];

export function Pricing() {
  return (
    <section id="hoc-phi" aria-labelledby="pricing-title" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading id="pricing-title" eyebrow="Lịch khai giảng và học phí" title={pricing.title} align="center" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          {pricing.items.map((it, i) => {
            const Icon = icons[i];
            const featured = i === 1;
            return (
              <div
                key={it.label}
                data-reveal
                className={`flex flex-col rounded-panel p-7 ${
                  featured ? "bg-secondary text-white shadow-[0_30px_60px_-30px_rgb(6_18_43/0.6)]" : "border border-line bg-white"
                }`}
              >
                <Icon aria-hidden className={`size-6 ${featured ? "text-accent-gold" : "text-primary-strong"}`} />
                <p className={`mt-5 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] ${featured ? "text-white/60" : "text-muted"}`}>
                  {it.label}
                </p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight">
                  {it.value}
                  {featured && <span className="text-base font-semibold text-white/70">{it.note}</span>}
                </p>
                {!featured && <p className="mt-2 text-[0.9375rem] text-muted">{it.note}</p>}
              </div>
            );
          })}
        </div>
        <div data-reveal className="mt-10 flex justify-center">
          <ButtonLink href={REGISTER_ANCHOR} arrow>
            {CTA_LABEL}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
