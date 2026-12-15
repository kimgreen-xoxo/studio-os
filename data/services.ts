// 서비스 상세 페이지(/services/[slug])에 들어가는 내용.
// 제목과 한 줄 설명, 알약 태그는 messages의 hero.cards.*를 그대로 쓰고,
// 여기에는 상세 페이지에만 있는 내용만 둠.
//
// 물음표(?)가 붙은 필드는 "아직 안 채워도 되는 값"이라는 뜻.
// 비어 있으면 화면에서 그 줄이나 섹션 자체를 그리지 않음.

import type { L10n, Service } from "./work";

/** 카드 왼쪽에 들어가는 선 오브제 이름 */
export type ObjectKey = "layers" | "blocks" | "circles" | "cube";

/** 이런 일을 합니다 — 항목 하나 */
export type ServiceItem = {
  title: L10n;
  object?: ObjectKey; // 카드 왼쪽 그림
  workSlug?: string; // ↗ 를 누르면 갈 작업 상세 (data/work.ts의 slug)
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
  {
    slug: "design",
    does: [
      {
        title: { ko: "화면 설계 (UI/UX)", en: "Interface design (UI/UX)" },
        object: "layers",
        workSlug: "atlas-concept",
        desc: {
          ko: "웹 · 앱 · 대시보드에서 사용자가 무엇을 먼저 보고 어디를 눌러야 하는지부터 정리하고, 실제로 개발할 수 있는 화면까지 설계합니다. 상태별 화면(빈 화면, 오류, 로딩)도 함께 챙깁니다.",
          en: "We start by settling what a user sees first and where they tap, then design screens that can actually be built. The in-between states — empty, error, loading — are designed too.",
        },
        example: {
          ko: "SaaS 운영 대시보드 콘셉트, 관리자 포털 화면",
          en: "A SaaS operations dashboard concept, and admin portal screens",
        },
        tools: [{ ko: "Figma", en: "Figma" }],
      },
      {
        title: {
          ko: "상세페이지 · SNS 디자인",
          en: "Detail pages and social media design",
        },
        object: "blocks",
        workSlug: "shop-design-shorts",
        desc: {
          ko: "사이즈, 활용 예시, 사용법처럼 구매 전에 궁금한 내용을 먼저 보여주는 상세페이지를 만듭니다. 같은 사진을 카드뉴스와 SNS에 다시 쓸 수 있게 구성해 제작 시간을 줄입니다.",
          en: "We build detail pages that answer what buyers want to know first — dimensions, example uses, how to use it. The same photography is laid out so it can be reused for card news and social posts, which cuts production time.",
        },
        example: {
          ko: "액세서리 쇼핑몰 상세페이지 · 카드뉴스",
          en: "Detail pages and card news for a jewelry supplies store",
        },
        tools: [
          { ko: "Figma", en: "Figma" },
          { ko: "AI 이미지 생성", en: "AI image generation" },
        ],
      },
      {
        title: { ko: "브랜드 규칙 정리", en: "Brand rules" },
        object: "cube",
        workSlug: "shop-design-shorts",
        desc: {
          ko: "색, 글꼴, 사진 분위기, 간격 규칙을 문서로 정리해 누가 만들어도 같은 브랜드로 보이게 합니다. 일반 상품과 시즌 상품처럼 상황별 규칙도 나눠 둡니다.",
          en: "Color, typography, the mood of the photography, and spacing are written down as rules, so the brand looks the same no matter who makes the next piece. Where it matters, the rules are split by situation — regular products versus seasonal ones, for example.",
        },
        example: {
          ko: "쇼핑몰 일반 · 시즌 상품 색 체계",
          en: "A color system for a store's regular and seasonal products",
        },
        tools: [
          { ko: "Figma", en: "Figma" },
          { ko: "디자인 가이드 문서", en: "Design guide document" },
        ],
      },
    ],
    fits: [
      {
        ko: "상세페이지가 오래돼 상품 장점이 잘 안 보이는 분",
        en: "Your detail pages are dated and no longer show what makes the product good.",
      },
      {
        ko: "개발 전에 화면부터 정리하고 싶은 분",
        en: "You want the screens settled before development starts.",
      },
      {
        ko: "만들 때마다 디자인이 달라져 브랜드가 흐려진 분",
        en: "Every new piece looks different, and the brand has blurred as a result.",
      },
    ],
    steps: [
      {
        title: { ko: "요구 정리", en: "Requirements" },
        desc: {
          ko: "누구에게 무엇을 보여줘야 하는지, 꼭 들어가야 할 내용을 정리합니다",
          en: "We settle who this is for, what they need to see, and what has to be included",
        },
      },
      {
        title: { ko: "레퍼런스 · 방향", en: "References and direction" },
        desc: {
          ko: "참고 사례를 함께 보며 분위기와 방향을 먼저 맞춥니다",
          en: "We look at references together and agree on the mood and direction first",
        },
      },
      {
        title: { ko: "시안", en: "First drafts" },
        desc: {
          ko: "정한 방향으로 실제 내용이 들어간 시안을 만듭니다",
          en: "We produce drafts in that direction, filled with your real content",
        },
      },
      {
        title: { ko: "수정", en: "Revisions" },
        desc: {
          ko: "피드백을 반영해 다듬고, 다음 작업에도 쓸 규칙으로 정리합니다",
          en: "We work through your feedback and turn what we settled into rules for next time",
        },
      },
      {
        title: { ko: "최종 전달", en: "Final handover" },
        desc: {
          ko: "바로 쓸 수 있는 파일과 직접 고칠 수 있는 원본을 함께 드립니다",
          en: "You get files ready to use, plus the editable originals",
        },
      },
    ],
    deliverables: [
      { ko: "피그마 디자인 파일", en: "Figma design files" },
      { ko: "상세페이지 이미지", en: "Detail page images" },
      { ko: "디자인 규칙 문서", en: "A written set of design rules" },
    ],
    faq: [
      {
        q: { ko: "수정은 몇 번까지 되나요?", en: "How many rounds of revisions are included?" },
        a: {
          ko: "시안 전에 방향을 먼저 맞춰서 수정 횟수를 줄입니다. 수정 범위는 시작 전에 함께 정합니다.",
          en: "Agreeing on direction before the first draft keeps the number of rounds down. We set the scope of revisions together before we start.",
        },
      },
      {
        q: { ko: "원본 파일도 받을 수 있나요?", en: "Do we get the source files?" },
        a: {
          ko: "네. 피그마 원본을 드려서 글자나 사진을 직접 바꿀 수 있습니다.",
          en: "Yes. You get the Figma originals, so you can change the text or photos yourself.",
        },
      },
      {
        q: { ko: "상품 사진이 없어도 되나요?", en: "What if we have no product photography?" },
        a: {
          ko: "촬영이 어려운 경우 AI로 연출 사진을 만들 수 있습니다. 상품 모양과 색은 실물과 같게 맞추고, 사용 여부는 미리 알려드립니다.",
          en: "If a shoot is not practical, we can generate styled shots with AI. The product's shape and color are kept true to the real item, and we tell you in advance when AI imagery is used.",
        },
      },
      {
        q: { ko: "디자인만 따로 맡길 수 있나요?", en: "Can we hire you for design only?" },
        a: {
          ko: "네. 개발 · 마케팅 없이 디자인만 맡기셔도 됩니다.",
          en: "Yes. Design on its own is fine — development and marketing are not required.",
        },
      },
    ],
  },

  // ───────────────────────── Development ─────────────────────────
  {
    slug: "development",
    does: [
      {
        title: { ko: "웹 서비스 · 관리자 포털", en: "Web services and admin portals" },
        object: "layers",
        workSlug: "beauty-portal",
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
        object: "blocks",
        workSlug: "gym-pt",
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
        object: "circles",
        workSlug: "academy-class",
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
  {
    slug: "marketing",
    does: [
      {
        title: { ko: "SNS 콘텐츠 정기 운영", en: "Running social content on a schedule" },
        object: "circles",
        workSlug: "shop-design-shorts",
        desc: {
          ko: "카드뉴스 · 릴스 · 쇼츠를 정해진 리듬으로 만들어 올립니다. 평소 콘텐츠와 시즌 콘텐츠를 나눠 계획하고, 예약 발행으로 빠짐없이 운영합니다.",
          en: "Card news, Reels, and Shorts are produced and posted to a set rhythm. Everyday content and seasonal content are planned separately, and scheduled publishing keeps the calendar from going quiet.",
        },
        example: {
          ko: "액세서리 쇼핑몰 인스타그램 · 유튜브 쇼츠 주 3회 릴스 운영",
          en: "Three Reels a week on Instagram and YouTube Shorts for a jewelry supplies store",
        },
        tools: [
          { ko: "Instagram", en: "Instagram" },
          { ko: "YouTube", en: "YouTube" },
          { ko: "Meta Business Suite", en: "Meta Business Suite" },
        ],
      },
      {
        title: { ko: "숏폼 홍보영상 제작", en: "Short-form promo video production" },
        object: "layers",
        workSlug: "shortform-video",
        desc: {
          ko: "업종 키워드에 맞춰 30초 홍보영상을 같은 품질로 계속 만들 수 있는 포맷을 잡고 제작합니다. 자막과 나레이션, 마지막 업체 안내까지 완성본으로 드립니다.",
          en: "We set a format that turns an industry keyword into a 30-second promo video at consistent quality, and produce from it. You receive the finished cut — captions, narration, and the closing company details included.",
        },
        example: {
          ko: "부동산 청약 상담 · 법률 상담 업종 쇼츠",
          en: "Shorts for property subscription consulting and legal consulting",
        },
        tools: [
          { ko: "AI 영상 생성", en: "AI video generation" },
          { ko: "한국어 나레이션", en: "Korean narration" },
          { ko: "Vrew", en: "Vrew" },
        ],
      },
      {
        title: { ko: "쇼핑몰 운영", en: "Online store operations" },
        object: "blocks",
        workSlug: "detail-page-automation",
        desc: {
          ko: "자사몰 · 네이버 · 쿠팡에 상품을 등록하고 상세페이지를 새 형식으로 바꿉니다. 진열 순서와 검색 설정까지 함께 정리합니다.",
          en: "We list products on your own store, Naver, and Coupang, and move the detail pages to the new format. Display order and search settings are sorted out along with them.",
        },
        example: {
          ko: "액세서리 쇼핑몰 3채널 상품 등록 · 상세페이지 교체",
          en: "Listing across three channels and replacing detail pages for a jewelry supplies store",
        },
        tools: [
          { ko: "자사몰", en: "Own store" },
          { ko: "네이버 스마트스토어", en: "Naver Smart Store" },
          { ko: "쿠팡", en: "Coupang" },
        ],
      },
      {
        title: { ko: "경쟁사 · 트렌드 리서치", en: "Competitor and trend research" },
        object: "cube",
        workSlug: "ai-marketing-agent",
        desc: {
          ko: "경쟁몰과 SNS를 매주 조사해 다음 콘텐츠와 상품 기획에 쓸 수 있는 보고서로 정리합니다. 읽기 쉽게 풀어 써서 팀 전체가 바로 볼 수 있습니다.",
          en: "Competing stores and social media are reviewed every week and written up as a report you can plan the next content and products from. It is written in plain language, so the whole team can read it as is.",
        },
        example: {
          ko: "주간 리서치 보고서 정기 발행",
          en: "A weekly research report published on a regular schedule",
        },
        tools: [
          { ko: "AI 리서치 에이전트", en: "AI research agent" },
          { ko: "Notion", en: "Notion" },
        ],
      },
    ],
    fits: [
      {
        ko: "SNS를 해야 하는데 꾸준히 올릴 사람이 없는 분",
        en: "You know you need to post, but there is no one to keep it going.",
      },
      {
        ko: "촬영할 시간이나 자료가 부족한 분",
        en: "You do not have the time or the material for a photo shoot.",
      },
      {
        ko: "여러 판매 채널을 따로 관리하느라 바쁜 분",
        en: "Managing several sales channels separately is eating your week.",
      },
    ],
    steps: [
      {
        title: { ko: "리서치", en: "Research" },
        desc: {
          ko: "경쟁사와 고객 반응을 조사해 지금 필요한 것을 찾습니다",
          en: "We look at competitors and customer response to find what is needed now",
        },
      },
      {
        title: { ko: "콘텐츠 계획", en: "Content plan" },
        desc: {
          ko: "평소 · 시즌 일정에 맞춰 주간 · 월간 계획을 세웁니다",
          en: "We build a weekly and monthly plan around your everyday and seasonal calendar",
        },
      },
      {
        title: { ko: "제작", en: "Production" },
        desc: {
          ko: "상품 사진을 상세페이지 · 카드뉴스 · 릴스에 나눠 쓰며 효율적으로 만듭니다",
          en: "The same product photography is split across detail pages, card news, and Reels",
        },
      },
      {
        title: { ko: "예약 발행", en: "Scheduled publishing" },
        desc: {
          ko: "정해진 시간에 자동 · 예약으로 올려 빈 날이 없게 합니다",
          en: "Posts go out automatically at set times, so no day is left empty",
        },
      },
      {
        title: { ko: "성과 보고", en: "Performance report" },
        desc: {
          ko: "시즌 중간과 마지막에 결과를 정리해 다음 계획에 반영합니다",
          en: "We report results mid-season and at the end, and fold them into the next plan",
        },
      },
    ],
    deliverables: [
      { ko: "정기 발행 콘텐츠", en: "Content published on a schedule" },
      { ko: "주간 리서치 보고서", en: "A weekly research report" },
      { ko: "시즌 성과 보고", en: "A seasonal performance report" },
    ],
    faq: [
      {
        q: {
          ko: "촬영 없이도 콘텐츠를 만들 수 있나요?",
          en: "Can you make content without a photo shoot?",
        },
        a: {
          ko: "네. 기존 상품 사진이나 AI 연출 사진으로 만들 수 있고, 상품 모양과 색은 실물과 같게 맞춥니다.",
          en: "Yes. We can work from your existing product photos or generate styled shots with AI, keeping each product's shape and color true to the real item.",
        },
      },
      {
        q: {
          ko: "올리기 전에 매번 확인해야 하나요?",
          en: "Do we have to approve every post before it goes out?",
        },
        a: {
          ko: "원하시는 방식으로 정합니다. 먼저 올리고 의견을 다음 콘텐츠에 반영하는 방식도, 확인 후 올리는 방식도 가능합니다.",
          en: "It is your call. We can publish first and fold your feedback into the next piece, or wait for your approval before each post.",
        },
      },
      {
        q: { ko: "성과는 어떻게 알 수 있나요?", en: "How do we see the results?" },
        a: {
          ko: "시즌마다 중간과 마지막에 결과를 정리해 보고드립니다.",
          en: "We report the results mid-season and again at the end of each season.",
        },
      },
      {
        q: { ko: "영상 한 편만 맡길 수도 있나요?", en: "Can we commission just one video?" },
        a: {
          ko: "네. 정기 운영 없이 홍보영상만 따로 맡기셔도 됩니다.",
          en: "Yes. A promo video on its own is fine — an ongoing retainer is not required.",
        },
      },
    ],
  },
];
