import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { contact, course, organizer } from "@/lib/content";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// TODO: set NEXT_PUBLIC_SITE_URL to the production domain before publishing.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "Lớp Bồi dưỡng Nghiệp vụ Livestream TMĐT | Học cùng VTV Nam Bộ";
const description =
  "5 ngày học và thực hành ngay tại VTV Nam Bộ: luật thương mại điện tử, quảng cáo, thuế; kịch bản, kỹ năng dẫn, vận hành thiết bị trong studio chuẩn đài. Nhận Giấy chứng nhận do VTV Nam Bộ cấp. Học phí 7.000.000 đồng, khai giảng định kỳ 02 lớp/tháng.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "lớp nghiệp vụ livestream",
    "khóa học livestream",
    "đào tạo livestream bán hàng",
    "học livestream TP.HCM",
    "bồi dưỡng nghiệp vụ livestream",
    "luật thương mại điện tử livestream",
    "KOC Việt",
    "VTV Nam Bộ",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: organizer.name,
    title,
    description,
    url: "/",
    images: [
      {
        url: "/images/course/lop-hoc-vtv-nam-bo.jpg",
        width: 1184,
        height: 1035,
        alt: "Học viên nhận chứng nhận tại VTV Nam Bộ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/course/lop-hoc-vtv-nam-bo.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a347b",
  width: "device-width",
  initialScale: 1,
};

const provider = {
  "@type": "Organization",
  name: organizer.fullName,
  telephone: contact.hotline.label,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: course.headline,
  description,
  inLanguage: "vi",
  provider,
  offers: {
    "@type": "Offer",
    category: "Paid",
    price: course.tuitionValue,
    priceCurrency: "VND",
  },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "onsite",
    location: {
      "@type": "Place",
      name: course.venue,
      address: { "@type": "PostalAddress", streetAddress: course.location, addressCountry: "VN" },
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={beVietnam.variable} suppressHydrationWarning>
      <head>
        {/* Enables reveal animations only when JS runs — content stays visible otherwise. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
