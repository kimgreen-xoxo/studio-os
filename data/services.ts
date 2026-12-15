// 서비스 상세 페이지(/services/[slug])에 들어가는 내용.
// 제목과 한 줄 설명, 알약 태그는 messages의 hero.cards.*를 그대로 쓰고,
// 여기에는 상세 페이지에만 있는 내용만 둠.
//
// 물음표(?)가 붙은 필드는 "아직 안 채워도 되는 값"이라는 뜻.
// 비어 있으면 화면에서 그 줄이나 섹션 자체를 그리지 않음.

import type { L10n, Service } from "./work";

/** 이런 일을 합니다 — 항목 하나 */
export type ServiceItem = {
  title: L10n;
  desc?: L10n; // 두 줄 정도의 설명
  example?: L10n; // 실제 사례 한 줄
  tools?: L10n[]; // 알약 태그로 들어가는 도구
};

/** 이렇게 진행합니다 — 단계 하나 */
export type ServiceStep = {
  title: L10n;
  desc?: L10n; // 이 단계에서 무엇을 하는지 한 줄
};

/** 자주 묻는 질문 */
export type ServiceFaq = {
  q: L10n;
  a: L10n;
};

export type ServiceDetail = {
  slug: Service; // design | development | marketing
  does: ServiceItem[]; // 이런 일을 합니다
  fits?: L10n[]; // 이런 분께 맞아요
  steps: ServiceStep[]; // 이렇게 진행합니다
  deliverables: L10n[]; // 받으시는 것
  faq?: ServiceFaq[]; // 자주 묻는 질문
};

export const services: ServiceDetail[] = [
  // ───────────────────────── Design ─────────────────────────
  // 설명 · 사례 · 도구 · 이런 분께 맞아요 · 자주 묻는 질문은 내용을 받는 대로 채움
  {
    slug: "design",
    does: [
      {
        title: {
          ko: "웹 · 앱 · 대시보드 화면 설계 (UI/UX)",
          en: "UI/UX design for web, mobile, and dashboards",
        },
      },
      {
        title: {
          ko: "쇼핑몰 상세페이지 · SNS 디자인",
          en: "Product detail pages and social media design",
        },
      },
      {
        title: {
          ko: "브랜드 색 · 글꼴 규칙 정리",
          en: "Brand color and typography rules",
        },
      },
    ],
    steps: [
      { title: { ko: "요구 정리", en: "Requirements" } },
      { title: { ko: "레퍼런스 · 방향", en: "References and direction" } },
      { title: { ko: "시안", en: "First drafts" } },
      { title: { ko: "수정", en: "Revisions" } },
      { title: { ko: "최종 전달", en: "Final handover" } },
    ],
    deliverables: [
      { ko: "피그마 디자인 파일", en: "Figma design files" },
      { ko: "상세페이지 이미지", en: "Detail page images" },
      { ko: "디자인 규칙 문서", en: "A written set of design rules" },
    ],
  },

  // ───────────────────────── Development ─────────────────────────
  {
    slug: "development",
    does: [
      {
        title: { ko: "웹 서비스 · 관리자 포털", en: "Web services and admin portals" },
        desc: {
          ko: "엑셀이나 노션으로는 계산하기 어려운 매출 · 정산 · 현황을 한 화면에서 보는 전용 시스템을 만듭니다. 로그인과 권한도 나눠 필요한 사람만 볼 수 있게 합니다.",
          en: "We build a dedicated system that shows revenue, settlement, and current status on one screen — the numbers that are hard to work out in a spreadsheet or in Notion. Sign-in and access levels are separated so only the right people can see each part.",
        },
        example: {
          ko: "화장품 브랜드 매출 · 광고 효율 관리자 포털",
          en: "An admin portal for a cosmetics brand's revenue and ad efficiency",
        },
        tools: [
          { ko: "Next.js", en: "Next.js" },
          { ko: "Supabase", en: "Supabase" },
        ],
      },
      {
        title: { ko: "노션 업무 시스템", en: "Notion business systems" },
        desc: {
          ko: "회원 · 예약 · 수업 · 매출처럼 흩어진 정보를 노션 하나로 묶고, 반복 계산은 자동으로 되게 만듭니다. 이미 쓰고 있는 방식에 맞춰 설계해서 새로 배울 것이 적습니다.",
          en: "Scattered information — members, bookings, sessions, revenue — is brought into one Notion workspace, and the repetitive calculations run on their own. We design around the way your team already works, so there is little new to learn.",
        },
        example: {
          ko: "헬스장 PT 운영 시스템, 1인 센터 CRM",
          en: "A gym PT operations system, and a CRM for a solo-run studio",
        },
        tools: [
          { ko: "Notion", en: "Notion" },
          { ko: "Notion Workers", en: "Notion Workers" },
        ],
      },
      {
        title: { ko: "반복 업무 자동화", en: "Automation for repetitive work" },
        desc: {
          ko: "매번 손으로 하던 안내 발송, 콘텐츠 업로드, 데이터 옮기기를 자동으로 처리합니다. 잘못 보내면 안 되는 작업은 확인 후 실행되게 만듭니다.",
          en: "Sending notifications, uploading content, moving data — the work done by hand every time — runs automatically. Anything that must not go out by mistake is set to run only after a person confirms it.",
        },
        example: {
          ko: "학원 알림톡 자동 발송, SNS 3채널 자동 업로드",
          en: "Automatic KakaoTalk notifications for an academy, and automatic uploading to three social channels",
        },
        tools: [
          { ko: "카카오 알림톡", en: "KakaoTalk Alimtalk" },
          { ko: "n8n", en: "n8n" },
          { ko: "Make", en: "Make" },
          { ko: "API", en: "API" },
        ],
      },
    ],
    fits: [
      {
        ko: "엑셀 · 노션 · 카톡에 정보가 흩어져 매번 찾고 계산하는 분",
        en: "You keep hunting through spreadsheets, Notion, and chat threads, and recalculating the same numbers.",
      },
      {
        ko: "같은 안내나 업로드를 매일 손으로 반복하고 있는 분",
        en: "You send the same messages or upload the same content by hand every day.",
      },
      {
        ko: "기존 프로그램으로는 우리 업무 방식이 안 맞는 분",
        en: "Off-the-shelf software does not fit the way your business actually works.",
      },
    ],
    steps: [
      {
        title: { ko: "업무 흐름 인터뷰", en: "Workflow interview" },
        desc: {
          ko: "지금 어떻게 일하고 있는지, 어디서 시간이 새는지부터 듣습니다",
          en: "We start by hearing how you work today and where the time leaks away",
        },
      },
      {
        title: { ko: "구조 설계", en: "Structure design" },
        desc: {
          ko: "꼭 필요한 데이터와 화면만 남겨 구조를 단순하게 잡습니다",
          en: "We keep only the data and screens you actually need, so the structure stays simple",
        },
      },
      {
        title: { ko: "개발", en: "Build" },
        desc: {
          ko: "설계대로 만들고 중간 결과를 보여드리며 맞춰 갑니다",
          en: "We build to the design and show you work in progress as we go",
        },
      },
      {
        title: { ko: "시범 운영", en: "Pilot run" },
        desc: {
          ko: "실제 데이터로 써 보면서 불편한 점을 고칩니다",
          en: "You use it with real data, and we fix whatever gets in the way",
        },
      },
      {
        title: { ko: "오픈 · 사용법 안내", en: "Launch and training" },
        desc: {
          ko: "매뉴얼과 함께 넘겨드리고, 쓰는 동안 생기는 수정도 돕습니다",
          en: "We hand it over with a manual and help with changes once it is in use",
        },
      },
    ],
    deliverables: [
      { ko: "바로 쓸 수 있는 시스템", en: "A system ready to use" },
      { ko: "사용 매뉴얼", en: "A user manual" },
      { ko: "운영 중 수정 지원", en: "Support for changes while it runs" },
    ],
    faq: [
      {
        q: { ko: "기간은 얼마나 걸리나요?", en: "How long does it take?" },
        a: {
          ko: "범위에 따라 다릅니다. 상담 후 단계별 일정을 먼저 정리해 드립니다.",
          en: "It depends on the scope. After an initial conversation we lay out a stage-by-stage schedule first.",
        },
      },
      {
        q: {
          ko: "지금 쓰는 노션이나 프로그램을 그대로 쓸 수 있나요?",
          en: "Can we keep the Notion setup or software we already use?",
        },
        a: {
          ko: "네. 기존 방식을 최대한 살려서 필요한 부분만 바꾸거나 연결합니다.",
          en: "Yes. We keep as much of your current setup as we can and only change or connect the parts that need it.",
        },
      },
      {
        q: { ko: "만든 뒤에 수정이 필요하면요?", en: "What if we need changes after launch?" },
        a: {
          ko: "운영하면서 생기는 수정을 돕고, 장기 운영도 맡을 수 있습니다.",
          en: "We help with the changes that come up in day-to-day use, and we can take on long-term operation as well.",
        },
      },
      {
        q: { ko: "따로 드는 이용료가 있나요?", en: "Are there separate running costs?" },
        a: {
          ko: "노션 유료 요금제, 알림톡 발송비처럼 외부 서비스 요금이 생길 수 있습니다. 시작 전에 미리 안내합니다.",
          en: "There can be third-party costs, such as a paid Notion plan or per-message notification fees. We tell you about them before we start.",
        },
      },
    ],
  },

  // ───────────────────────── Marketing ─────────────────────────
  // 설명 · 사례 · 도구 · 이런 분께 맞아요 · 자주 묻는 질문은 내용을 받는 대로 채움
  {
    slug: "marketing",
    does: [
      {
        title: {
          ko: "카드뉴스 · 릴스 · 쇼츠 정기 운영",
          en: "Card news, Reels, and Shorts on a regular schedule",
        },
      },
      {
        title: { ko: "숏폼 홍보영상 제작", en: "Short-form promo video production" },
      },
      {
        title: {
          ko: "쇼핑몰 상품 등록 · 상세페이지 관리",
          en: "Product listing and detail page upkeep for online stores",
        },
      },
      {
        title: { ko: "경쟁사 · 트렌드 리서치", en: "Competitor and trend research" },
      },
    ],
    steps: [
      { title: { ko: "리서치", en: "Research" } },
      { title: { ko: "콘텐츠 계획", en: "Content plan" } },
      { title: { ko: "제작", en: "Production" } },
      { title: { ko: "예약 발행", en: "Scheduled publishing" } },
      { title: { ko: "성과 보고", en: "Performance report" } },
    ],
    deliverables: [
      { ko: "정기 발행 콘텐츠", en: "Content published on a schedule" },
      { ko: "주간 리서치 보고서", en: "A weekly research report" },
      { ko: "시즌 성과 보고", en: "A seasonal performance report" },
    ],
  },
];
