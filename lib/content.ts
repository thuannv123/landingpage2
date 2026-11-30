/**
 * Single source of truth for all landing page copy.
 *
 * Source: Google Doc "LandingPage_KhoaHoc_VideoAI_TVCAI_FilmAI_VTVNamBo" (client brief, 2026-11-30).
 * Hotline and address are kept from the livestream page, as the client asked.
 * Items the brief marks with ⚑ are still awaiting confirmation — they are tagged `// ⚑` below.
 * Brief items that are only placeholders (e.g. "[Cấu hình máy tối thiểu ⚑]") are left out until filled in.
 */

export const site = {
  name: "Khoá học Video AI · TVC AI · Phim AI",
  shortName: "Khoá học AI",
  headerLabel: ["Khoá học AI", "VTV Nam Bộ · VSCN"],
  venue: "Studio VSCN",
  location: "232/14 Võ Thị Sáu, phường Xuân Hòa, TP.HCM",
} as const;

export const organizer = {
  name: "VTV Nam Bộ",
  fullName: "Trung tâm Truyền hình Việt Nam khu vực Nam Bộ (VTV Nam Bộ)",
  network: "VSCN – VTV South Creators Network",
  partners: "NetViet · Hoà Bình Film", // ⚑
  /** Header logo lockup: VTV Nam Bộ | VSCN (brief S01). */
  logos: [
    { name: "VTV Nam Bộ", logo: "/images/brand/vtvnambo-logo.png", width: 397, height: 98 },
    { name: "VSCN — VTV South Creators Network", logo: "/images/brand/vscn-logo.png", width: 600, height: 374 },
  ],
} as const;

export const contact = {
  hotline: { label: "079 611 2301", href: "tel:+84796112301" },
  facebook: { label: "VSCN Học cùng VTV9", href: "https://www.facebook.com/hoccungvtv9" }, // ⚑
} as const;

/** Google Form — opened in a new tab from the registration section. */
const FORM_ID = "1FAIpQLSevy1dkmk0VnrqF7s8mSRHvFAFY_2XFLmtOdCYnUzyxHAOE8Q"; // supplied by client 2026-11-30
export const REGISTRATION_FORM_URL = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform`;
export const REGISTRATION_EMBED_URL = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform?embedded=true`;
export const REGISTER_ANCHOR = "#dang-ky";
/**
 * Client preference (2026-11-30): show a button that opens the Google Form in a new tab, like Landing-Page.
 * Set to true to embed the form on the page instead.
 */
export const FORM_EMBED_ENABLED = false;
export const CTA_LABEL = "Giữ ưu đãi 10%";

/** Hero video — YouTube "TVC AI DiorLS", supplied by client 2026-11-30. Autoplays muted (browser rule). */
export const HERO_VIDEO = {
  id: "Kozmst9h3kU",
  title: "TVC AI DiorLS",
  url: "https://www.youtube.com/watch?v=Kozmst9h3kU",
};

/** Instructors-section video — YouTube "TVC AI - xe điện GX30", requested by client 2026-11-30. */
export const EXPERTS_VIDEO = {
  id: "gzQUzmNbKOg",
  title: "TVC AI - xe điện GX30",
  url: "https://www.youtube.com/watch?v=gzQUzmNbKOg",
};

export const navLinks = [
  { href: "#khoa-hoc", label: "Khoá học" },
  { href: "#vi-sao", label: "Vì sao chọn" },
  { href: "#quyen-loi", label: "Quyền lợi" },
  { href: "#lo-trinh", label: "Lộ trình" },
  { href: "#giang-vien", label: "Giảng viên" },
  { href: "#san-pham", label: "Sản phẩm" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
] as const;

/* S02 · Offer ---------------------------------------------------------- */

export const offer = {
  bar: "Ưu đãi 10% học phí tất cả khoá AI",
  // Countdown runs to 24:00 (Vietnam time) and restarts each day — brief S02.
  title: "Giảm 10% học phí cho cả 3 khoá. Ưu đãi kết thúc sau 24h00 hôm nay",
  points: [
    "Áp dụng cho Video AI, TVC AI, Phim AI",
    "Điều kiện: đăng ký trước 24h và hoàn tất học phí trong 10 ngày kể từ khi nhận mã", // ⚑ 10 ngày
    "Học phí từng khoá và mức giảm cụ thể được tư vấn viên gửi ngay sau khi bạn đăng ký",
  ],
  note: "Ưu đãi không áp dụng đồng thời với chương trình khác.", // ⚑
  cta: "Giữ ưu đãi 10% ngay",
} as const;

/* S01 · Hero ----------------------------------------------------------- */

export const hero = {
  eyebrow: "Khối Sản xuất Nội dung AI · VTV Nam Bộ",
  title: { before: "Học làm ", highlight: "Video AI, TVC AI, Phim AI", after: " cùng Đài Truyền hình Việt Nam" },
  sub: "Ba khóa thực hành do VTV Nam Bộ tổ chức. Học tại studio với đạo diễn, biên tập viên hình ảnh và chuyên gia sản xuất AI. Mỗi khoá kết thúc bằng sản phẩm thật của chính bạn: bộ clip bán hàng, một TVC 15–30 giây hoặc một phim ngắn AI.",
  badge: "Giảm 10% học phí cho cả 3 khoá khi đăng ký ngay hôm nay",
  secondaryCta: "Xem 3 khoá học",
} as const;

/* S03 · Courses -------------------------------------------------------- */

export type Course = {
  id: string;
  name: string;
  level: string;
  slogan: string;
  fit: string;
  prereq: string;
  duration: string;
  outcome: string;
  cta: string;
};

export const courses: { title: string; note: string; items: Course[] } = {
  title: "Ba khoá, ba cấp độ, một mục tiêu: làm ra sản phẩm dùng được ngay",
  note: "Chưa chắc chọn khoá nào? Để lại thông tin, VTV Nam Bộ sẽ gợi ý lộ trình theo mục tiêu của bạn.",
  items: [
    {
      id: "video-ai",
      name: "Video AI",
      level: "Nền tảng",
      slogan: "Từ ý tưởng đến video hoàn chỉnh bằng AI",
      fit: "Người mới, KOC/KOL, chủ shop, nhân sự marketing muốn tự làm video không cần quay dựng truyền thống",
      prereq: "Biết dùng máy tính cơ bản. Không cần kinh nghiệm dựng phim",
      duration: "5 buổi · 20 giờ",
      outcome: "8–10 clip AI đóng gói thành portfolio",
      cta: "Chọn khoá Video AI",
    },
    {
      id: "tvc-ai",
      name: "TVC AI",
      level: "Nâng cao",
      slogan: "Phim quảng cáo chuẩn thương hiệu bằng AI",
      fit: "Nhân sự agency, marketing in-house, freelancer sản xuất quảng cáo",
      prereq: "Đã học Video AI hoặc đã biết tạo ảnh/video AI cơ bản",
      duration: "8 buổi · 32 giờ",
      outcome: "01 TVC 15–30s chuẩn phát sóng/digital + key visual + bộ khung viết kịch bản TVC của riêng bạn",
      cta: "Chọn khoá TVC AI",
    },
    {
      id: "phim-ai",
      name: "Phim AI chuyên sâu",
      level: "Chuyên sâu",
      slogan: "Làm chủ kỹ năng cao cấp trong làm phim bằng AI",
      fit: "Nhà làm phim, biên kịch, đạo diễn, ê-kíp mini-drama, phim ngắn",
      prereq: "Đã có nền tảng video AI",
      duration: "8 buổi · 32 giờ",
      outcome: "01 phim ngắn AI 3–5 phút (hoặc 1 tập mini-drama) đủ chuẩn dự thi, phát hành",
      cta: "Chọn khoá Phim AI",
    },
  ],
};

/* S04 · Why VTV Nam Bộ ------------------------------------------------- */

export const reasons = {
  title: "Công cụ AI ai cũng dùng được. Biết kể chuyện bằng hình ảnh mới là nghề",
  lead: "Công cụ AI thay đổi theo tháng. Cái giữ giá trị lâu là tư duy hình ảnh, kịch bản, nhịp dựng, màu và âm thanh, những thứ người làm truyền hình rèn mỗi ngày. Ở VTV Nam Bộ, bạn học AI từ chính những người giỏi nhất.",
  items: [
    {
      title: "Đơn vị tổ chức là đài truyền hình quốc gia",
      body: "VTV Nam Bộ là Trung tâm Truyền hình Việt Nam khu vực Nam Bộ, thuộc Đài Truyền hình Việt Nam. Chương trình được VTV Nam Bộ thẩm định trước khi tuyển sinh.", // ⚑
    },
    {
      title: "Người dạy đang làm nghề",
      body: "Đạo diễn, biên tập viên hình ảnh từ VTV; đạo diễn quảng cáo, colorist, VFX artist; chuyên gia sản xuất nội dung AI từ NetViet và Hoà Bình Film.",
    },
    {
      title: "Học trong môi trường sản xuất thật",
      body: "Lớp học đặt trong hệ sinh thái studio, phim trường của VTV Nam Bộ. Bạn làm việc theo quy trình ê-kíp như một dự án thật: nhận brief, duyệt ý tưởng, sản xuất, bảo vệ trước hội đồng.", // ⚑
    },
    {
      title: "Học đúng luật ngay từ đầu",
      body: "Bản quyền, quyền hình ảnh người thật, đạo đức khi nhân bản giọng nói, gắn nhãn nội dung AI. Học trước để sản phẩm của bạn đăng được, bán được, không bị gỡ.",
    },
  ],
} as const;

/* S05 · Benefits ------------------------------------------------------- */

export const benefits = {
  title: "Đăng ký hôm nay, bạn nhận được",
  items: [
    { title: "Ưu đãi 10% học phí", body: "Áp dụng cho cả 3 khoá khi đăng ký giữ chỗ trong hôm nay" },
    {
      title: "Sản phẩm thật vào portfolio",
      body: "Mỗi buổi đều có bài thực hành; cuối khoá có đồ án hoàn chỉnh để gửi khách hàng, nhà tuyển dụng",
    },
    { title: "Được kèm sát", body: "Sĩ số giới hạn 15 học viên/lớp; có giảng viên nhận xét từng sản phẩm" }, // ⚑ sĩ số
    {
      title: "Bộ công cụ cá nhân",
      body: "Biết chọn công cụ AI theo nhu cầu và chi phí; khoá TVC có thêm bộ khung viết kịch bản TVC tái sử dụng cho sản xuất hàng loạt",
    },
    { title: "Giấy chứng nhận hoàn thành khoá học", body: "Cấp cho học viên đạt yêu cầu. Chứng nhận do VTV Nam Bộ cấp" },
    {
      title: "Cơ hội làm dự án thật",
      body: "Học viên có sản phẩm tốt được giới thiệu tham gia các dự án sản xuất video, TVC, mini-drama trong hệ sinh thái VTV Nam Bộ – V-HUB và đối tác",
    },
  ],
} as const;

/* S06 · Roadmap -------------------------------------------------------- */

export const roadmap = {
  title: "Bắt đầu từ đâu cũng có đường đi tiếp",
  paths: [
    { who: "Mới bắt đầu với AI", go: "Học Video AI trước", course: "video-ai" },
    { who: "Đã làm video/marketing, biết AI cơ bản", go: "Vào thẳng TVC AI", course: "tvc-ai" },
    { who: "Đã làm video AI, muốn làm phim", go: "Vào thẳng Phim AI", course: "phim-ai" },
  ],
} as const;

/* S07 · Instructors ---------------------------------------------------- */

export const experts = {
  title: "Người dạy là người đang làm ra sản phẩm",
  groups: [
    { group: "Truyền hình", who: "Đạo diễn, biên tập viên hình ảnh từ VTV và ê-kíp sản xuất", courses: "Video AI" },
    { group: "Quảng cáo", who: "Đạo diễn TVC, Creative Director", courses: "TVC AI" },
    { group: "Điện ảnh", who: "Đạo diễn phim, biên kịch chuyên nghiệp", courses: "Phim AI" },
    { group: "Hậu kỳ", who: "Colorist (DI), VFX/compositing artist, chuyên gia âm thanh điện ảnh", courses: "TVC AI, Phim AI" },
    { group: "Sản xuất AI", who: "Chuyên gia AI production thực chiến từ NetViet, Hoà Bình Film", courses: "Cả 3 khoá" },
    { group: "Khách mời", who: "Nhà sáng tạo đang kiếm tiền từ video AI; nhãn hàng, agency", courses: "Video AI, TVC AI" },
  ],
} as const;

/* S08 · Work samples ------------------------------------------------- */
/* Videos are YouTube IDs; thumbnails live in /public/images/products/<id>.jpg.
   `by`: "student" → label "Sản phẩm học viên"; "instructor" → "Sản phẩm giảng viên"
   (NetViet's AI production team teaches all 3 courses, per the brief). */

export type ShowcaseGroup = "clip" | "tvc" | "film";

export const showcaseGroups: { id: ShowcaseGroup; label: string }[] = [
  { id: "clip", label: "Clip bán hàng" },
  { id: "tvc", label: "TVC" },
  { id: "film", label: "Phim ngắn AI" },
];

export const showcase: {
  title: string;
  items: { id: string; title: string; group: ShowcaseGroup; by: "student" | "instructor" }[];
} = {
  title: "Xem trước những gì bạn sẽ làm được",
  items: [
    { id: "UeRUOYObVyg", title: "Video AI NOVERA", group: "clip", by: "instructor" },
    { id: "O-9da0t0dt4", title: "TVC AI HEINEKEN", group: "tvc", by: "instructor" },
    { id: "8lLY6duDcI8", title: "TVC AI Coca-Cola", group: "tvc", by: "instructor" },
    { id: "KYQOVrtDyNU", title: "TVC AI Comfort", group: "tvc", by: "instructor" },
    { id: "fMFuWRbAHr8", title: "TVC AI Alpha Express Logistics", group: "tvc", by: "instructor" },
    { id: "T8N_qNtwZlg", title: "TVC AI Dự án BĐS LARISTA", group: "tvc", by: "instructor" },
  ],
};

/* S09 · Certificate ---------------------------------------------------- */

export const certificate = {
  title: "Hoàn thành đồ án, nhận Giấy chứng nhận",
  body: "Học viên đạt yêu cầu được cấp Giấy chứng nhận hoàn thành khoá học do VTV Nam Bộ cấp.",
  conditions: [
    "Tham dự tối thiểu 80% thời lượng",
    "Nộp đủ bài thực hành từng buổi",
    "Hoàn thành đồ án và bài kiểm tra cuối khoá đạt yêu cầu",
    "Tuân thủ quy chế lớp học và chuẩn mực đạo đức nghề nghiệp",
  ],
  grading: "Đánh giá theo 2 mức: Đạt / Không đạt. Được kiểm tra lại tối đa 02 lần.",
} as const;

/* S12 · FAQ ------------------------------------------------------------ */
/* Brief Q4 (máy tính, công cụ AI) and Q5 (quyền sản phẩm) are still placeholders ⚑ — not shown yet. */

export const faqs = [
  {
    q: "Học phí bao nhiêu?",
    a: "Học phí khác nhau theo thời lượng từng khoá. Tư vấn viên gửi học phí chính xác kèm mức giảm 10% ngay khi bạn đăng ký.",
  },
  {
    q: "Tôi chưa từng dùng AI, học được không?",
    a: "Được, với khoá Video AI. Chỉ cần biết dùng máy tính cơ bản. TVC AI và Phim AI cần nền tảng video AI, bạn có thể học Video AI trước.",
  },
  {
    q: "Học trực tiếp hay online?",
    a: "Kết hợp học trực tiếp tại studio và trực tuyến. Lịch cụ thể được gửi khi đăng ký.", // ⚑
  },
  {
    q: "Giấy chứng nhận do ai cấp?",
    a: "VTV Nam Bộ cấp Giấy chứng nhận hoàn thành khoá học cho học viên đạt yêu cầu.",
  },
  {
    q: "Học xong có được nhận việc, nhận dự án không?",
    a: "Học viên có sản phẩm tốt được giới thiệu tham gia các dự án sản xuất trong hệ sinh thái VTV Nam Bộ – V-HUB và đối tác. Chương trình không cam kết việc làm hay thu nhập.",
  },
  {
    q: "Nghỉ một buổi thì sao?",
    a: "Cần tham dự tối thiểu 80% thời lượng để đủ điều kiện nhận Giấy chứng nhận. Liên hệ ban tổ chức để được sắp xếp học bù.", // ⚑
  },
  {
    q: "Doanh nghiệp đăng ký cho đội ngũ được không?",
    a: "Được. Chọn \"Doanh nghiệp\" trong form, tư vấn viên sẽ gửi phương án lớp riêng.", // ⚑
  },
] as const;

/* S13 · Registration --------------------------------------------------- */

export const register = {
  title: "Giữ ưu đãi 10% cho khoá của bạn",
  sub: "Điền 1 phút. Tư vấn viên liên hệ ngay để gửi học phí, lịch khai giảng và mã ưu đãi.",
  button: "Giữ ưu đãi 10%",
  privacy: "Thông tin của bạn chỉ dùng để tư vấn khoá học.",
} as const;
