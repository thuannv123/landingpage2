/**
 * Single source of truth for all landing page copy.
 *
 * Source: Google Doc "LandingPage_BoiDuong_NghiepVu_Livestream_VTVNamBo" (client brief, 2026-11-23).
 * Items the brief marks with ⚑ are still awaiting confirmation — they are tagged `// ⚑` below.
 * Items the brief explicitly says are unsourced (e.g. Sam, Liêu Hà Trinh as alumni) are left out.
 */

export const course = {
  name: "Lớp Bồi dưỡng Nghiệp vụ Livestream",
  headline: "Lớp Bồi dưỡng Nghiệp vụ Livestream TMĐT",
  duration: "5 ngày · 8 buổi học và thực hành",
  venue: "Toà nhà VTV Nam Bộ", // ⚑
  location: "232/14 Võ Thị Sáu, phường Xuân Hòa, TP.HCM", // ⚑
  intake: "Định kỳ 02 lớp/tháng",
  tuition: "7.000.000 đồng/học viên",
  tuitionValue: 7000000,
  minAge: 15, // ⚑
} as const;

export const organizer = {
  name: "VTV Nam Bộ",
  fullName: "Trung tâm Truyền hình Việt Nam khu vực Nam Bộ (VTV Nam Bộ)",
  partner: "V-HUB", // ⚑
  /** Logo lockup requested by client 2026-11-23: VTV Nam Bộ on top, VSCN + V-HUB side by side below. */
  lockup: {
    top: { name: "VTV Nam Bộ", logo: "/images/brand/vtvnambo-logo.png", width: 397, height: 98 },
    bottom: [
      { name: "VSCN — VTV South Creator Network", logo: "/images/brand/vscn-logo.png", width: 600, height: 374 },
      { name: "V-HUB", logo: "/images/brand/vhub-logo.png", width: 596, height: 220 },
    ],
  },
} as const;

export const contact = {
  hotline: { label: "079 611 2301", href: "tel:+84796112301" },
  facebook: { label: "hoccungvtv9", href: "https://www.facebook.com/hoccungvtv9" }, // ⚑
} as const;

/** Google Form — embedded on the page in the registration section. */
const FORM_ID = "1FAIpQLSevy1dkmk0VnrqF7s8mSRHvFAFY_2XFLmtOdCYnUzyxHAOE8Q"; // supplied by client 2026-11-30
export const REGISTRATION_FORM_URL = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform`;
export const REGISTRATION_EMBED_URL = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform?embedded=true`;
export const REGISTER_ANCHOR = "#dang-ky";
/**
 * The form is public (embed returns 200), so it is shown directly on the page.
 * Set to false if the form is ever restricted to signed-in Google users — the section then shows a button instead.
 */
export const FORM_EMBED_ENABLED = true;
export const CTA_LABEL = "Đăng ký nhận lịch lớp gần nhất";

export const KOC_VIET_URL = "https://kocviet.com/";

/** Hero video — Facebook reel supplied by client 2026-11-23 (must stay public for the embed to play). */
export const HERO_VIDEO = {
  url: "https://www.facebook.com/reel/2492511424576591/",
};

export const navLinks = [
  { href: "#loi-ich", label: "Quyền lợi" },
  { href: "#hoc-vien", label: "Nghệ sĩ" },
  { href: "#phap-ly", label: "Luật mới" },
  { href: "#co-so-vat-chat", label: "Cơ sở vật chất" },
  { href: "#hoc-phi", label: "Học phí" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
] as const;

/* S01 · Hero ---------------------------------------------------------- */

export const hero = {
  eyebrow: "Chương trình đào tạo thực chiến · VTV Nam Bộ",
  sub: "5 ngày học và thực hành ngay tại VTV Nam Bộ. Nắm vững luật trước khi lên sóng, làm chủ một phiên live từ kịch bản đến thiết bị, nhận Giấy chứng nhận do VTV Nam Bộ cấp và bước vào các phiên livestream thật cùng nhãn hàng trong hệ sinh thái thương mại điện tử của VTV Nam Bộ.",
  // Sam confirmed by client 2026-11-23 (hero video is Sam's reel from the class).
  alumniLine: ["Sam", "Khổng Tú Quỳnh", "Trác Thúy Miêu", "Chế Nguyễn Quỳnh Châu", "Nhã Phương", "Sĩ Thanh", "Trương Quỳnh Anh"],
} as const;

/* S02 · Quick facts --------------------------------------------------- */

export const quickFacts = [
  { label: "Thời lượng", value: "5 ngày · 8 buổi học và thực hành" },
  { label: "Địa điểm", value: "Học trực tiếp tại toà nhà VTV Nam Bộ, TP.HCM" }, // ⚑
  { label: "Đầu ra", value: "Giấy chứng nhận hoàn thành khoá học do VTV Nam Bộ cấp" },
  { label: "Khai giảng", value: "Định kỳ. Lịch lớp gần nhất gửi khi đăng ký" },
] as const;

/* S03 · Benefits ------------------------------------------------------ */

export const benefitsTitle = "Học ở đài truyền hình, làm việc với nhãn hàng thật";

export const benefits = [
  {
    index: "01",
    title: "Học trong môi trường chuẩn đài truyền hình",
    body: "Mọi buổi thực hành diễn ra trong studio của VTV Nam Bộ, với hệ thống ánh sáng, âm thanh, máy quay và ê-kíp kỹ thuật chuyên nghiệp. Bạn tập như đang lên sóng thật, không phải tập trước điện thoại ở nhà.",
  },
  {
    index: "02",
    title: "Người dạy là người đang làm nghề",
    body: "Chuyên gia thuế và luật thương mại điện tử, giảng viên truyền hình, host livestream hàng đầu trực tiếp đứng lớp và hướng dẫn bạn ngay tại chỗ.",
  },
  {
    index: "03",
    title: "Hiểu luật trước khi cầm micro",
    body: "Một buổi riêng về Luật Thương mại điện tử, quảng cáo, thuế khi bán hàng online và đạo đức nghề nghiệp. Bạn biết mình phải kiểm tra gì trước mỗi phiên live, nói gì được và không được nói gì.",
  },
  {
    index: "04",
    title: "Giấy chứng nhận do VTV Nam Bộ cấp",
    body: "Học viên đạt yêu cầu được cấp Giấy chứng nhận hoàn thành khoá học do VTV Nam Bộ cấp.",
  },
  {
    index: "05",
    title: "Thực chiến cùng nhãn hàng sau khoá học",
    // ⚑ "hệ sinh thái MCN thương mại điện tử của VTV Nam Bộ"
    body: "Học viên đạt yêu cầu được ưu tiên tham gia vận hành các phiên livestream thực tế thuộc dự án của VTV Nam Bộ và đối tác, làm việc với các nhãn hàng lớn trong hệ sinh thái MCN thương mại điện tử của VTV Nam Bộ. Đồng thời được định danh trên ứng dụng KOC VIỆT để nhãn hàng tìm thấy và kết nối booking.",
  },
] as const;

/* S04 · Alumni -------------------------------------------------------- */

export const alumni = {
  title: "Đã quen ống kính, họ vẫn chọn ngồi vào lớp học",
  lead: "Tháng 9/2026, VTV Nam Bộ là nơi diễn ra Lớp bồi dưỡng nghiệp vụ Livestream. Trong lớp có những ca sĩ, MC, diễn viên đã nhiều năm đứng trước máy quay. Họ đến để học điều mà kinh nghiệm không tự dạy: livestream bán hàng thế nào cho đúng luật và bền nghề.",
} as const;

/* S05 · Why now — legal ------------------------------------------------ */

export const legal = {
  title: "Từ 01/7/2026, livestream bán hàng đã có luật chơi riêng",
  timeline: [
    { date: "12/2024", law: "NĐ 147/2024/NĐ-CP", note: "Chỉ tài khoản đã xác thực mới được đăng bài, livestream" },
    {
      date: "01/01/2026",
      law: "Luật Quảng cáo sửa đổi (75/2025/QH15)",
      note: "Người có ảnh hưởng phải xác minh nhãn hàng, chỉ giới thiệu sản phẩm đã dùng hoặc hiểu rõ, gắn nhãn quảng cáo",
    },
    { date: "15/5/2026", law: "NĐ 87/2026/NĐ-CP", note: "Có mức phạt riêng cho người có ảnh hưởng" },
    {
      date: "01/7/2026",
      law: "Luật Thương mại điện tử (122/2025/QH15) và NĐ 248/2026/NĐ-CP",
      note: "Người livestream bán hàng phải xác thực danh tính; nền tảng phải có quy chế livestream công khai",
    },
  ],
  duties: [
    "Xác thực danh tính với nền tảng",
    "Nhận đủ giấy tờ điều kiện kinh doanh và giấy tờ chất lượng sản phẩm từ người bán. Thiếu thì từ chối hợp tác",
    "Với nhóm hàng phải xác nhận nội dung quảng cáo: chỉ nói đúng nội dung đã được xác nhận",
    "Không nói sai công dụng, xuất xứ, chất lượng, giá",
    "Gắn nhãn quảng cáo; dừng phiên live khi phát hiện vi phạm",
  ],
  penalties: [
    { amount: "40–80 triệu đồng", text: "khi quảng cáo mà không xác minh độ tin cậy của sản phẩm, nhãn hàng" },
    { amount: "80–100 triệu đồng", text: "khi giới thiệu sản phẩm chưa dùng, chưa hiểu rõ" },
    { amount: null, text: "Nền tảng buộc dừng phiên live vi phạm; hình ảnh, âm thanh phiên live được lưu tối thiểu 12 tháng" },
  ],
  basis:
    "Căn cứ: Luật TMĐT 122/2025/QH15 (Điều 22, 23, 24); NĐ 248/2026/NĐ-CP; Luật Quảng cáo sửa đổi 75/2025/QH15; NĐ 87/2026/NĐ-CP; NĐ 147/2024/NĐ-CP. Nội dung mang tính tổng hợp, không thay thế tư vấn pháp lý.",
  cta: "Học đúng luật ngay từ phiên live đầu tiên",
} as const;

/* S06 · After the course ---------------------------------------------- */

export const pathway = {
  title: "Học xong là bắt đầu làm việc",
  steps: [
    { title: "Hoàn thành khoá học", body: "Đạt yêu cầu đánh giá, nhận Giấy chứng nhận do VTV Nam Bộ cấp" },
    { title: "Định danh trên KOC VIỆT", body: "Hoàn thiện hồ sơ chính danh để nhãn hàng tìm thấy bạn" },
    { title: "Tham gia phiên live thực tế", body: "Vận hành các phiên livestream thuộc dự án của VTV Nam Bộ và đối tác: daily live, Megalive" }, // ⚑
    { title: "Kết nối nhãn hàng", body: "Làm việc với các nhãn hàng trong hệ sinh thái MCN thương mại điện tử của VTV Nam Bộ, mở rộng cơ hội booking" },
  ],
} as const;

/* S07 · Facilities ---------------------------------------------------- */

export const facilities = {
  title: "Phòng học là studio",
  items: [
    { title: "Studio livestream chuẩn đài", body: "Ánh sáng, máy quay, âm thanh chuyên nghiệp; mỗi học viên được thực hành trực tiếp" },
    { title: "Hệ thống studio daily live", body: "20 studio cho phiên live hằng ngày của nhãn hàng" }, // ⚑
    { title: "Mega studio", body: "5 không gian cho các phiên Megalive quy mô lớn" }, // ⚑
    { title: "Khu kỹ thuật, điều khiển", body: "Học viên quan sát và thao tác quy trình phát sóng" },
  ],
} as const;

/* S08 · Experts ------------------------------------------------------- */

export const experts = {
  title: "Học từ người làm nghề ở bốn góc nhìn",
  groups: [
    { group: "Pháp lý và thuế", who: "Chuyên gia thuế, chuyên gia thương mại điện tử", focus: "Luật TMĐT, quảng cáo, nghĩa vụ thuế khi bán hàng online" },
    { group: "Truyền hình", who: "Đạo diễn, biên tập viên, MC từ VTV", focus: "Làm chủ ống kính, đài từ, tổ chức sản xuất một phiên live" },
    { group: "Thực chiến", who: "Host livestream, KOL/KOC đang bán hàng", focus: "Kịch bản bán hàng, giữ nhịp phiên live, case-study thật" },
    { group: "Nền tảng", who: "Đại diện, đối tác nền tảng", focus: "Chính sách và cách vận hành của từng nền tảng" }, // ⚑
  ],
} as const;

/* S10 · Certificate --------------------------------------------------- */

export const certificate = {
  title: "Giấy chứng nhận do VTV Nam Bộ cấp",
  body: "Học viên đạt yêu cầu được cấp Giấy chứng nhận hoàn thành Lớp Bồi dưỡng Nghiệp vụ Livestream, do VTV Nam Bộ cấp.",
  conditions: [
    "Tham gia tối thiểu 80% thời lượng khoá học",
    "Hoàn thành bài thực hành",
    "Đạt yêu cầu đánh giá cuối khoá",
    "Tuân thủ quy chế lớp học",
  ],
  retake: "Học viên chưa đạt được kiểm tra lại tối đa 02 lần.", // ⚑
} as const;

/* S11 · Audience ------------------------------------------------------ */

export const audience = {
  title: "Dành cho người muốn livestream nghiêm túc",
  rows: [
    { who: "KOC, KOL, nhà sáng tạo nội dung", gets: "Phiên live chuyên nghiệp hơn, đúng luật, được nhãn hàng tin tưởng" },
    { who: "Chủ shop, hộ kinh doanh", gets: "Tự đứng live bán sản phẩm của mình có quy trình" },
    { who: "Nhân sự marketing, bán hàng của doanh nghiệp", gets: "Đủ năng lực vận hành kênh livestream cho doanh nghiệp" },
    { who: "Người mới muốn theo nghề host livestream", gets: "Nền tảng nghề và cơ hội thực chiến sau khoá học" },
  ],
  note: "Không yêu cầu kinh nghiệm livestream trước. Học viên từ 15 tuổi trở lên.", // ⚑ age
} as const;

/* S12 · Intake & tuition ---------------------------------------------- */

export const pricing = {
  title: "Lớp tiếp theo đang nhận đăng ký",
  items: [
    { label: "Khai giảng", value: "Định kỳ 02 lớp/tháng", note: "Lịch lớp gần nhất gửi ngay khi bạn đăng ký" },
    { label: "Học phí", value: "7.000.000 đồng", note: "/học viên" },
    { label: "Ưu đãi", value: "Nhóm & doanh nghiệp", note: "Ưu đãi khi đăng ký nhóm hoặc doanh nghiệp đào tạo đội ngũ" }, // ⚑
  ],
} as const;

/* S13 · FAQ ----------------------------------------------------------- */

export const faqs = [
  {
    q: "Tôi chưa từng livestream, có học được không?",
    a: "Được. Khoá học bắt đầu từ nền tảng và có thực hành từng bước tại studio. Không yêu cầu kinh nghiệm trước.",
  },
  {
    q: "Có phải có chứng chỉ mới được livestream bán hàng không?",
    a: "Hiện pháp luật chưa yêu cầu. Tuy nhiên từ 01/7/2026, người livestream bán hàng có nhiều nghĩa vụ cụ thể: xác thực danh tính, kiểm tra giấy tờ sản phẩm, không nói sai công dụng, gắn nhãn quảng cáo. Khoá học giúp bạn thực hiện đúng các nghĩa vụ này.",
  },
  {
    q: "Giấy chứng nhận do ai cấp, có giá trị thế nào?",
    a: "VTV Nam Bộ cấp cho học viên đạt yêu cầu, xác nhận bạn đã hoàn thành chương trình bồi dưỡng nghiệp vụ livestream. Đây không phải văn bằng, chứng chỉ thuộc hệ thống giáo dục quốc dân.",
  },
  {
    q: "Học ở đâu, học trực tiếp hay online?",
    a: "Học trực tiếp tại toà nhà VTV Nam Bộ, 232/14 Võ Thị Sáu, phường Xuân Hòa, TP.HCM.", // ⚑
  },
  {
    q: "Sau khoá học tôi có chắc chắn được tham gia phiên live hay được booking không?",
    a: "Học viên đạt yêu cầu được ưu tiên tham gia các phiên livestream thực tế của dự án VTV Nam Bộ và đối tác. Việc được chọn và được booking phụ thuộc kết quả của bạn và nhu cầu nhãn hàng. Chương trình không cam kết việc làm hay thu nhập.",
  },
  {
    q: "Khoá này có phải lớp mà các nghệ sĩ đã học không?",
    a: "Không. Lớp các nghệ sĩ tham gia (tháng 9/2026) đã tổ chức và học viên đều đã nhận chứng nhận tốt nghiệp.",
  },
  {
    q: "Tôi nghỉ một buổi thì sao?",
    a: "Bạn cần tham gia tối thiểu 80% thời lượng để đủ điều kiện nhận Giấy chứng nhận. Liên hệ ban tổ chức để được sắp xếp học bù.", // ⚑
  },
  {
    q: "Doanh nghiệp muốn đào tạo đội ngũ livestream riêng?",
    a: "Có lớp riêng cho doanh nghiệp, nội dung điều chỉnh theo ngành hàng. Để lại thông tin, chọn \"Doanh nghiệp\" trong form.", // ⚑
  },
  {
    q: "Học phí bao nhiêu, thanh toán thế nào?",
    a: "Học phí 7.000.000 đồng/học viên. Thanh toán bằng hình thức chuyển khoản.", // ⚑
  },
] as const;

/* S14 · Registration -------------------------------------------------- */

export const register = {
  title: "Giữ chỗ cho lớp gần nhất",
  sub: "Để lại thông tin, đội ngũ tư vấn liên hệ trong 2 giờ để gửi lịch học, học phí và hướng dẫn hoàn tất đăng ký.",
} as const;
