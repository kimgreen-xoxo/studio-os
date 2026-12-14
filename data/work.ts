// 작업 사례 데이터.
// 사례를 추가할 때는 이 배열(work)에 객체 하나만 더 넣으면 목록·상세 화면에 자동 반영됨.
// 클라이언트 업체명은 쓰지 않고 업종명으로만 표기함.

/** 한국어·영어 한 쌍을 담는 타입. 화면에서는 value[locale] 로 꺼내 씀 */
export type L10n = { ko: string; en: string };

/** 어떤 모듈이 들어간 작업인지 */
export type Service = "design" | "development" | "marketing";

export type Work = {
  slug: string; // 주소에 들어감 → /ko/work/gym-pt
  featured: boolean; // true면 대표 5건 (홈 Selected work에 노출)
  title: L10n; // 카드·상세 페이지에 크게 들어가는 작업 제목
  industry: L10n; // 업종명. 업체명 대신 쓰는 분류용 값
  summary: L10n; // 목록 카드에 들어갈 한 줄
  period: string; // 작업 기간. 예: "2026.09 – 2026.12"
  services: Service[]; // 들어간 모듈
  tags: L10n[]; // 알약 태그(사용 도구). 한글로만 부르는 도구가 있어 번역 쌍으로 둠

  // 케이스 본문 — 기획서가 정한 고정 4단 구조
  problem: L10n; // 문제
  plan: L10n; // 설계
  build: L10n; // 개발
  result: L10n; // 결과
};

// 아직 내용을 받지 못한 칸에 임시로 넣어두는 값.
// 화면에 "TODO"가 그대로 보이므로 빠진 곳을 눈으로 바로 찾을 수 있음.
const TODO: L10n = { ko: "TODO: 내용 작성 필요", en: "TODO: content needed" };

export const work: Work[] = [
  // ───────────────────────── 대표 5건 ─────────────────────────
  {
    slug: "gym-pt",
    featured: true,
    title: { ko: "헬스장 PT 운영 시스템", en: "Gym PT operations system" },
    industry: { ko: "헬스장", en: "Fitness studio" },
    summary: {
      ko: "카카오 알림톡을 붙인 노션 기반 헬스장 PT 관리 시스템",
      en: "Notion-based system with KakaoTalk notifications for gym PT management.",
    },
    period: "2026.09 – 2026.12",
    services: ["design", "development"],
    tags: [
      { ko: "Notion", en: "Notion" },
      { ko: "Notion Workers", en: "Notion Workers" },
      { ko: "카카오 알림톡 (Solapi)", en: "KakaoTalk Alimtalk (Solapi)" },
    ],
    problem: {
      ko: "기존 CRM으로는 회원 관리만 되고, 트레이너별 매출과 OT→PT 전환율, 급여, KPI는 따로 계산해야 했습니다. 회원권 상품이 다양해 잔여 횟수와 만기 관리가 복잡했고, OT와 PT 일정이 흩어져 있어 트레이너 스케줄을 한눈에 보기 어려웠습니다.",
      en: "The existing CRM only handled member records. Revenue per trainer, OT-to-PT conversion, payroll, and KPIs all had to be calculated separately. With many different pass products, tracking remaining sessions and expiry dates was complicated, and because OT and PT schedules lived in different places, no one could see a trainer's schedule at a glance.",
    },
    plan: {
      ko: "요구사항을 그대로 옮기면 표가 지나치게 많아져, 회원·트레이너·회원권·결제내역·수업일정 5개 핵심 표로 다시 설계했습니다. OT→PT 전환은 OT일로부터 30일 이내 정식 PT 등록만 인정하고, 회원권은 수업 완료를 기준으로 차감하는 등 운영 기준을 먼저 확정했습니다. OT와 PT 일정은 한 캘린더에서 함께 보도록 구성했고, 카카오톡은 자동 발송하지 않고 담당자가 직접 체크했을 때만 나가도록 해 잘못 발송되는 일을 막았습니다.",
      en: "Mapping every request one-to-one would have produced far too many tables, so we redesigned the structure around five core tables: members, trainers, passes, payments, and sessions. We settled the operating rules first — an OT counts as converted only when a full PT package is purchased within 30 days of the OT, and a pass is decremented when a session is marked complete. OT and PT schedules share a single calendar. KakaoTalk messages are never sent automatically; they go out only when a staff member checks the box, which prevents messages from being sent by mistake.",
    },
    build: {
      ko: "Notion Workers로 트레이너 월 급여가 매월 1일 자동 생성되도록 구현했습니다. Solapi를 연동해 카카오 알림톡을 발송하고, 기존 회원 데이터 865명을 이관했습니다.",
      en: "We used Notion Workers to generate monthly trainer payroll automatically on the first of each month, integrated Solapi to send KakaoTalk Alimtalk messages, and migrated 865 existing member records.",
    },
    result: {
      ko: "현재 실제 운영 중입니다. 쓰면서 클라이언트가 FC 업무는 기존 CRM, PT 운영은 노션으로 나누기로 결정해, PT 중심으로 시스템을 정리하고 실제로 쓰이는 기능만 남긴 구조로 개선했습니다. (TODO: 운영 효과 수치)",
      en: "The system is live today. While using it, the client decided to split responsibilities — front-desk work stays in the existing CRM, PT operations run in Notion — so we trimmed the system down to the PT side and kept only the features actually in use. (TODO: impact metrics)",
    },
  },
  {
    slug: "content-automation",
    featured: true,
    title: { ko: "콘텐츠 자동화 제품", en: "Content automation product" },
    industry: { ko: "콘텐츠 제작", en: "Content production" },
    summary: {
      ko: "AI로 콘텐츠를 생성하고 자동으로 업로드하는 시스템",
      en: "AI-powered content generation and auto-upload system.",
    },
    period: "TODO",
    services: ["development"],
    tags: [
      { ko: "AI", en: "AI" },
      { ko: "Automation", en: "Automation" },
    ],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },
  {
    slug: "beauty-portal",
    featured: true,
    title: { ko: "뷰티 사업 관리자 포털", en: "Beauty business admin portal" },
    industry: { ko: "뷰티", en: "Beauty" },
    summary: {
      ko: "뷰티 사업의 매출과 지출을 한 화면에서 보는 대시보드",
      en: "Sales and expense dashboard for beauty business.",
    },
    period: "TODO",
    services: ["design", "development"],
    tags: [
      { ko: "Dashboard", en: "Dashboard" },
      { ko: "Web app", en: "Web app" },
    ],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },
  {
    slug: "hvac-hub",
    featured: true,
    title: {
      ko: "영국 HVAC 업체 운영 허브",
      en: "Operations hub for a UK HVAC company",
    },
    industry: { ko: "영국 HVAC 설비", en: "HVAC services (UK)" },
    summary: {
      ko: "HVAC 서비스 업체의 작업·고객·문서를 묶은 노션 운영 허브",
      en: "Notion-based operations hub for HVAC service company.",
    },
    period: "TODO",
    services: ["design", "development"],
    tags: [
      { ko: "Notion", en: "Notion" },
      { ko: "Operations", en: "Operations" },
    ],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },
  {
    slug: "atlas-concept",
    featured: true,
    title: {
      ko: "프로덕트 디자인 콘셉트 (Atlas)",
      en: "Product design concept (Atlas)",
    },
    industry: { ko: "자체 콘셉트", en: "In-house concept" },
    summary: TODO,
    period: "TODO",
    services: ["design"],
    tags: [],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },

  // ───────────────────────── 기타 8건 ─────────────────────────
  {
    slug: "academy-class",
    featured: false,
    title: { ko: "학원 수업관리", en: "Academy class management" },
    industry: { ko: "학원", en: "Private academy" },
    summary: TODO,
    period: "TODO",
    services: ["development"],
    tags: [],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },
  {
    slug: "solo-center-crm",
    featured: false,
    title: { ko: "1인 센터 CRM", en: "CRM for a solo-run studio" },
    industry: { ko: "1인 센터", en: "Solo-run studio" },
    summary: TODO,
    period: "TODO",
    services: ["development"],
    tags: [],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },
  {
    slug: "detail-page-automation",
    featured: false,
    title: {
      ko: "쇼핑몰 상세페이지 자동화",
      en: "Product detail page automation",
    },
    industry: { ko: "쇼핑몰", en: "Online store" },
    summary: TODO,
    period: "TODO",
    services: ["development", "marketing"],
    tags: [],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },
  {
    slug: "ai-marketing-agent",
    featured: false,
    title: { ko: "AI 마케팅 에이전트", en: "AI marketing agent" },
    industry: { ko: "마케팅", en: "Marketing" },
    summary: TODO,
    period: "TODO",
    services: ["development", "marketing"],
    tags: [],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },
  {
    slug: "consulting-site",
    featured: false,
    title: { ko: "컨설팅 홈페이지", en: "Consulting website" },
    industry: { ko: "컨설팅", en: "Consulting" },
    summary: TODO,
    period: "TODO",
    services: ["design", "development"],
    tags: [],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },
  {
    slug: "shop-design-shorts",
    featured: false,
    title: { ko: "쇼핑몰 디자인 · 쇼츠", en: "Online store design & shorts" },
    industry: { ko: "쇼핑몰", en: "Online store" },
    summary: TODO,
    period: "TODO",
    services: ["design", "marketing"],
    tags: [],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },
  {
    slug: "shortform-video",
    featured: false,
    title: { ko: "키워드 숏폼 홍보영상", en: "Keyword-based short-form promo video" },
    industry: {
      ko: "뷰티 · 부동산 상담 · 법률",
      en: "Beauty, real estate consulting, legal",
    },
    summary: {
      ko: "업종 키워드로 30초 홍보영상을 제작하는 표준 포맷. AI 영상 생성, 한국어 나레이션, 9:16 · 16:9 두 비율로 제작. 뷰티 · 부동산 상담 · 법률 업종 작업.",
      en: "A standard format that turns an industry keyword into a 30-second promo video. AI-generated footage, Korean narration, delivered in both 9:16 and 16:9. Produced for beauty, real estate consulting, and legal clients.",
    },
    period: "TODO",
    services: ["marketing"],
    tags: [
      { ko: "Shortform", en: "Shortform" },
      { ko: "Video", en: "Video" },
      { ko: "AI", en: "AI" },
    ],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },
  {
    slug: "realtime-whiteboard",
    featured: false,
    title: { ko: "실시간 협업 화이트보드", en: "Realtime collaborative whiteboard" },
    industry: { ko: "협업 도구", en: "Collaboration tool" },
    summary: {
      ko: "여러 사람이 동시에 그리는 화이트보드의 화면을 개선하고, 브라우저 음성 통화 기능을 추가함. Express, React, Socket.io, WebRTC 사용.",
      en: "Reworked the interface of a whiteboard that several people draw on at once, and added in-browser voice calls. Built with Express, React, Socket.io, and WebRTC.",
    },
    period: "TODO",
    services: ["development"],
    tags: [
      { ko: "Web app", en: "Web app" },
      { ko: "Realtime", en: "Realtime" },
      { ko: "WebRTC", en: "WebRTC" },
    ],
    problem: TODO,
    plan: TODO,
    build: TODO,
    result: TODO,
  },
];

/**
 * 아직 내용을 안 채운 칸인지 판단함.
 * 화면에서는 이 함수가 false를 주는 항목을 아예 그리지 않아, 방문자에게 TODO가 보이지 않음.
 */
export function isFilled(value: L10n | string, locale: "ko" | "en" = "ko") {
  const text = typeof value === "string" ? value : value[locale];
  return text.trim().length > 0 && !text.trim().startsWith("TODO");
}

/**
 * 문장 중간에 메모로 남겨둔 "(TODO: ...)" 부분만 지워서 보여줌.
 * 예) "운영 중입니다. (TODO: 효과 수치)" → "운영 중입니다."
 */
export function stripTodo(text: string) {
  return text.replace(/\s*\(\s*TODO[^)]*\)/gi, "").trim();
}
