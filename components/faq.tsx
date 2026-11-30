import { Plus } from "lucide-react";
import { contact, faqs } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

export function Faq() {
  return (
    <section id="hoi-dap" aria-labelledby="faq-title" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            <SectionHeading id="faq-title" eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" />
            <p data-reveal className="mt-4 text-muted">
              Chưa thấy câu trả lời bạn cần? Gọi{" "}
              <a href={contact.hotline.href} className="font-semibold text-primary-strong hover:underline">
                {contact.hotline.label}
              </a>
              .
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} data-reveal className="group">
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-left text-[1.0625rem] font-semibold transition-colors hover:text-primary-strong">
                  {f.q}
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-alt transition-colors group-open:bg-primary-strong group-open:text-white">
                    <Plus aria-hidden className="size-4 transition-transform duration-300 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="pb-6 pr-12 text-[0.9375rem] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
