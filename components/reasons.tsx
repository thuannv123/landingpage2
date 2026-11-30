import Image from "next/image";
import { reasons } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

export function Reasons() {
  return (
    <section id="vi-sao" aria-labelledby="reasons-title" className="relative isolate overflow-hidden bg-secondary-strong py-20 text-white lg:py-28">
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 size-[520px] rounded-full bg-primary/20 blur-[120px]" />
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <SectionHeading id="reasons-title" tone="dark" eyebrow="Vì sao nên học AI ở VTV Nam Bộ?" title={reasons.title} lead={reasons.lead} />
          <figure data-reveal className="grid grid-cols-2 gap-3">
            <Image
              src="/images/course/phong-hoc-1.jpg"
              alt="Phòng học tại VTV Nam Bộ, bàn ghế xếp hàng hướng về logo VTV Nam Bộ"
              width={810}
              height={1080}
              sizes="(min-width: 1024px) 240px, 50vw"
              className="aspect-[3/4] h-auto w-full rounded-card object-cover ring-1 ring-white/10"
            />
            <Image
              src="/images/course/phong-hoc-2.jpg"
              alt="Phòng học rộng với trần trang trí tam giác xanh và cửa sổ lớn"
              width={1086}
              height={1448}
              sizes="(min-width: 1024px) 240px, 50vw"
              className="mt-8 aspect-[3/4] h-auto w-full rounded-card object-cover ring-1 ring-white/10"
            />
            <figcaption className="col-span-2 text-[0.8125rem] text-white/60">Phòng học tại VTV Nam Bộ, 232/14 Võ Thị Sáu, TP.HCM</figcaption>
          </figure>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {reasons.items.map((r, i) => (
            <li key={r.title} data-reveal className="flex flex-col rounded-card bg-white/[0.06] p-6 ring-1 ring-white/10">
              <span className="text-3xl font-extrabold tracking-tight text-primary-on-dark">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-bold leading-snug">{r.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-secondary-muted">{r.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
