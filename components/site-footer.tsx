import { MapPin, Phone } from "lucide-react";
import { REGISTER_ANCHOR, contact, navLinks, organizer, site } from "@/lib/content";
import { FacebookIcon } from "./icons";
import { OrganizerLogos } from "./organizer-logos";
import { BrandRibbon, Container } from "./ui";

export function SiteFooter() {
  return (
    <footer className="bg-secondary-strong pb-28 pt-16 text-white lg:pb-10">
      <Container>
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr]">
          <div>
            <OrganizerLogos size="lg" className="px-4 py-2" />
            <dl className="mt-5 max-w-sm space-y-2 text-[0.9375rem]">
              <div>
                <dt className="text-[0.75rem] uppercase tracking-[0.1em] text-white/55">Đơn vị tổ chức</dt>
                <dd className="text-white/90">
                  {organizer.fullName} · {organizer.network}
                </dd>
              </div>
              <div>
                <dt className="text-[0.75rem] uppercase tracking-[0.1em] text-white/55">Đơn vị phối hợp chuyên môn</dt>
                <dd className="text-white/90">{organizer.partners}</dd>
              </div>
            </dl>
            <p className="mt-5 inline-flex items-center gap-3 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-white/60">
              <BrandRibbon />
              Khối Sản xuất Nội dung AI
            </p>
          </div>

          <nav aria-label="Liên kết chân trang">
            <h2 className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-white/55">Khám phá</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 lg:grid-cols-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[0.9375rem] text-white/85 hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={REGISTER_ANCHOR} className="text-[0.9375rem] font-semibold text-primary-on-dark hover:text-white">
                  Đăng ký
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-white/55">Liên hệ</h2>
            <ul className="mt-4 space-y-3 text-[0.9375rem]">
              <li className="flex gap-3">
                <Phone aria-hidden className="mt-1 size-4 shrink-0 text-primary-on-dark" />
                <a href={contact.hotline.href} className="hover:underline">
                  Hotline: {contact.hotline.label}
                </a>
              </li>
              <li className="flex gap-3">
                <FacebookIcon className="mt-1 size-4 shrink-0 text-primary-on-dark" />
                <a href={contact.facebook.href} target="_blank" rel="noopener" className="hover:underline">
                  Fanpage {contact.facebook.label}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-primary-on-dark" />
                <span className="text-white/85">
                  Địa điểm học: {site.venue}, {site.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-[0.8125rem] text-white/50 sm:flex-row sm:justify-between">
          <p>© 2026 {organizer.name}. Bảo lưu mọi quyền.</p>
          <a href={contact.facebook.href} target="_blank" rel="noopener" className="hover:text-white">
            facebook.com/hoccungvtv9
          </a>
        </div>
      </Container>
    </footer>
  );
}
