// 이미 찍어둔 이미지에 브라우저 창 프레임을 입히는 도구.
//
//   pnpm frame gym-pt     → public/work/gym-pt 의 이미지에 프레임을 입힘
//   pnpm frame            → public/work 아래 모든 폴더에 적용
//
// 원본은 public/work/{slug}/raw/ 로 옮겨 보관하고,
// 프레임을 입힌 1600x1000 PNG를 public/work/{slug}/{파일명} 으로 저장함.
// (이미 raw 폴더가 있으면 그 안의 파일을 원본으로 사용함)

import { chromium } from "playwright";
import { mkdir, readdir, readFile, rename, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { addFrame } from "./frame-lib.mjs";

const WORK_DIR = path.join("public", "work");

/** 폴더가 있는지 확인 */
async function exists(target) {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

async function frameSlug(framer, slug) {
  const slugDir = path.join(WORK_DIR, slug);
  const rawDir = path.join(slugDir, "raw");

  // raw 폴더가 없으면, 지금 폴더에 있는 이미지를 원본으로 보고 raw 로 옮김
  if (!(await exists(rawDir))) {
    const files = (await readdir(slugDir)).filter((f) => f.endsWith(".png"));
    if (files.length === 0) {
      console.log(`${slug}: 이미지가 없습니다.`);
      return;
    }
    await mkdir(rawDir, { recursive: true });
    for (const file of files) {
      await rename(path.join(slugDir, file), path.join(rawDir, file));
    }
    console.log(`${slug}: 원본 ${files.length}장을 raw/ 로 옮겼습니다.`);
  }

  const rawFiles = (await readdir(rawDir)).filter((f) => f.endsWith(".png"));

  for (const file of rawFiles) {
    const raw = await readFile(path.join(rawDir, file));
    const framed = await addFrame(framer, raw);
    await writeFile(path.join(slugDir, file), framed);
    console.log(`  저장: public/work/${slug}/${file}`);
  }
}

async function main() {
  const onlySlug = process.argv[2];

  const slugs = onlySlug
    ? [onlySlug]
    : (await readdir(WORK_DIR, { withFileTypes: true }))
        .filter((e) => e.isDirectory())
        .map((e) => e.name);

  const framer = await chromium.launch({ headless: true });

  for (const slug of slugs) {
    await frameSlug(framer, slug);
  }

  await framer.close();
  console.log("\n완료되었습니다.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
