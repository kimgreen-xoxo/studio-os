// 작업 이미지 자동 캡처 도구
//
//   pnpm capture            → scripts/captures.json 의 모든 항목을 찍음
//   pnpm capture gym-pt     → slug가 gym-pt 인 항목만 찍음
//
// 먼저 `pnpm capture:chrome` 으로 캡처용 크롬을 켜고, 그 창에서 노션에 로그인해 두면 됨.
// 이 도구는 크롬을 새로 실행하지 않고 "이미 켜져 있는 크롬"에 붙어서 찍음.
// (노션이 자동으로 실행된 브라우저의 로그인을 막기 때문)

import { chromium } from "playwright";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import { addFrame } from "./frame-lib.mjs";

// ───────── 설정 ─────────

// 켜 둔 크롬이 열어 두는 원격 조종용 주소. capture:chrome 의 --remote-debugging-port 와 같아야 함
const CDP_URL = "http://127.0.0.1:9222";

// 원본(프레임 입히기 전) 캡처를 잠시 두는 곳. .gitignore 에 들어 있음
const TMP_DIR = path.join("scripts", ".capture-tmp");

const ROOT = process.cwd();

// ───────── 도우미 ─────────

/** 노션 페이지 본문이 떴는지 확인. 안 뜨면 보통 로그인이 필요한 상태 */
async function isPageReady(page) {
  try {
    await page.waitForSelector(".notion-page-content, main, article", {
      timeout: 15000,
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * 제목 글자를 찾아 그 위치로 스크롤함.
 * scrollTo 가 "top" 이거나 비어 있으면 맨 위로 올림.
 */
async function scrollTo(page, target) {
  if (!target || target === "top") {
    await page.evaluate(() => {
      // 노션은 본문이 안쪽 스크롤 영역에 있어서 둘 다 올려줌
      window.scrollTo(0, 0);
      document
        .querySelectorAll(".notion-scroller, main, [role='main']")
        .forEach((el) => (el.scrollTop = 0));
    });
    return true;
  }

  return page.evaluate((text) => {
    // 글자가 들어 있는 가장 작은 요소를 찾음
    const nodes = [...document.querySelectorAll("div, h1, h2, h3, span")];
    const hit = nodes
      .filter((el) => el.textContent?.trim().includes(text))
      .sort((a, b) => a.textContent.length - b.textContent.length)[0];

    if (!hit) return false;

    hit.scrollIntoView({ block: "start" });
    // 제목이 화면 맨 위에 딱 붙지 않도록 조금 내림
    window.scrollBy(0, -60);
    document
      .querySelectorAll(".notion-scroller, main, [role='main']")
      .forEach((el) => (el.scrollTop = Math.max(0, el.scrollTop - 60)));
    return true;
  }, target);
}

// ───────── 본작업 ─────────

async function main() {
  const onlySlug = process.argv[2];

  const list = JSON.parse(
    await readFile(path.join("scripts", "captures.json"), "utf8"),
  );
  const items = onlySlug ? list.filter((i) => i.slug === onlySlug) : list;

  if (items.length === 0) {
    console.log("찍을 항목이 없습니다. scripts/captures.json 을 확인하세요.");
    return;
  }

  await mkdir(TMP_DIR, { recursive: true });

  // 이미 켜져 있는 크롬에 붙음. 안 붙으면 켜는 방법을 알려주고 멈춤
  let browser;
  try {
    browser = await chromium.connectOverCDP(CDP_URL);
  } catch {
    console.log(
      [
        "",
        `캡처용 크롬을 먼저 켜 주세요. (${CDP_URL} 에 연결하지 못했습니다)`,
        "",
        "  pnpm capture:chrome",
        "",
        "창이 뜨면 노션에 로그인한 뒤, 다시 `pnpm capture` 를 실행하세요.",
      ].join("\n"),
    );
    process.exitCode = 1;
    return;
  }

  // 프레임 입히기 전용 (화면에 안 띄움)
  const framer = await chromium.launch({ headless: true });

  // 켜 둔 창의 탭을 건드리지 않도록 캡처용 탭을 새로 열고, 끝나면 이 탭만 닫음
  const context = browser.contexts()[0];
  const page = await context.newPage();
  let currentUrl = null;
  let skipped = false;

  try {
    for (const item of items) {
      // 같은 주소면 다시 열지 않고 스크롤만 옮김
      if (item.url !== currentUrl) {
        console.log(`\n여는 중: ${item.url}`);
        await page.goto(item.url, { waitUntil: "domcontentloaded" });
        currentUrl = item.url;

        if (!(await isPageReady(page))) {
          console.log(
            "  건너뜀: 페이지를 열지 못했습니다. (켜 둔 크롬에서 노션 로그인 상태를 확인하세요)",
          );
          // 같은 주소의 다음 항목이 "이미 열려 있다"고 착각해 오류 화면을 찍지 않도록 되돌림
          currentUrl = null;
          skipped = true;
          continue;
        }

        // 노션 사이드바 숨기기.
        // 단축키(Ctrl+\)는 창이 뒤에 있으면 안 먹을 때가 있어서, 화면에서 아예 안 보이게 CSS로 가림.
        // 사이드바에는 다른 고객사 페이지 이름이 들어 있어 포트폴리오에 나가면 안 됨
        await page.addStyleTag({
          content:
            ".notion-sidebar-container, .notion-sidebar { display: none !important; }",
        });
        await page.waitForTimeout(800);

        // 노션이 클래스 이름을 바꾸면 위 CSS가 조용히 안 먹을 수 있음.
        // 그대로 찍으면 다른 고객사 이름이 포트폴리오에 나가므로, 확인되면 아예 건너뜀
        const sidebarVisible = await page.evaluate(() =>
          [...document.querySelectorAll("[class*='sidebar']")].some((el) => {
            const box = el.getBoundingClientRect();
            return box.width > 100 && box.height > 300;
          }),
        );
        if (sidebarVisible) {
          console.log(
            "  건너뜀: 노션 사이드바를 숨기지 못했습니다. (다른 고객사 이름이 찍힐 수 있어 중단)",
          );
          currentUrl = null;
          skipped = true;
          continue;
        }
      }

      const moved = await scrollTo(page, item.scrollTo);
      if (!moved) {
        console.log(
          `  ⚠ "${item.scrollTo}" 를 찾지 못해 현재 위치에서 찍습니다.`,
        );
      }

      // 이미지·폰트가 다 뜨도록 3초 더 기다림
      await page.waitForTimeout(3000);

      const raw = await page.screenshot({ type: "png" });
      await writeFile(path.join(TMP_DIR, `${item.slug}-${item.file}`), raw);

      const framed = await addFrame(framer, raw);

      const outDir = path.join(ROOT, "public", "work", item.slug);
      await mkdir(outDir, { recursive: true });
      const outPath = path.join(outDir, item.file);
      await writeFile(outPath, framed);

      console.log(`  저장: public/work/${item.slug}/${item.file}`);
    }
  } finally {
    // 중간에 오류가 나도 캡처용 탭과 프레임용 크롬은 꼭 정리함
    await framer.close();
    await page.close(); // 캡처용 탭만 닫음
    // CDP로 붙은 크롬은 close() 해도 연결만 끊기고 크롬 자체는 켜진 채로 남음
    await browser.close();
  }

  // 건너뛴 항목이 있으면 성공처럼 보이지 않게 함
  if (skipped) process.exitCode = 1;
  console.log("\n완료되었습니다.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
