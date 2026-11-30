import { ArrowUpRight } from "lucide-react";
import { CTA_LABEL, KOC_VIET_URL, REGISTER_ANCHOR, pathway } from "@/lib/content";
import { ButtonLink, Container, SectionHeading } from "./ui";

export function Ecosystem() {
  return (
    <section id="sau-khoa-hoc" aria-labelledby="pathway-title" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="pathway-title" eyebrow="Sau khoá học" title={pathway.title} />
          <a
            data-reveal
            href={KOC_VIET_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 self-start text-[0.9375rem] font-semibold text-primary-strong underline decoration-primary/30 underline-offset-4 hover:decoration-primary lg:self-auto"
          >
            Ứng dụng KOC VIỆT
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {pathway.steps.map((s, i) => (
            <li key={s.title} data-reveal className="relative rounded-card border border-line bg-white p-6">
              <span
                className={`flex size-11 items-center justify-center rounded-xl text-[0.9375rem] font-bold ${
                  i === pathway.steps.length - 1 ? "bg-primary-strong text-white" : "bg-secondary text-white"
                }`}
              >
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{s.body}</p>
              {i < pathway.steps.length - 1 && (
                <span aria-hidden className="absolute -right-3 top-11 hidden h-px w-6 bg-line-strong lg:block" />
              )}
            </li>
          ))}
        </ol>

        <p data-reveal className="mt-6 text-[0.875rem] text-muted">
          Việc được chọn tham gia phiên live và được booking phụ thuộc kết quả học tập và nhu cầu nhãn hàng. Chương trình
          không cam kết việc làm hay thu nhập.
        </p>

        <div data-reveal className="mt-8">
          <ButtonLink href={REGISTER_ANCHOR} arrow>
            {CTA_LABEL}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
