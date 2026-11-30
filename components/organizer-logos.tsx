import Image from "next/image";
import { organizer } from "@/lib/content";
import { cn } from "./ui";

/** Logo lockup on a white plate: VTV Nam Bộ on top, VSCN + V-HUB side by side below. */
export function OrganizerLogos({ size = "md", priority, className }: { size?: "md" | "lg"; priority?: boolean; className?: string }) {
  const { top, bottom } = organizer.lockup;
  const topH = size === "lg" ? "h-10" : "h-8";
  const rowH = size === "lg" ? "h-6" : "h-[18px]";
  return (
    <span className={cn("inline-flex flex-col items-center gap-1 rounded-lg bg-white px-3 py-1.5", className)}>
      <Image src={top.logo} alt={top.name} width={top.width} height={top.height} priority={priority} className={cn(topH, "w-auto")} />
      <span className="flex items-center gap-2">
        {bottom.map((u, i) => (
          <span key={u.name} className="flex items-center gap-2.5">
            {i > 0 && <span aria-hidden className="h-3.5 w-px bg-line-strong" />}
            <Image src={u.logo} alt={u.name} width={u.width} height={u.height} priority={priority} className={cn(rowH, "w-auto")} />
          </span>
        ))}
      </span>
    </span>
  );
}
