import Image from "next/image";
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
            <div data-reveal className="relative mt-10 overflow-hidden rounded-panel bg-secondary text-white">
              <Image
                src="/images/course/lop-hoc-vtv-nam-bo.jpg"
                alt="Học viên nhận giấy chứng nhận tại VTV Nam Bộ"
                width={1184}
                height={1035}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="aspect-[4/3] h-auto w-full object-cover object-[50%_60%]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-secondary-strong via-secondary-strong/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-6">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-gold/20 ring-1 ring-accent-gold/50">
                  <Award aria-hidden className="size-6 text-accent-gold" />
                </span>
                <div>
                  <p className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-white/70">
                    Giấy chứng nhận hoàn thành khoá học
                  </p>
                  <p className="mt-0.5 font-bold">Do VTV Nam Bộ cấp</p>
                </div>
              </div>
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
