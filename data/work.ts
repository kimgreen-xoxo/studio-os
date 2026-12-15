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
  period: L10n; // 작업 기간. 진행 중 표기가 언어마다 달라서 쌍으로 둠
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
    period: { ko: "2026.09 – 2026.12", en: "2026.09 – 2026.12" },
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
      ko: "키워드만 넣으면 카드뉴스와 숏폼 영상을 만들어 SNS 3개 채널에 자동으로 올리는 콘텐츠 제품",
      en: "A product that turns a keyword into card news and short-form video, then posts it to three social channels automatically.",
    },
    period: { ko: "2026.05 – 진행 중", en: "2026.05 – Ongoing" },
    services: ["development"],
    tags: [
      { ko: "Next.js", en: "Next.js" },
      { ko: "Supabase", en: "Supabase" },
      { ko: "OpenAI API", en: "OpenAI API" },
      { ko: "Vercel", en: "Vercel" },
    ],
    problem: {
      ko: "고객사마다 인스타그램 · 스레드 · 유튜브 숏츠 콘텐츠를 매일 직접 만들어 올려야 해서 운영 시간이 많이 들었습니다. 채널마다 이미지 비율과 문구 길이, 올리는 시간이 달라 수작업 실수도 잦았습니다.",
      en: "For every client, Instagram, Threads, and YouTube Shorts content had to be produced and posted by hand each day, which consumed a lot of operating time. Each channel has its own image ratio, caption length, and posting time, so manual mistakes were frequent.",
    },
    plan: {
      ko: "공통 흐름을 고객사 등록 → 키워드 → 생성 → 승인 → 업로드 하나로 정리하고, 카드뉴스와 영상이 같은 흐름을 쓰도록 했습니다. 업체 정보와 키워드는 화면에서 입력 · 수정할 수 있게 해 운영 중에도 쉽게 바꿀 수 있습니다. 기본은 승인 후 업로드이고, 고객사별로 자동 발행과 하루 2회 발행을 선택할 수 있습니다. 영상 수정은 재생하다 멈추고 그 시각이 붙은 피드백을 남기는 방식으로 설계했습니다.",
      en: "We reduced everything to one shared flow — register client, enter keyword, generate, approve, upload — and made card news and video run through the same path. Client details and keywords are entered and edited in the interface, so they can be changed while the system is live. Upload after approval is the default; each client can additionally choose automatic publishing and twice-a-day publishing. For video revisions, the reviewer pauses playback and leaves feedback stamped with that timecode.",
    },
    build: {
      ko: "키워드만으로 카드뉴스와 숏폼 영상을 자동 생성하도록 구현했습니다(문구 · 이미지 생성, 나레이션, 영상 합성). 채널별 이미지 비율을 자동으로 맞추고 예약 업로드 시각을 자동 계산하며, 인스타그램 · 스레드 · 유튜브 숏츠 자동 업로드를 연결했습니다.",
      en: "We built automatic generation of card news and short-form video from a keyword alone — copy and image generation, narration, and video assembly. Image ratios are optimized per channel, scheduled upload times are calculated automatically, and automatic uploading to Instagram, Threads, and YouTube Shorts is connected.",
    },
    result: {
      ko: "현재 3개 채널 자동 발행을 운영 중이며, 여러 업종의 고객사에 정기적으로 콘텐츠를 발행하고 있습니다. 2차로 숏폼 제작 방식을 늘리는 제작 스튜디오를 개발하고 있습니다.",
      en: "Automatic publishing to three channels is running today, delivering regular content for clients across several industries. A second phase is in development: a production studio that expands the range of short-form formats.",
    },
  },
  {
    slug: "beauty-portal",
    featured: true,
    title: { ko: "뷰티 사업 관리자 포털", en: "Beauty business admin portal" },
    industry: { ko: "뷰티", en: "Beauty" },
    summary: {
      ko: "화장품 브랜드의 매출 · 광고 효율 · 선급금을 한 화면에서 확인하는 관리자 포털",
      en: "An admin portal that shows a cosmetics brand's revenue, ad efficiency, and advance payments on one screen.",
    },
    period: { ko: "2026.08 – 2026.10", en: "2026.08 – 2026.10" },
    services: ["design", "development"],
    tags: [
      { ko: "Next.js", en: "Next.js" },
      { ko: "TypeScript", en: "TypeScript" },
      { ko: "Supabase", en: "Supabase" },
      { ko: "Notion API", en: "Notion API" },
      { ko: "Vercel", en: "Vercel" },
    ],
    problem: {
      ko: "노션으로 제품과 발주를 관리하고 있었지만, 채널별 매출 정산과 광고 효율, 협력사 선급금 · 잔금은 노션만으로 계산하기 어려웠습니다. 매달 숫자를 따로 모아 계산해야 했습니다.",
      en: "Products and purchase orders were already managed in Notion, but channel-level revenue settlement, ad efficiency, and advances and balances owed to partners were hard to calculate there. Every month the numbers had to be gathered and worked out separately.",
    },
    plan: {
      ko: "운영 데이터는 노션에 그대로 두고 포털이 노션 API로 읽어 오는 구조로 설계해, 기존 입력 습관을 바꾸지 않게 했습니다. 대표가 매일 봐야 할 숫자는 6개 요약 카드(이번 달 총매출, 정산예정금액, 총지출, 예상 판매이익, ROAS, 미지급 잔금)로 정리했습니다. 정산예정금액 · 예상 판매이익 · ROAS의 계산식은 클라이언트와 먼저 확정했습니다. 공식 회계는 별도 회계 프로그램에서 하기로 해, 포털은 이번 달 상황을 빠르게 보는 도구로 범위를 줄였습니다.",
      en: "Operational data stays in Notion and the portal reads it through the Notion API, so the team's existing input habits did not have to change. The numbers the founder checks daily were distilled into six summary cards: revenue this month, amount pending settlement, total spend, expected profit, ROAS, and unpaid balances. The formulas behind pending settlement, expected profit, and ROAS were agreed with the client first. Official accounting stays in dedicated accounting software, so we narrowed the portal's scope to being a fast view of the current month.",
    },
    build: {
      ko: "로그인과 접근 권한 분리, 매출 관리(채널 · 기간 필터, 전월 대비 증감률, 목표 대비 달성률), 월별 매출 추이와 제품별 매출 차트, 선급금 · 잔금 관리(지급 예정 · 완료 · 기한 경과 표시)를 구현했습니다.",
      en: "We built sign-in with separated access levels, revenue management (channel and period filters, month-over-month change, progress against target), monthly revenue trend and per-product revenue charts, and advance and balance tracking that flags payments as scheduled, completed, or overdue.",
    },
    result: {
      ko: "프로젝트를 완료했습니다. 매출 관리는 포털에서, 발주와 지출은 노션에서 관리하는 구조로 정리해 운영 중입니다.",
      en: "The project is complete. Revenue is managed in the portal while purchase orders and spending stay in Notion, and the brand is running on that split today.",
    },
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
      ko: "영국 냉난방 설치 · 유지보수 업체의 판매 · 설치 · 유지보수 업무를 하나로 묶은 노션 운영 시스템",
      en: "A Notion operations system that ties together sales, installation, and maintenance for a UK heating and cooling company.",
    },
    period: { ko: "2026.07 – 진행 중", en: "2026.07 – Ongoing" },
    services: ["design", "development"],
    tags: [
      { ko: "Notion", en: "Notion" },
      { ko: "Make", en: "Make" },
    ],
    problem: {
      ko: "판매와 설치 일정, 유지보수 관리가 흩어져 있어 업무 상태를 한눈에 보기 어려웠습니다.",
      en: "Sales, installation scheduling, and maintenance were spread across separate places, so no one could see the state of the work at a glance.",
    },
    plan: {
      ko: "업무 흐름을 12개 데이터베이스로 나누고, 역할별 화면과 대시보드, 템플릿을 설계했습니다. 반복 업무는 노션 자동화와 Make 자동화로 나눠 설계했습니다. 구조 → 화면 · 계산 → 자동화 → 시범 운영의 4단계, 8주 일정으로 진행했습니다.",
      en: "We split the workflow across twelve databases and designed role-specific views, dashboards, and templates. Repetitive work was divided between Notion's own automations and Make. The engagement runs in four stages over eight weeks: structure, then views and calculations, then automation, then a pilot run.",
    },
    build: {
      ko: "12개 데이터베이스와 역할별 화면 · 대시보드 · 템플릿을 구축했습니다. 노션 자동화와 Make 자동화로 반복 업무가 자동 처리되도록 연결했습니다.",
      en: "We built the twelve databases along with the role-specific views, dashboards, and templates, and connected Notion's own automations and Make so that repetitive work is handled automatically.",
    },
    result: {
      ko: "시범 운영까지 진행했고, 전체 기능이 문제없이 작동하는 것을 확인했습니다.",
      en: "The pilot run is complete, and every part of the system was confirmed to work as intended.",
    },
  },
  {
    slug: "atlas-concept",
    featured: true,
    title: {
      ko: "프로덕트 디자인 콘셉트 (Atlas)",
      en: "Product design concept (Atlas)",
    },
    industry: { ko: "자체 콘셉트", en: "In-house concept" },
    summary: {
      ko: "SaaS 운영 대시보드와 AI 에이전트 실시간 화면을 설계한 프로덕트 디자인 콘셉트 (개인 콘셉트 작업)",
      en: "A product design concept for a SaaS operations dashboard and a live view of AI agents (self-initiated concept work).",
    },
    period: { ko: "2026.11", en: "2026.11" },
    services: ["design"],
    tags: [{ ko: "Figma", en: "Figma" }],
    problem: {
      ko: "여러 지표와 AI 에이전트 상태를 한 화면에서 파악해야 하는 운영자용 대시보드를 가정하고 설계했습니다.",
      en: "The brief we set ourselves: an operator dashboard where many metrics and the state of several AI agents have to be read on a single screen.",
    },
    plan: {
      ko: "커맨드 센터 대시보드와, AI 에이전트의 작업 상태를 평면도처럼 보여주는 Live view 화면으로 구성했습니다. 피그마 컴포넌트와 변수로 상태별 화면을 설계했습니다.",
      en: "The concept is built from a command-center dashboard and a Live view that lays out what each AI agent is working on like a floor plan. Figma components and variables were used to design each state of the screen.",
    },
    build: TODO,
    result: {
      ko: "디자인 콘셉트를 완성했습니다. 라이프스타일 디렉토리 랜딩(데스크톱 · 모바일) 콘셉트도 함께 제작했습니다.",
      en: "The design concept is complete. A lifestyle directory landing page concept (desktop and mobile) was produced alongside it.",
    },
  },

  // ───────────────────────── 기타 8건 ─────────────────────────
  {
    slug: "academy-class",
    featured: false,
    title: { ko: "학원 수업관리", en: "Academy class management" },
    industry: { ko: "학원", en: "Private academy" },
    summary: {
      ko: "학원의 수업 일정 · 학생 관리와 학부모 알림톡 발송을 하나로 묶은 노션 시스템",
      en: "A Notion system that ties class scheduling, student records, and parent notifications together for a private academy.",
    },
    period: { ko: "2026.10 – 2026.11", en: "2026.10 – 2026.11" },
    services: ["development"],
    tags: [
      { ko: "Notion", en: "Notion" },
      { ko: "카카오 알림톡 (Solapi)", en: "KakaoTalk Alimtalk (Solapi)" },
    ],
    problem: {
      ko: "학부모 안내를 하나씩 직접 보내야 했고, 수업 · 학생 정보와 안내 기록이 따로 관리되고 있었습니다.",
      en: "Messages to parents had to be sent one by one by hand, and class and student records were kept separately from the record of what had been sent.",
    },
    plan: {
      ko: "수업일정 · 학생관리 · 수업등록 · 알림톡 템플릿 · 발송 리스트로 나누고, 학생 정보에서 바로 안내를 보낼 수 있도록 연결했습니다.",
      en: "We split the system into class schedule, student records, class enrollment, message templates, and a send list, and connected them so a message can be sent straight from a student's record.",
    },
    build: {
      ko: "Solapi로 카카오 알림톡을 연동해, 상담 예약 일정 안내와 리포트 카드가 학부모에게 자동으로 발송되도록 구현했습니다.",
      en: "We integrated KakaoTalk Alimtalk through Solapi so that consultation booking reminders and report cards are sent to parents automatically.",
    },
    result: {
      ko: "현재 학원에서 실제 운영 중입니다.",
      en: "The system is in daily use at the academy today.",
    },
  },
  {
    slug: "solo-center-crm",
    featured: false,
    title: { ko: "1인 센터 CRM", en: "CRM for a solo-run studio" },
    industry: { ko: "1인 센터", en: "Solo-run studio" },
    summary: {
      ko: "1인 운영 재활 · 움직임 센터의 회원 · 평가 · 방문 · 회차권 · 운동처방을 하나의 흐름으로 묶은 노션 CRM과 전자차트",
      en: "A Notion CRM and electronic chart that puts members, assessments, visits, session passes, and exercise prescriptions into one flow for a solo-run rehab and movement studio.",
    },
    period: { ko: "2026.07 – 2026.08", en: "2026.07 – 2026.08" },
    services: ["development"],
    tags: [
      { ko: "Notion", en: "Notion" },
      { ko: "Notion Forms", en: "Notion Forms" },
      { ko: "n8n", en: "n8n" },
    ],
    problem: {
      ko: "원장 혼자 상담 · 평가 · 관리 · 기록을 모두 맡다 보니 현장에서 기록할 시간이 부족했습니다. 회원 정보와 평가 기록, 방문 횟수, 회차권 잔여 횟수가 따로 있어 한 회원의 변화를 한눈에 보기 어려웠습니다.",
      en: "A single practitioner handled consultation, assessment, management, and record-keeping, leaving little time to write anything down during a session. Member details, assessment records, visit counts, and remaining sessions all lived apart, so it was hard to see how one member was changing over time.",
    },
    plan: {
      ko: "회원관리 → 평가 → 방문기록 → 회차권 → 통계를 하나의 흐름으로 설계했습니다. 재방문 기록은 신규 평가를 반복하지 않고 변화 중심으로 2~3분 안에 끝나도록 템플릿을 나눴습니다. 평가 기록은 하나의 데이터베이스에 모아 초기값과 현재값을 바로 비교할 수 있게 했습니다. 회차 차감은 이중 차감 오류를 막기 위해 확인 후 차감하는 반자동 방식으로 설계했습니다. PC와 iPad에서 모두 쓰기 쉽도록 클릭 수를 줄인 흑백 계열 화면으로 구성했습니다.",
      en: "We designed one flow: member records, then assessment, then visit log, then session pass, then statistics. Return visits use a separate template so the practitioner records what changed in two or three minutes instead of repeating a full assessment. All assessments sit in a single database, so the first reading and the current one can be compared directly. Deducting a session is semi-automatic — it is confirmed first, which prevents double deductions. The screens are low-click and monochrome so they work equally well on a PC and an iPad.",
    },
    build: {
      ko: "회원 · 방문기록 · 평가 · 회차권 · 운동 라이브러리 · 운동처방 데이터베이스와 관계형 연결, 자동 계산을 구축했습니다. 신규 · 재방문 · 재평가 템플릿과 부위별 평가 템플릿 12종을 제작했습니다. 노션 폼으로 받은 초진 문진이 회원 정보에 자동으로 연결되게 하고, n8n으로 반복 업무를 자동화했습니다. 회원에게는 내부 기록이 보이지 않는 운동처방 전용 공유 페이지를 만들었습니다.",
      en: "We built databases for members, visit logs, assessments, session passes, an exercise library, and exercise prescriptions, with relations and automatic calculations between them. We produced templates for first visits, return visits, and re-assessments, plus twelve body-region assessment templates. Intake forms submitted through Notion Forms link themselves to the member record, and n8n automates the repetitive steps. Members get a share page that shows only their exercise prescription, never the internal records.",
    },
    result: {
      ko: "프로젝트를 완료해 납품했습니다.",
      en: "The project was completed and delivered.",
    },
  },
  {
    slug: "detail-page-automation",
    featured: false,
    title: {
      ko: "쇼핑몰 상세페이지 자동화",
      en: "Product detail page automation",
    },
    industry: { ko: "액세서리 부자재 쇼핑몰", en: "Jewelry supplies store" },
    summary: {
      ko: "액세서리 부자재 쇼핑몰의 상품 정보를 노션에 모으고, 상세페이지 생성부터 자사몰 · 네이버 · 쿠팡 등록까지 이어지게 만든 자동화 시스템",
      en: "An automation system that gathers a jewelry-supplies store's product data in Notion and carries it from detail-page generation through to listing on the brand's own store, Naver, and Coupang.",
    },
    period: { ko: "2026.11 – 운영 중", en: "2026.11 – Ongoing" },
    services: ["development", "marketing"],
    tags: [
      { ko: "Notion", en: "Notion" },
      { ko: "HTML 템플릿", en: "HTML templates" },
      { ko: "자동화 스크립트", en: "Automation scripts" },
      { ko: "쇼핑몰 FTP", en: "Store FTP" },
    ],
    problem: {
      ko: "자사몰 · 네이버 · 쿠팡 세 채널에 상품을 따로 등록해야 했습니다. 기존 상세 이미지는 글자가 이미지 안에 박혀 있고 비율도 늘어나 있어 수정과 재사용이 어려웠고, 상품 수가 많아 하나씩 새로 만들기에는 시간이 너무 많이 들었습니다.",
      en: "Products had to be listed separately on three channels — the brand's own store, Naver, and Coupang. The existing detail images had text baked into the image and stretched proportions, so they were hard to edit or reuse, and with this many products, remaking them one at a time would have taken far too long.",
    },
    plan: {
      ko: "상품 정보를 노션 상품 데이터베이스 한 곳에 모으고, 채널별 등록 결과도 같은 곳에서 확인하도록 설계했습니다. 상세페이지는 상품 유형별(일반 부자재 · 시즌 상품 · 세트 상품) HTML 템플릿으로 만들어 내용만 바꿔 끼우게 했습니다. 상품명이 없는 상품이 들어올 때를 대비해 이름을 채우는 순서 규칙을 정했습니다. 쇼핑몰 관리자 화면을 자동으로 조작하는 방식이 막히는 것을 확인하고, 파일 업로드와 등록 스크립트로 나눠 더 안정적인 방식을 택했습니다.",
      en: "All product data is gathered in one Notion products database, and the listing status for each channel is checked in the same place. Detail pages are built from HTML templates per product type — standard supplies, seasonal items, and sets — so only the content is swapped in. We set a fallback naming order for products that arrive without a name. After confirming that driving the store's admin screens automatically was blocked, we split the work into file upload and listing scripts, which proved more reliable.",
    },
    build: {
      ko: "노션 상품 데이터를 읽어 상세페이지 이미지를 만드는 템플릿과 생성 스크립트를 구현했습니다. 자사몰에는 상세 이미지와 함께 대표 사진 · 검색 설정 · 추가 이미지까지 올리고, 네이버 · 쿠팡 등록 스크립트를 따로 만들어 채널별로 등록했습니다.",
      en: "We built the templates and a generation script that read the Notion product data and produce detail-page images. For the brand's own store, the detail image is uploaded together with the main photo, search settings, and additional images; separate scripts handle listing on Naver and Coupang.",
    },
    result: {
      ko: "시즌 상품과 신상품 세트를 포함한 여러 상품의 상세페이지를 새 형식으로 교체해 운영 중입니다. 새 상품이 들어오면 템플릿 규칙대로 바로 만들 수 있는 구조가 됐습니다.",
      en: "Detail pages for a range of products, including seasonal items and new product sets, have been replaced with the new format and are live. When a new product arrives, its page can now be produced immediately by following the template rules.",
    },
  },
  {
    slug: "ai-marketing-agent",
    featured: false,
    title: { ko: "AI 마케팅 에이전트", en: "AI marketing agent" },
    industry: { ko: "마케팅", en: "Marketing" },
    summary: {
      ko: "경쟁몰과 SNS를 매주 조사해 리서치 보고서를 쓰고, 콘텐츠 소재 기획부터 제작 · 업로드까지 이어지는 마케팅 대행용 AI 에이전트",
      en: "An AI agent for marketing retainers: it researches competing stores and social media every week, writes a research report, and carries content from idea to production and upload.",
    },
    period: { ko: "2026.11 – 운영 중", en: "2026.11 – Ongoing" },
    services: ["development", "marketing"],
    tags: [
      { ko: "Claude Code", en: "Claude Code" },
      { ko: "Notion", en: "Notion" },
      { ko: "네이버 API", en: "Naver API" },
      { ko: "Instagram API", en: "Instagram API" },
      { ko: "Windows 작업 스케줄러", en: "Windows Task Scheduler" },
    ],
    problem: {
      ko: "클라이언트 마케팅을 대행하면서 경쟁몰 · 트렌드 조사와 주간 콘텐츠 기획, 제작, 업로드를 매주 손으로 반복해야 했습니다. 조사 결과도 정리된 형식이 없어 팀원과 공유하기 어려웠습니다.",
      en: "Running marketing on a client's behalf meant repeating the same work by hand every week: researching competing stores and trends, planning the week's content, producing it, and uploading it. The research had no set format either, which made it hard to share with the rest of the team.",
    },
    plan: {
      ko: "리서처 → 기획자 → 콘텐츠 제작으로 역할을 나눈 에이전트 흐름으로 설계했습니다. 매주 월요일에 조사와 일주일치 소재 기획이 자동으로 실행되고, 결과는 노션 리서치 보고서 데이터베이스에 쌓이게 했습니다. 카드뉴스는 자동 제작 후 검토하고, 릴스는 소재를 먼저 확정한 뒤 제작하는 식으로 검토 단계를 나눴습니다. 보고서는 초보자도 읽기 쉽게 풀어 쓰고, 단정하는 말투 대신 제안하는 말투로 형식을 정했습니다.",
      en: "The agents are split by role: researcher, then planner, then content production. Every Monday the research and a week of content ideas run automatically, and the output accumulates in a Notion research-report database. Review happens at different points per format — card news is produced automatically and reviewed afterwards, while Reels have their idea approved before production. Reports are written in plain language for non-specialists, and the house style suggests rather than asserts.",
    },
    build: {
      ko: "경쟁몰을 스스로 찾아 조사하는 리서치 에이전트와 주간 소재를 뽑는 기획 에이전트를 구현했습니다. 네이버 · 인스타그램 공식 API를 연결해 조사 범위를 넓히고, 카드뉴스 자동 제작과 다시 만들기 흐름을 매일 자동 실행으로 연결했습니다.",
      en: "We built a research agent that finds and studies competing stores on its own, and a planning agent that draws out the week's content ideas. The official Naver and Instagram APIs are connected to widen what can be researched, and automatic card-news production along with the regenerate flow runs on a daily schedule.",
    },
    result: {
      ko: "주간 리서치 보고서를 매주 발행해 클라이언트 팀원들과 공유하고 있습니다. 주간 콘텐츠 소재 기획과 카드뉴스 제작도 자동으로 돌아가고 있습니다.",
      en: "A weekly research report is published every week and shared with the client's team. Weekly content planning and card-news production are running automatically alongside it.",
    },
  },
  {
    slug: "consulting-site",
    featured: false,
    title: { ko: "컨설팅 홈페이지", en: "Consulting website" },
    industry: {
      ko: "부동산 청약 · 자금 상담",
      en: "Property subscription and financing consulting",
    },
    summary: {
      ko: "부동산 청약 · 자금 상담 업체의 상담 문의를 받기 위한 홈페이지",
      en: "A website built to bring in consultation enquiries for a property subscription and financing consultancy.",
    },
    period: { ko: "2026.01 – 유지보수 중", en: "2026.01 – Under maintenance" },
    services: ["design", "development"],
    tags: [{ ko: "아임웹", en: "Imweb" }],
    problem: {
      ko: "상담 업체를 소개하고 상담 문의를 받을 공식 홈페이지가 없었습니다.",
      en: "The consultancy had no official website to introduce itself or to receive consultation enquiries.",
    },
    plan: {
      ko: "방문자가 업체 소개를 읽고 바로 상담을 신청할 수 있도록, 문의로 이어지는 흐름을 중심으로 페이지를 구성했습니다. 휴대폰으로 보는 방문자가 많은 점을 고려해 모바일 화면을 우선으로 설계했습니다.",
      en: "The pages are arranged around one path: a visitor reads the introduction and applies for a consultation right away. Since most visitors arrive on a phone, the mobile layout was designed first.",
    },
    build: {
      ko: "아임웹으로 사이트를 제작하고 상담 문의 폼을 연결했습니다. 검색 노출을 위한 기본 설정과 홍보 영상도 함께 넣었습니다.",
      en: "We built the site on Imweb and connected the consultation enquiry form, along with basic search-visibility settings and a promotional video.",
    },
    result: {
      ko: "사이트를 오픈해 현재 운영 중이며, 유지보수를 맡고 있습니다.",
      en: "The site launched and is live today, and we handle its ongoing maintenance.",
    },
  },
  {
    slug: "shop-design-shorts",
    featured: false,
    title: { ko: "쇼핑몰 디자인 · 쇼츠", en: "Online store design & shorts" },
    industry: { ko: "액세서리 부자재 쇼핑몰", en: "Jewelry supplies store" },
    summary: {
      ko: "액세서리 부자재 쇼핑몰의 상세페이지 디자인과 카드뉴스, 릴스 · 쇼츠를 맡아 시즌 마케팅을 운영한 작업",
      en: "Detail-page design, card news, and Reels and Shorts for a jewelry-supplies store, run as an ongoing seasonal marketing effort.",
    },
    period: { ko: "2026.10 – 운영 중", en: "2026.10 – Ongoing" },
    services: ["design", "marketing"],
    tags: [
      { ko: "Figma", en: "Figma" },
      { ko: "ChatGPT", en: "ChatGPT" },
      { ko: "Artlist", en: "Artlist" },
      { ko: "Higgsfield", en: "Higgsfield" },
      { ko: "ElevenLabs", en: "ElevenLabs" },
      { ko: "Meta Business Suite", en: "Meta Business Suite" },
    ],
    problem: {
      ko: "상품 수는 많은데 촬영 자료가 거의 없었습니다. 기존 상세페이지는 오래돼 상품의 크기와 쓰임새가 잘 전달되지 않았고, 인스타그램 · 유튜브 콘텐츠를 꾸준히 올릴 사람과 체계도 없었습니다.",
      en: "There were many products but almost no photography to work from. The existing detail pages were dated and did not convey the size or the use of each item, and there was neither a person nor a system in place to post Instagram and YouTube content consistently.",
    },
    plan: {
      ko: "상세페이지 색을 일반 상품용과 시즌 상품용으로 나눠 브랜드 톤을 정리하고, 사이즈(치수선) · 활용 예시 · 초보자 튜토리얼 섹션을 더해 구매 전 궁금한 점을 줄였습니다. 상세페이지에 쓴 사진을 카드뉴스와 릴스에 다시 쓰는 흐름으로 설계해 제작 시간을 줄였습니다. 콘텐츠는 평소 데일리 모드와 시즌 모드로 나누고, 카드뉴스는 판매형 8장과 활용 팁형으로 형식을 고정했습니다.",
      en: "We split the detail-page palette into one for regular products and one for seasonal products to settle the brand tone, and added sections for dimensions (with measurement lines), usage examples, and a beginner tutorial, so fewer questions remain before purchase. Photography made for a detail page is reused in card news and Reels, which cuts production time. Content runs in two modes, everyday and seasonal, and card news is fixed to two formats: an eight-card sales format and a usage-tip format.",
    },
    build: {
      ko: "촬영 대신 AI로 상품 연출 사진과 착용 컷을 제작하되, 상품의 모양과 색은 실물과 같게 맞췄습니다. 사진에 줌 · 이동 · 자막 · 음악을 입힌 15초 릴스와 실제 매장을 보여주는 매장 영상을 제작하고, 인스타그램 · 유튜브 쇼츠 업로드 일정을 자동 예약으로 운영했습니다.",
      en: "In place of a photo shoot, we generated styled product shots and worn shots with AI, keeping each item's shape and color true to the real product. From those stills we produced 15-second Reels with zoom, movement, captions, and music, plus store footage showing the actual shop, and we run the Instagram and YouTube Shorts upload schedule on automatic scheduling.",
    },
    result: {
      ko: "크리스마스 시즌 상품과 신상품 세트를 새 상세페이지로 교체했고, 릴스를 주 3회 정기 발행하고 있습니다.",
      en: "Christmas seasonal products and new product sets have moved to the new detail pages, and Reels are published three times a week on a regular schedule.",
    },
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
    period: { ko: "2026.10 – 운영 중", en: "2026.10 – Ongoing" },
    services: ["marketing"],
    tags: [
      { ko: "Shortform", en: "Shortform" },
      { ko: "Video", en: "Video" },
      { ko: "AI", en: "AI" },
      { ko: "Higgsfield", en: "Higgsfield" },
      { ko: "Kling", en: "Kling" },
      { ko: "Inworld TTS", en: "Inworld TTS" },
      { ko: "Vrew", en: "Vrew" },
    ],
    problem: {
      ko: "업종 키워드에 맞는 홍보 영상을 꾸준히 올려야 했지만, 매번 기획부터 촬영 · 편집까지 새로 하기에는 시간과 비용이 많이 들었습니다.",
      en: "Promo videos matching each industry keyword had to go out steadily, but starting over each time — planning, shooting, editing — cost too much time and money.",
    },
    plan: {
      ko: "30초 6장면 표준 구성(후킹 → 문제 공감 → 상품 · 지역 소개 → 대상 고객 → 해결 · 상담 → 업체 정보)을 정해, 키워드만 바꾸면 같은 품질로 계속 만들 수 있게 했습니다. 키워드를 받으면 먼저 장면별 화면 · 자막 · 나레이션 표(스토리보드)를 확정한 뒤 제작에 들어갑니다. 자막은 이미지 안에 생성하지 않고 합성 단계에서 넣어 글자가 깨지지 않게 했습니다. 한국인 억양이 자연스러운 목소리를 비교해 골랐고, 금융 관련 영상에는 단정하는 표현을 쓰지 않는 규칙을 뒀습니다. 마지막 장면에는 연출 이미지라는 안내 문구를 넣습니다.",
      en: "We fixed a standard 30-second, six-scene structure — hook, then the problem the viewer recognizes, then the product or area, then who it is for, then the solution and how to get a consultation, then the company's details — so changing only the keyword still produces the same quality. Once a keyword arrives, the storyboard table of visuals, captions, and narration per scene is settled before production starts. Captions are never generated inside the image; they are added at the compositing stage so the characters never break. We compared voices and chose one with a natural Korean accent, and for finance-related videos there is a rule against definitive claims. The final scene carries a notice that the imagery is a dramatization.",
    },
    build: {
      ko: "AI로 장면별 이미지와 영상 클립을 만들고, 한국어 나레이션과 자막 · 업체 정보 카드를 합쳐 30초 완성본으로 제작합니다. 유튜브 쇼츠(9:16)와 일반 영상(16:9) 두 비율로 만들고, 업로드용 제목 · 설명 · 태그까지 함께 정리합니다.",
      en: "We generate the per-scene images and video clips with AI, then combine Korean narration, captions, and a company-details card into a finished 30-second cut. Each video is delivered in two ratios — 9:16 for YouTube Shorts and 16:9 for standard video — along with the title, description, and tags ready for upload.",
    },
    result: {
      ko: "화장품, 부동산 청약 상담, 법률 상담 업종의 홍보 영상을 같은 포맷으로 제작했습니다.",
      en: "Promo videos for cosmetics, property subscription consulting, and legal consulting have all been produced from the same format.",
    },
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
    period: TODO,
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
