// 하위 페이지들의 공통 바깥 틀. 최대 폭과 좌우 여백, 섹션 간격을 한 곳에서 관리함.

import type { ReactNode } from "react";
import styles from "./Page.module.css";

export function Page({ children }: { children: ReactNode }) {
  return <main className={styles.main}>{children}</main>;
}
