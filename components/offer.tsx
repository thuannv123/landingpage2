import { CircleCheck } from "lucide-react";
import { REGISTER_ANCHOR, offer } from "@/lib/content";
import { Countdown } from "./countdown";
import { ButtonLink, Container, Eyebrow } from "./ui";

export function Offer() {
  return (
    <section id="uu-dai" aria-labelledby="offer-title" className="relative isolate overflow-hidden bg-primary-strong py-20 text-white lg:py-24">
      <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-white/10" />
      <div aria-hidden className="absolute -bottom-32 -left-20 -z-10 size-80 rounded-full bg-primary-deep/60" />
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div data-reveal>
            <Eyebrow tone="dark" className="text-accent-gold">
              Ưu đãi 10%
            </Eyebrow>
            <h2 id="offer-title" className="mt-4 text-[clamp(1.75rem,1.2rem+2.3vw,2.75rem)] font-bold">
              {offer.title}
            </h2>
            <ul className="mt-6 space-y-3">
              {offer.points.map((p) => (
                <li key={p} className="flex gap-3 text-[1.0625rem] text-white/90">
                  <CircleCheck aria-hidden className="mt-1 size-5 shrink-0 text-accent-gold" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="rounded-panel bg-secondary-strong/40 p-6 ring-1 ring-white/15 backdrop-blur sm:p-8">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-white/70">Ưu đãi kết thúc sau</p>
            <Countdown variant="blocks" className="mt-4" />
            <ButtonLink href={REGISTER_ANCHOR} variant="white" arrow className="mt-7 w-full">
              {offer.cta}
            </ButtonLink>
            <p className="mt-4 text-center text-[0.8125rem] text-white/70">{offer.note}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
