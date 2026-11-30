import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { contact, courses, organizer, site } from "@/lib/content";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// TODO: set NEXT_PUBLIC_SITE_URL to the production domain before publishing.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "Khoá học Video AI, TVC AI, Phim AI | VTV Nam Bộ · VSCN";
const description =
  "Ba khoá thực hành Video AI, TVC AI, Phim AI do VTV Nam Bộ tổ chức. Học tại studio với đạo diễn, biên tập viên hình ảnh và chuyên gia sản xuất AI; kết thúc bằng sản phẩm thật của chính bạn. Nhận Giấy chứng nhận do VTV Nam Bộ cấp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "khoá học video AI",
    "khoá học TVC AI",
    "học làm phim AI",
    "sản xuất video bằng AI",
    "học AI TP.HCM",
    "VSCN",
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
        alt: "Lớp học tại VTV Nam Bộ",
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
  "@type": "ItemList",
  name: site.name,
  itemListElement: courses.items.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Course",
      name: `Khoá ${c.name}`,
      description: `${c.slogan}. ${c.duration}. Bạn mang về: ${c.outcome}.`,
      inLanguage: "vi",
      provider,
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "blended",
        location: {
          "@type": "Place",
          name: site.venue,
          address: { "@type": "PostalAddress", streetAddress: site.location, addressCountry: "VN" },
        },
      },
    },
  })),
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
