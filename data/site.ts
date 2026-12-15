// 사이트 공통 정보(연락처·외부 링크).
// 주소는 번역 대상이 아니라서 messages/*.json 에 ko/en 두 벌로 두지 않고 여기 한 곳에만 둠.
// 링크드인 주소가 정해지면 아래에 한 줄 추가하면 됨.

export const site = {
  email: "kimgreen.xoxo@gmail.com",
  github: "https://github.com/kimgreen-xoxo",
  kakaoChannel: "https://pf.kakao.com/_xifRDX", // 채널 홈
  kakaoChat: "https://pf.kakao.com/_xifRDX/chat", // 바로 채팅
} as const;
