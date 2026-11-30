import { Award, BadgePercent, BriefcaseBusiness, FolderKanban, UsersRound, Wrench } from "lucide-react";
import { CTA_LABEL, REGISTER_ANCHOR, benefits } from "@/lib/content";
import { ButtonLink, Container, SectionHeading, cn } from "./ui";

const icons = [BadgePercent, FolderKanban, UsersRound, Wrench, Award, BriefcaseBusiness];

export function Benefits() {
  return (
    <section id="quyen-loi" aria-labelledby="benefits-title" className="bg-surface-alt py-20 lg:py-28">
      <Container>
        <SectionHeading id="benefits-title" eyebrow="Quyền lợi học viên" title={benefits.title} />

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.items.map((b, i) => {
            const Icon = icons[i];
            const featured = i === 0;
            return (
              <li
                key={b.title}
                data-reveal
                className={cn(
                  "flex flex-col rounded-card p-6",
                  featured ? "bg-primary-strong text-white" : "border border-line bg-white",
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex size-11 items-center justify-center rounded-xl",
                      featured ? "bg-white/15 text-white" : "bg-primary-container text-primary-strong",
                    )}
                  >
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className={cn("text-[0.8125rem] font-semibold tracking-[0.12em]", featured ? "text-white/70" : "text-muted")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{b.title}</h3>
                <p className={cn("mt-2 text-[0.9375rem] leading-relaxed", featured ? "text-white/85" : "text-muted")}>{b.body}</p>
              </li>
            );
          })}
        </ol>

        <div data-reveal className="mt-10 flex justify-center">
          <ButtonLink href={REGISTER_ANCHOR} arrow>
            {CTA_LABEL}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
