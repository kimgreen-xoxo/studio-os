// 팀원 프로필 데이터.
// 이 배열이 비어 있으면 홈 (03) Team 섹션과 /team 페이지를 아예 렌더링하지 않음.
// 팀원이 생기면 객체를 추가하기만 하면 화면에 반영됨. 가상의 팀원은 넣지 않음.

import type { L10n } from "./work";

export type Member = {
  id: string; // 중복되지 않는 식별자. 예: "kimgreen"
  name: string; // 이름은 번역 대상이 아니라 문자열 하나
  role: L10n; // 역할. 예: "개발" / "Development"
  focus: L10n; // 한 줄 소개
  tags: L10n[]; // 알약 태그(할 수 있는 일). 예: "노션 설계" / "Notion systems"
  photo?: string; // public 폴더 기준 사진 경로. 없으면 화면에서 SVG 선 아바타로 대체함
  links?: {
    // 가진 것만 적으면 됨. 없는 키는 아예 쓰지 않음
    linkedin?: string;
    portfolio?: string;
    github?: string;
  };
};

export const team: Member[] = [];
