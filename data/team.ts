// 팀원 프로필 데이터.
// 이 배열이 비어 있으면 홈 (03) Team 섹션과 /team 카드 영역을 렌더링하지 않음.
// 팀원이 늘면 객체를 추가하기만 하면 두 화면에 함께 반영됨. 가상의 팀원은 넣지 않음.

import type { L10n } from "./work";

export type Member = {
  id: string; // 중복되지 않는 식별자
  name: L10n; // 이름 (한글 / 영문 표기)
  nameSub?: L10n; // 이름 옆에 작게 붙는 다른 표기 (영문 아이디, 한글 이름 등)
  role: L10n; // 카드 위쪽 역할 라벨. 예: PRODUCT MANAGER
  tags: L10n[]; // 알약 태그. 홈 팀 카드에도 같은 값을 씀
  intro: L10n; // 한 줄 소개
  career: L10n; // 경력 연수
  position: L10n; // 포지션
  focus: L10n; // 핵심 분야
  quote: L10n; // 한 줄 페르소나
  history: L10n[]; // 주요 이력
  skills: string[]; // 보유 스킬. 도구·기술 이름이라 번역하지 않음
  photo?: string; // public 폴더 기준 사진 경로. 없으면 SVG 선 아바타로 대체함
  links?: {
    // 가진 것만 적으면 됨. 없는 키는 아예 쓰지 않음
    linkedin?: string;
    portfolio?: string;
    github?: string;
  };
};

export const team: Member[] = [
  {
    id: "green",
    name: { ko: "김그린", en: "Green Kim" },
    nameSub: { ko: "GREEN KIM", en: "GREEN KIM" },
    role: { ko: "PRODUCT MANAGER", en: "PRODUCT MANAGER" },
    tags: [{ ko: "PM", en: "PM" }],
    intro: {
      ko: "흩어진 업무를 하나의 흐름으로 정리해 실제로 돌아가는 서비스로 만드는 PM",
      en: "A PM who pulls scattered work into one flow and turns it into a service that actually runs",
    },
    career: { ko: "5년", en: "5 years" },
    position: { ko: "PM · 서비스 기획", en: "PM and service planning" },
    focus: {
      ko: "서비스 기획, 업무 자동화, CRM · 대시보드 설계",
      en: "Service planning, workflow automation, CRM and dashboard design",
    },
    quote: {
      ko: "복잡한 업무도 꼭 필요한 흐름만 남겨 단순하게 만들어요.",
      en: "Even complicated work gets simple once only the necessary flow is left.",
    },
    history: [
      { ko: "STUDIO_OS 운영 (2023~)", en: "Running STUDIO_OS (2023–)" },
      {
        ko: "디자인 스튜디오 운영 (2021~2022)",
        en: "Ran a design studio (2021–2022)",
      },
      {
        ko: "크몽 자동화 의뢰 126건 완료, 만족도 100%",
        en: "126 automation projects delivered with 100% satisfaction",
      },
      {
        ko: "헬스 · 뷰티 · 교육 · 쇼핑몰 · 해외 업체 등 다양한 업종 시스템 구축",
        en: "Built systems across fitness, beauty, education, online retail, and overseas clients",
      },
    ],
    skills: [
      "Notion",
      "Next.js",
      "Supabase",
      "Figma",
      "n8n",
      "Automation",
      "Service Planning",
      "AI Agent",
    ],
    photo: "/team/green.png",
  },
  {
    id: "riley",
    name: { ko: "Riley", en: "Riley" },
    nameSub: { ko: "SEOYUN HAN", en: "SEOYUN HAN" },
    role: { ko: "PRODUCT DESIGNER", en: "PRODUCT DESIGNER" },
    tags: [{ ko: "Designer", en: "Designer" }],
    intro: {
      ko: "디자인으로 아이디어를 실제로 쓰이게 만드는 디자이너",
      en: "A designer who turns ideas into something people actually use",
    },
    career: { ko: "7년", en: "7 years" },
    position: { ko: "프로덕트 디자이너", en: "Product designer" },
    focus: {
      ko: "UX/UI, 브랜드, 프로덕트 디자인",
      en: "UX/UI, brand, and product design",
    },
    quote: {
      ko: "복잡한 아이디어도 사용자에게 쉽고 명확한 경험으로 설계해요.",
      en: "However complex the idea, the experience should be clear and easy.",
    },
    history: [
      {
        ko: "IT 서비스 스타트업 프로덕트 디자이너 (4년)",
        en: "Product designer at an IT service startup (4 years)",
      },
      {
        ko: "브랜드 · 커머스 디자인 에이전시 시니어 디자이너 (3년)",
        en: "Senior designer at a brand and commerce design agency (3 years)",
      },
      {
        ko: "헬스케어, 뷰티, 교육, B2B SaaS 등 다양한 도메인 경험",
        en: "Experience across healthcare, beauty, education, and B2B SaaS",
      },
      {
        ko: "서비스 론칭 및 리브랜딩 프로젝트 다수 리드",
        en: "Led a number of service launches and rebranding projects",
      },
    ],
    skills: [
      "Figma",
      "Photoshop",
      "Illustrator",
      "Notion",
      "UI/UX Design",
      "Branding",
      "Design System",
      "User Research",
    ],
    photo: "/team/riley.png",
  },
  {
    id: "kai",
    name: { ko: "Kai", en: "Kai" },
    nameSub: { ko: "DOHYUN LEE", en: "DOHYUN LEE" },
    role: { ko: "PRODUCT DEVELOPER", en: "PRODUCT DEVELOPER" },
    tags: [{ ko: "Developer", en: "Developer" }],
    intro: {
      ko: "아이디어를 안정적이고 확장 가능한 서비스로 구현하는 개발자",
      en: "A developer who builds ideas into services that stay stable as they grow",
    },
    career: { ko: "8년", en: "8 years" },
    position: { ko: "풀스택 개발자", en: "Full-stack developer" },
    focus: {
      ko: "웹 개발, 자동화, 서비스 구축",
      en: "Web development, automation, and building services",
    },
    quote: {
      ko: "기획과 디자인을 이해하고 빠르고 견고하게 구현해요.",
      en: "I build fast and solid, with the plan and the design understood first.",
    },
    history: [
      {
        ko: "B2B SaaS 스타트업 시니어 개발자 (5년)",
        en: "Senior developer at a B2B SaaS startup (5 years)",
      },
      {
        ko: "웹 서비스 및 내부 자동화 솔루션 개발 (3년)",
        en: "Built web services and internal automation solutions (3 years)",
      },
      {
        ko: "Notion 기반 업무 시스템, 콘텐츠 자동화, 운영툴 구축 다수",
        en: "Many Notion-based business systems, content automation, and internal tools",
      },
      {
        ko: "서비스 기획부터 배포 · 운영까지 전 과정 리드 경험",
        en: "Led the whole path from planning to deployment and operation",
      },
    ],
    skills: [
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "SQL",
      "Notion",
      "Automation",
      "Cloud (AWS)",
    ],
    photo: "/team/kai.png",
  },
];
