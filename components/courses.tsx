import { Clapperboard, Clock, Film, PackageCheck, Sparkles, UserRound, Wrench } from "lucide-react";
import { REGISTER_ANCHOR, courses } from "@/lib/content";
import { ButtonLink, Container, SectionHeading, cn } from "./ui";

const icons = [Sparkles, Clapperboard, Film];

export function Courses() {
  return (
    <section id="khoa-hoc" aria-labelledby="courses-title" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading id="courses-title" eyebrow="Chọn khoá hợp với bạn" title={courses.title} />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {courses.items.map((c, i) => {
            const Icon = icons[i];
            const featured = i === 1;
            return (
              <article
                key={c.id}
                id={c.id}
                data-reveal
                className={cn(
                  "flex scroll-mt-[calc(var(--top-h)+1rem)] flex-col rounded-panel p-6 sm:p-7",
                  featured ? "bg-secondary text-white shadow-[0_30px_60px_-30px_rgb(6_18_43/0.6)]" : "border border-line bg-white",
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex size-12 items-center justify-center rounded-xl",
                      featured ? "bg-white/10 text-accent-gold" : "bg-primary-container text-primary-strong",
                    )}
                  >
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-[0.75rem] font-semibold uppercase tracking-[0.1em]",
                      featured ? "bg-white/10 text-white/80" : "bg-surface-alt text-muted",
                    )}
                  >
                    {c.level}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-extrabold uppercase tracking-tight">{c.name}</h3>
                <p className={cn("mt-1 font-semibold", featured ? "text-primary-on-dark" : "text-primary-strong")}>{c.slogan}</p>

                <dl className={cn("mt-6 flex-1 space-y-4 border-t pt-6 text-[0.9375rem]", featured ? "border-white/10" : "border-line")}>
                  {[
                    { icon: UserRound, label: "Phù hợp với", value: c.fit },
                    { icon: Wrench, label: "Đầu vào", value: c.prereq },
                    { icon: Clock, label: "Thời lượng", value: c.duration },
                    { icon: PackageCheck, label: "Bạn mang về", value: c.outcome },
                  ].map(({ icon: RowIcon, label, value }) => (
                    <div key={label} className="flex gap-3">
                      <RowIcon aria-hidden className={cn("mt-0.5 size-4 shrink-0", featured ? "text-accent-gold" : "text-primary-strong")} />
                      <div>
                        <dt className={cn("text-[0.75rem] font-semibold uppercase tracking-[0.1em]", featured ? "text-white/55" : "text-muted")}>
                          {label}
                        </dt>
                        <dd className={cn("mt-0.5 leading-snug", label === "Thời lượng" && "font-bold")}>{value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>

                <ButtonLink href={REGISTER_ANCHOR} variant={featured ? "white" : "primary"} arrow className="mt-7 w-full">
                  {c.cta}
                </ButtonLink>
              </article>
            );
          })}
        </div>

        <p data-reveal className="mt-8 text-center text-[0.9375rem] text-muted">
          {courses.note}{" "}
          <a href={REGISTER_ANCHOR} className="font-semibold text-primary-strong underline-offset-2 hover:underline">
            Nhận tư vấn →
          </a>
        </p>
      </Container>
    </section>
  );
}
