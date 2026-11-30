import { CircleAlert, ListChecks } from "lucide-react";
import { REGISTER_ANCHOR, legal } from "@/lib/content";
import { ButtonLink, Container, SectionHeading } from "./ui";

export function Legal() {
  return (
    <section id="phap-ly" aria-labelledby="legal-title" className="relative isolate overflow-hidden bg-secondary-strong py-20 text-white lg:py-28">
      <div aria-hidden className="absolute -right-40 top-0 -z-10 size-[520px] rounded-full bg-primary/20 blur-[120px]" />
      <Container>
        <SectionHeading
          id="legal-title"
          tone="dark"
          eyebrow="Vì sao cần nghiệp vụ ngay bây giờ"
          title={legal.title}
          className="max-w-3xl"
        />

        {/* Timeline */}
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {legal.timeline.map((t, i) => {
            const last = i === legal.timeline.length - 1;
            return (
              <li
                key={t.date}
                data-reveal
                className={`relative rounded-card p-6 ${last ? "bg-primary-strong" : "bg-white/[0.06] ring-1 ring-white/10"}`}
              >
                <p className={`text-2xl font-extrabold tracking-tight ${last ? "text-white" : "text-primary-on-dark"}`}>{t.date}</p>
                <p className="mt-2 text-[0.875rem] font-semibold text-white/90">{t.law}</p>
                <p className={`mt-3 text-[0.9375rem] leading-relaxed ${last ? "text-white/90" : "text-secondary-muted"}`}>{t.note}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <div data-reveal className="rounded-panel bg-white p-6 text-ink sm:p-8">
            <h3 className="flex items-center gap-3 text-lg font-bold">
              <ListChecks aria-hidden className="size-5 text-accent-green" />
              Trước mỗi phiên live, luật yêu cầu bạn
            </h3>
            <ol className="mt-5 space-y-3">
              {legal.duties.map((d, i) => (
                <li key={d} className="flex gap-4">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-[0.8125rem] font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-[0.9375rem] leading-relaxed">{d}</span>
                </li>
              ))}
            </ol>
          </div>

          <div data-reveal className="rounded-panel bg-white/[0.06] p-6 ring-1 ring-white/10 sm:p-8">
            <h3 className="flex items-center gap-3 text-lg font-bold">
              <CircleAlert aria-hidden className="size-5 text-primary-on-dark" />
              Nếu sai
            </h3>
            <ul className="mt-5 space-y-4">
              {legal.penalties.map((p) => (
                <li key={p.text} className="border-l-2 border-primary pl-4">
                  {p.amount && <p className="text-xl font-extrabold text-white">Phạt {p.amount}</p>}
                  <p className="text-[0.9375rem] leading-relaxed text-secondary-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal className="mt-10 flex justify-center">
          <ButtonLink href={REGISTER_ANCHOR} arrow>
            {legal.cta}
          </ButtonLink>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-[0.8125rem] leading-relaxed text-white/50">{legal.basis}</p>
      </Container>
    </section>
  );
}
