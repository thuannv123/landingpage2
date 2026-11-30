import { Award, RotateCcw } from "lucide-react";
import { certificate } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

export function Certificate() {
  return (
    <section id="chung-nhan" aria-labelledby="certificate-title" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading id="certificate-title" eyebrow="Giấy chứng nhận" title={certificate.title} lead={certificate.body} />
            <div data-reveal className="relative mt-10 overflow-hidden rounded-panel bg-secondary p-8 text-white">
              <div aria-hidden className="absolute -right-10 -top-10 size-48 rounded-full border-[28px] border-accent-gold/15" />
              <span className="relative inline-flex size-16 items-center justify-center rounded-full bg-accent-gold/15 ring-1 ring-accent-gold/40">
                <Award aria-hidden className="size-8 text-accent-gold" />
              </span>
              <p className="relative mt-6 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-white/60">
                Giấy chứng nhận hoàn thành khoá học
              </p>
              <p className="relative mt-1 text-xl font-bold">Video AI · TVC AI · Phim AI</p>
              <p className="relative mt-2 text-[0.9375rem] text-accent-gold">Do VTV Nam Bộ cấp</p>
            </div>
          </div>

          <div data-reveal>
            <h3 className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-muted">
              Điều kiện (áp dụng cho cả 3 khoá)
            </h3>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2">
              {certificate.conditions.map((c, i) => (
                <li key={c} className="flex gap-4 rounded-card border border-line bg-white p-5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-container text-[0.875rem] font-bold text-primary-strong">
                    {i + 1}
                  </span>
                  <span className="font-medium leading-snug">{c}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex gap-4 rounded-card bg-surface-alt p-5">
              <RotateCcw aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-green" />
              <p className="text-[0.9375rem] text-muted">{certificate.grading}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
