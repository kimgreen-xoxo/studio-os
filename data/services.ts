// 서비스 상세 페이지(/services/[slug])에 들어가는 내용.
// 제목과 한 줄 설명, 알약 태그는 messages의 hero.cards.*를 그대로 쓰고,
// 여기에는 상세 페이지에만 있는 세 덩어리(하는 일 · 진행 순서 · 받으시는 것)만 둠.

import type { L10n, Service } from "./work";

export type ServiceDetail = {
  slug: Service; // design | development | marketing
  does: L10n[]; // 이런 일을 합니다
  steps: L10n[]; // 이렇게 진행합니다 (5단계)
  deliverables: L10n[]; // 받으시는 것
};

export const services: ServiceDetail[] = [
  {
    slug: "design",
    does: [
      { ko: "웹 · 앱 · 대시보드 화면 설계 (UI/UX)", en: "UI/UX design for web, mobile, and dashboards" },
      { ko: "쇼핑몰 상세페이지 · SNS 디자인", en: "Product detail pages and social media design" },
      { ko: "브랜드 색 · 글꼴 규칙 정리", en: "Brand color and typography rules" },
    ],
    steps: [
      { ko: "요구 정리", en: "Requirements" },
      { ko: "레퍼런스 · 방향", en: "References and direction" },
      { ko: "시안", en: "First drafts" },
      { ko: "수정", en: "Revisions" },
      { ko: "최종 전달", en: "Final handover" },
    ],
    deliverables: [
      { ko: "피그마 디자인 파일", en: "Figma design files" },
      { ko: "상세페이지 이미지", en: "Detail page images" },
      { ko: "디자인 규칙 문서", en: "A written set of design rules" },
    ],
  },
  {
    slug: "development",
    does: [
      { ko: "웹 서비스 · 관리자 포털", en: "Web services and admin portals" },
      {
        ko: "노션 업무 시스템 (회원 · 예약 · 매출 관리)",
        en: "Notion business systems for members, bookings, and revenue",
      },
      {
        ko: "반복 업무 자동화 (카카오 알림톡, SNS 자동 업로드, 데이터 연동)",
        en: "Automation for repetitive work: KakaoTalk Alimtalk, social uploads, and data integration",
      },
    ],
    steps: [
      { ko: "업무 흐름 인터뷰", en: "Workflow interview" },
      { ko: "구조 설계", en: "Structure design" },
      { ko: "개발", en: "Build" },
      { ko: "시범 운영", en: "Pilot run" },
      { ko: "오픈 · 사용법 안내", en: "Launch and training" },
    ],
    deliverables: [
      { ko: "바로 쓸 수 있는 시스템", en: "A system ready to use" },
      { ko: "사용 매뉴얼", en: "A user manual" },
      { ko: "운영 중 수정 지원", en: "Support for changes while it runs" },
    ],
  },
  {
    slug: "marketing",
    does: [
      { ko: "카드뉴스 · 릴스 · 쇼츠 정기 운영", en: "Card news, Reels, and Shorts on a regular schedule" },
      { ko: "숏폼 홍보영상 제작", en: "Short-form promo video production" },
      {
        ko: "쇼핑몰 상품 등록 · 상세페이지 관리",
        en: "Product listing and detail page upkeep for online stores",
      },
      { ko: "경쟁사 · 트렌드 리서치", en: "Competitor and trend research" },
    ],
    steps: [
      { ko: "리서치", en: "Research" },
      { ko: "콘텐츠 계획", en: "Content plan" },
      { ko: "제작", en: "Production" },
      { ko: "예약 발행", en: "Scheduled publishing" },
      { ko: "성과 보고", en: "Performance report" },
    ],
    deliverables: [
      { ko: "정기 발행 콘텐츠", en: "Content published on a schedule" },
      { ko: "주간 리서치 보고서", en: "A weekly research report" },
      { ko: "시즌 성과 보고", en: "A seasonal performance report" },
    ],
  },
];
