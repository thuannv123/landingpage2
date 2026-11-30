import Image from "next/image";
import { alumni } from "@/lib/content";
import { Container, SectionHeading } from "./ui";

export function Alumni() {
  return (
    <section id="hoc-vien" aria-labelledby="alumni-title" className="bg-surface-alt py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionHeading
            id="alumni-title"
            eyebrow="Những gương mặt đã học tại VTV Nam Bộ"
            title={alumni.title}
            lead={alumni.lead}
          />
          <figure data-reveal className="overflow-hidden rounded-panel">
            <Image
              src="/images/course/hoc-vien.jpg"
              alt="Học viên theo dõi buổi học tại VTV Nam Bộ"
              width={709}
              height={423}
              sizes="(min-width: 1024px) 520px, 100vw"
              className="aspect-[16/9] h-auto w-full object-cover object-[50%_30%]"
            />
          </figure>
        </div>

      </Container>
    </section>
  );
}
