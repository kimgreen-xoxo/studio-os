// 이 파일은 별다른 역할 없이 안쪽 내용을 그대로 통과시키기만 함
// 실제 <html>, <body> 태그는 app/[locale]/layout.tsx에서 담당
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}