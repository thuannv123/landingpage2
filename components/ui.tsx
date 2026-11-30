import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

/** The red / green / blue of the VTV mark, used as a small brand signature. */
export function BrandRibbon({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex h-3 items-end gap-[3px]", className)}>
      <span className="h-full w-[5px] -skew-x-[28deg] rounded-[1px] bg-accent-red" />
      <span className="h-full w-[5px] -skew-x-[28deg] rounded-[1px] bg-accent-green" />
      <span className="h-full w-[5px] -skew-x-[28deg] rounded-[1px] bg-accent-blue" />
    </span>
  );
}

export function Eyebrow({ children, tone = "light", className }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 text-[0.8125rem] font-semibold uppercase tracking-[0.14em]",
        tone === "light" ? "text-primary-strong" : "text-primary-on-dark",
        className,
      )}
    >
      <BrandRibbon />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "light",
  align = "left",
  className,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  id?: string;
}) {
  return (
    <div data-reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <Eyebrow tone={tone} className={align === "center" ? "justify-center" : undefined}>
        {eyebrow}
      </Eyebrow>
      <h2
        id={id}
        className={cn(
          "mt-4 text-[clamp(1.75rem,1.2rem+2.3vw,2.75rem)] font-bold",
          tone === "light" ? "text-ink" : "text-white",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-4 text-[1.0625rem] leading-relaxed", tone === "light" ? "text-muted" : "text-secondary-muted")}>
          {lead}
        </p>
      )}
    </div>
  );
}

type ButtonVariant = "primary" | "ghost-dark" | "outline" | "white";

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-strong text-white shadow-[0_10px_30px_-10px_rgb(200_18_31/0.55)] hover:bg-primary-deep",
  "ghost-dark": "border border-white/30 text-white hover:border-white hover:bg-white/10",
  outline: "border border-line-strong text-ink hover:border-ink",
  white: "bg-white text-secondary hover:bg-primary-container",
};

export function ButtonLink({
  variant = "primary",
  arrow = false,
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"a"> & { variant?: ButtonVariant; arrow?: boolean }) {
  return (
    <a
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-btn px-6 py-3 text-[0.9375rem] font-semibold transition-colors duration-200",
        buttonStyles[variant],
        className,
      )}
      {...props}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />}
    </a>
  );
}
