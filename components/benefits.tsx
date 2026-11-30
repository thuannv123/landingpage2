import Image from "next/image";
import { ArrowUpRight, Award, Clapperboard, Handshake, Scale, UsersRound } from "lucide-react";
import { CTA_LABEL, KOC_VIET_URL, REGISTER_ANCHOR, benefits, benefitsTitle } from "@/lib/content";
import { ButtonLink, Container, SectionHeading, cn } from "./ui";

const icons = [Clapperboard, UsersRound, Scale, Award, Handshake];

export function Benefits() {
  const [studio, teachers, law, cert, brands] = benefits;
  return (
    <section id="loi-ich" aria-labelledby="benefits-title" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading id="benefits-title" eyebrow="Năm quyền lợi khi học tại VTV Nam Bộ" title={benefitsTitle} />

        <div className="mt-12 grid gap-4 lg:grid-cols-6">
          {/* 01 — studio, with photo */}
          <article data-reveal className="overflow-hidden rounded-panel border border-line bg-white lg:col-span-4 lg:grid lg:grid-cols-2">
            <Image
              src="/images/course/lop-hoc-vtv-nam-bo.jpg"
              alt="Học viên nhận chứng nhận và chụp ảnh lưu niệm tại VTV Nam Bộ"
              width={1184}
              height={1035}
              sizes="(min-width: 1024px) 400px, 100vw"
              className="aspect-[4/3] h-full w-full object-cover object-[50%_60%]"
            />
            <Card item={studio} icon={icons[0]} className="border-0" />
          </article>

          <Card item={teachers} icon={icons[1]} className="lg:col-span-2" />
          <Card item={law} icon={icons[2]} className="lg:col-span-3" />
          <Card item={cert} icon={icons[3]} tone="navy" className="lg:col-span-3" />

          {/* 05 — brands, KOC VIỆT */}
          <article data-reveal className="relative overflow-hidden rounded-panel bg-primary-strong p-6 text-white sm:p-8 lg:col-span-6">
            <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-white/10" />
            <div className="relative grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
              <div>
                <p className="text-[0.8125rem] font-semibold tracking-[0.12em] text-white/70">{brands.index} / 05</p>
                <h3 className="mt-3 text-[clamp(1.375rem,1.1rem+1.1vw,1.875rem)] font-bold">{brands.title}</h3>
                <p className="mt-3 text-white/85">{brands.body}</p>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <a
                  href={KOC_VIET_URL}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  Tìm hiểu ứng dụng KOC VIỆT
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              </div>
            </div>
          </article>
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

function Card({
  item,
  icon: Icon,
  tone = "light",
  className,
}: {
  item: { index: string; title: string; body: string };
  icon: typeof Clapperboard;
  tone?: "light" | "navy";
  className?: string;
}) {
  const navy = tone === "navy";
  return (
    <article
      data-reveal
      className={cn(
        "flex flex-col rounded-panel p-6 sm:p-8",
        navy ? "bg-secondary text-white" : "border border-line bg-white",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "inline-flex size-11 items-center justify-center rounded-xl",
            navy ? "bg-accent-gold/15 text-accent-gold" : "bg-primary-container text-primary-strong",
          )}
        >
          <Icon aria-hidden className="size-5" />
        </span>
        <span className={cn("text-[0.8125rem] font-semibold tracking-[0.12em]", navy ? "text-white/55" : "text-muted")}>
          {item.index} / 05
        </span>
      </div>
      <h3 className="mt-6 text-xl font-bold leading-snug">{item.title}</h3>
      <p className={cn("mt-3 text-[0.9375rem] leading-relaxed", navy ? "text-secondary-muted" : "text-muted")}>{item.body}</p>
    </article>
  );
}
