import Image from "next/image";
import { organizer } from "@/lib/content";
import { cn } from "./ui";

/** VTV Nam Bộ | VSCN lockup on a white plate (logos are designed for light backgrounds). */
export function OrganizerLogos({ size = "md", priority, className }: { size?: "md" | "lg"; priority?: boolean; className?: string }) {
  const h = size === "lg" ? "h-10" : "h-8";
  return (
    <span className={cn("inline-flex items-center gap-3 rounded-lg bg-white px-3 py-1.5", className)}>
      {organizer.logos.map((u, i) => (
        <span key={u.name} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden className="h-6 w-px bg-line-strong" />}
          <Image src={u.logo} alt={u.name} width={u.width} height={u.height} priority={priority} className={cn(h, "w-auto")} />
        </span>
      ))}
    </span>
  );
}
