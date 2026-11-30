import Image from "next/image";
import { Camera, Lightbulb, MonitorPlay, Radio } from "lucide-react";
import { course, facilities } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

const icons = [Camera, Radio, Lightbulb, MonitorPlay];

export function Studio() {
  return (
    <section
      id="co-so-vat-chat"
      aria-labelledby="studio-title"
      className="relative isolate overflow-hidden bg-secondary-strong py-20 text-white lg:py-28"
    >
      <div aria-hidden className="absolute -left-40 top-1/3 -z-10 size-[520px] rounded-full bg-primary/20 blur-[120px]" />

      <Container>
        <SectionHeading
          id="studio-title"
          tone="dark"
          eyebrow="Cơ sở vật chất"
          title={facilities.title}
          lead={`${course.venue}, ${course.location}`}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          {/* Gallery */}
          <div data-reveal className="grid grid-cols-2 gap-3 self-start sm:gap-4">
            <figure className="relative col-span-2 overflow-hidden rounded-panel">
              <Image
                src="/images/course/podcast-micro.jpg"
                alt="Hai người dẫn đeo tai nghe, nói trước micro và điện thoại đặt trên chân máy"
                width={1154}
                height={461}
                quality={90}
                sizes="(min-width: 1024px) 600px, 100vw"
                className="aspect-[5/2] h-auto w-full object-cover"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-md bg-black/50 px-2.5 py-1 text-[0.75rem] font-medium backdrop-blur">
                Thu âm, ghi hình chuyên nghiệp
              </figcaption>
            </figure>
            <figure className="relative overflow-hidden rounded-card">
              <Image
                src="/images/course/ring-light-doc.jpg"
                alt="Điện thoại đặt giữa đèn vòng, sẵn sàng cho một phiên livestream"
                width={783}
                height={1260}
                quality={90}
                sizes="(min-width: 1024px) 300px, 50vw"
                className="aspect-square h-auto w-full object-cover object-[50%_35%]"
              />
            </figure>
            <figure className="relative overflow-hidden rounded-card">
              <Image
                src="/images/course/micro-tai-nghe.jpg"
                alt="Micro thu âm và tai nghe trong phòng studio"
                width={862}
                height={862}
                quality={90}
                sizes="(min-width: 1024px) 300px, 50vw"
                className="aspect-square h-auto w-full object-cover"
              />
            </figure>
          </div>

          {/* Facilities */}
          <ul className="space-y-1">
            {facilities.items.map(({ title, body }, i) => {
              const Icon = icons[i];
              return (
                <li key={title} data-reveal className="flex gap-5 rounded-card p-3 transition-colors hover:bg-white/5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary ring-1 ring-white/15">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-[1.0625rem] font-bold">{title}</h3>
                    <p className="mt-1 text-[0.9375rem] text-secondary-muted">{body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
