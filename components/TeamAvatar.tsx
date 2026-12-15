// 팀원 사진. 사진이 없으면 같은 크기의 선 아바타로 대신함.
// 홈 팀 섹션과 /team 페이지가 같은 컴포넌트를 씀.

import Image from "next/image";
import styles from "./TeamAvatar.module.css";

export function TeamAvatar({
  photo,
  name,
  size,
}: {
  photo?: string;
  name: string;
  size: number; // 지름(px)
}) {
  if (photo) {
    return (
      // next/image = Next.js가 알아서 크기를 줄이고 webp 같은 가벼운 형식으로 바꿔줌
      <Image
        src={photo}
        alt={name}
        width={size}
        height={size}
        className={styles.photo}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 80 80"
      width={size}
      height={size}
      className={styles.avatar}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <circle cx="40" cy="40" r="38" />
      <circle cx="40" cy="32" r="12" />
      <path d="M18 66 C 24 52, 56 52, 62 66" />
    </svg>
  );
}
