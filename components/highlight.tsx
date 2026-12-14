import type { ReactNode } from "react";

/**
 * 문장 속 **별 두 개**로 감싼 부분을 강조 요소로 바꿔줌.
 * 번역 문구에 HTML 태그를 넣지 않고도 "여기를 크게/굵게"를 표시할 수 있어서 이 방식을 씀.
 *
 * 예) "크몽 자동화 **126건**" → 크몽 자동화 + <strong>126건</strong>
 */
export function highlight(text: string, className?: string): ReactNode[] {
  // 괄호를 쓴 정규식으로 쪼개면 **...** 부분도 결과 배열에 남음
  return text.split(/(\*\*.*?\*\*)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className={className}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
