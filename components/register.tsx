import { BadgePercent, ClipboardList, ExternalLink, GraduationCap, MapPin, Phone } from "lucide-react";
import { FORM_EMBED_ENABLED, REGISTRATION_EMBED_URL, REGISTRATION_FORM_URL, contact, courses, register, site } from "@/lib/content";
import { FacebookIcon } from "./icons";
import { Container, Eyebrow } from "./ui";

export function Register() {
  return (
    <section
      id="dang-ky"
      aria-labelledby="register-title"
      className="relative isolate overflow-hidden bg-secondary py-20 text-white lg:py-28"
    >
      <div aria-hidden className="absolute -right-40 bottom-0 -z-10 size-[560px] rounded-full bg-primary/25 blur-[140px]" />

      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Summary */}
          <div data-reveal className="lg:sticky lg:top-[calc(var(--top-h)+2rem)]">
            <Eyebrow tone="dark">Đăng ký</Eyebrow>
            <h2 id="register-title" className="mt-4 text-[clamp(1.75rem,1.2rem+2.3vw,2.75rem)] font-bold">
              {register.title}
            </h2>
            <p className="mt-4 max-w-lg text-[1.0625rem] text-secondary-muted">{register.sub}</p>

            <dl className="mt-8 space-y-4 border-t border-white/10 pt-8">
              {[
                { icon: GraduationCap, label: "Khoá học", value: courses.items.map((c) => `${c.name} (${c.duration})`).join(" · ") },
                { icon: BadgePercent, label: "Ưu đãi", value: "Giảm 10% học phí khi đăng ký trong hôm nay" },
                { icon: MapPin, label: "Địa điểm học", value: `${site.venue}, ${site.location}` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-primary-on-dark" />
                  <div>
                    <dt className="text-[0.8125rem] uppercase tracking-[0.1em] text-white/55">{label}</dt>
                    <dd className="mt-0.5 font-semibold">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-[0.9375rem] font-semibold">Liên hệ trực tiếp</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={contact.hotline.href}
                  className="inline-flex min-h-11 items-center gap-2 rounded-btn bg-white px-4 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-primary-container"
                >
                  <Phone aria-hidden className="size-4 text-primary-strong" />
                  {contact.hotline.label}
                </a>
                <a
                  href={contact.facebook.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center gap-2 rounded-btn border border-white/30 px-4 text-[0.9375rem] font-semibold transition-colors hover:border-white"
                >
                  <FacebookIcon className="size-4" />
                  {contact.facebook.label}
                </a>
              </div>
            </div>
          </div>

          {/* Google Form — embedded when public, otherwise a button that opens it */}
          {FORM_EMBED_ENABLED ? (
          <div data-reveal className="overflow-hidden rounded-panel bg-white text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
            <iframe
              src={REGISTRATION_EMBED_URL}
              title="Form đăng ký khoá học AI — VTV Nam Bộ"
              loading="lazy"
              className="block h-[1100px] w-full border-0"
            >
              Đang tải form…
            </iframe>
            <p className="border-t border-line px-6 py-4 text-center text-[0.875rem] text-muted">
              Form không hiển thị?{" "}
              <a
                href={REGISTRATION_FORM_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 font-semibold text-primary-strong hover:underline"
              >
                Mở form trong tab mới
                <ExternalLink aria-hidden className="size-3.5" />
              </a>
            </p>
          </div>
          ) : (
            <div data-reveal className="rounded-panel bg-white p-6 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] sm:p-10">
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary-container text-primary-strong">
                <ClipboardList aria-hidden className="size-7" />
              </span>
              <h3 className="mt-6 text-2xl font-bold">Chọn khoá và để lại thông tin</h3>
              <p className="mt-2 text-muted">
                Chọn Video AI, TVC AI hoặc Phim AI (hoặc chọn &quot;cần tư vấn&quot;), điền họ tên và số điện thoại/Zalo. Tư
                vấn viên gửi học phí, lịch khai giảng và mã ưu đãi cho bạn.
              </p>
              <a
                href={REGISTRATION_FORM_URL}
                target="_blank"
                rel="noopener"
                className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-btn bg-primary-strong px-6 py-4 text-lg font-semibold text-white shadow-[0_10px_30px_-10px_rgb(200_18_31/0.55)] transition-colors hover:bg-primary-deep"
              >
                {register.button}
                <ExternalLink aria-hidden className="size-5" />
              </a>
              <p className="mt-3 text-center text-[0.8125rem] text-muted">
                {register.privacy} Form mở trong tab mới (Google Forms).
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
