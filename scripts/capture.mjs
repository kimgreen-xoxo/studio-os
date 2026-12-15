// 작업 이미지 자동 캡처 도구
//
//   pnpm capture            → scripts/captures.json 의 모든 항목을 찍음
//   pnpm capture gym-pt     → slug가 gym-pt 인 항목만 찍음
//
// 처음 한 번은 브라우저 창이 뜨고, 노션에 로그인한 뒤 터미널에서 Enter를 누르면 진행됨.
// 로그인 정보는 프로젝트 밖 폴더(~/.studio-os-capture-profile)에 저장돼서 다음부터는 바로 찍힘.

import { chromium } from "playwright";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import readline from "node:readline/promises";

// ───────── 설정 ─────────

// 로그인 정보가 담기는 브라우저 프로필. 프로젝트 밖에 둬서 깃에 올라갈 일이 없음
const PROFILE_DIR = path.join(os.homedir(), ".studio-os-capture-profile");

// 찍을 때의 창 크기
const VIEWPORT = { width: 1440, height: 900 };

// 최종 저장 이미지 크기
const OUTPUT = { width: 1600, height: 1000 };

// 원본(프레임 입히기 전) 캡처를 잠시 두는 곳. .gitignore 에 들어 있음
const TMP_DIR = path.join("scripts", ".capture-tmp");

const ROOT = process.cwd();

// ───────── 도우미 ─────────

/** 터미널에서 Enter 를 기다림 */
async function waitForEnter(message) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  await rl.question(`\n${message}\n→ 다 되었으면 Enter를 누르세요... `);
  rl.close();
}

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

/**
 * 원본 캡처에 브라우저 창 프레임 + 둥근 모서리 + 회색 배경을 입힘.
 * 이미지 편집 라이브러리를 더 쓰지 않으려고, 브라우저에 HTML로 그려서 다시 찍는 방식을 씀.
 */
async function addFrame(framer, rawBuffer) {
  // 본 캡처는 2배로 찍지만 최종 파일은 1600x1000 이어야 해서,
  // 프레임 입히는 작업만 배율 1인 별도 브라우저에서 함
  const page = await framer.newPage({
    viewport: OUTPUT,
    deviceScaleFactor: 1,
  });
  const base64 = rawBuffer.toString("base64");

  await page.setContent(`
    <html>
      <body style="margin:0;width:${OUTPUT.width}px;height:${OUTPUT.height}px;
                   background:#EDEDED;display:flex;align-items:center;justify-content:center;">
        <div style="width:1472px;height:872px;background:#fff;border-radius:16px;
                    overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,.10);
                    display:flex;flex-direction:column;">
          <!-- 창 위쪽 막대 -->
          <div style="height:40px;flex-shrink:0;background:#F8F8F8;
                      border-bottom:1px solid #E3E3E3;display:flex;align-items:center;
                      gap:8px;padding:0 16px;">
            <span style="width:10px;height:10px;border-radius:999px;background:#D7D7D7"></span>
            <span style="width:10px;height:10px;border-radius:999px;background:#D7D7D7"></span>
            <span style="width:10px;height:10px;border-radius:999px;background:#D7D7D7"></span>
          </div>
          <img src="data:image/png;base64,${base64}"
               style="width:100%;height:832px;object-fit:cover;object-position:top;display:block" />
        </div>
      </body>
    </html>
  `);

  const framed = await page.screenshot({ type: "png" });
  await page.close();
  return framed;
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

  const browser = await chromium.launchPersistentContext(PROFILE_DIR, {
    // PC에 설치된 크롬을 그대로 씀. 노션 로그인이 자동화 브라우저를 막는 것을 피하기 위함
    channel: "chrome",
    headless: false, // 로그인 화면을 직접 봐야 해서 창을 띄움
    // viewport: null = 화면 크기를 억지로 바꾸지 않고 실제 창 크기를 그대로 씀
    viewport: null,
    // 크롬이 "자동화 중" 이라고 알리는 기본 옵션을 뺌
    ignoreDefaultArgs: ["--enable-automation"],
    args: [
      "--disable-blink-features=AutomationControlled",
      `--window-size=${VIEWPORT.width},${VIEWPORT.height + 120}`,
    ],
  });

  // 프레임 입히기 전용 (화면에 안 띄움)
  const framer = await chromium.launch({ headless: true });

  const page = browser.pages()[0] ?? (await browser.newPage());
  let currentUrl = null;
  let loginChecked = false;

  for (const item of items) {
    // 같은 주소면 다시 열지 않고 스크롤만 옮김
    if (item.url !== currentUrl) {
      console.log(`\n여는 중: ${item.url}`);
      await page.goto(item.url, { waitUntil: "domcontentloaded" });
      currentUrl = item.url;

      let ready = await isPageReady(page);

      // 첫 항목에서 본문이 안 보이면 로그인이 필요한 상태로 보고 기다림.
      // 이때는 창 크기를 바꾸거나 새로고침하지 않고 그대로 둠 (로그인 흐름이 끊기지 않게)
      if (!ready && !loginChecked) {
        await waitForEnter(
          "브라우저 창에서 노션에 로그인해 주세요. (로그인 정보는 다음 실행부터 자동으로 쓰입니다)",
        );
        ready = await isPageReady(page);
      }
      loginChecked = true;

      if (!ready) {
        console.log("  건너뜀: 페이지를 열지 못했습니다.");
        continue;
      }

      // 노션 사이드바 닫기 (Ctrl + \)
      await page.keyboard.press("Control+\\");
      await page.waitForTimeout(800);
    }

    const moved = await scrollTo(page, item.scrollTo);
    if (!moved) {
      console.log(`  ⚠ "${item.scrollTo}" 를 찾지 못해 현재 위치에서 찍습니다.`);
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

  await framer.close();
  await browser.close();
  console.log("\n완료되었습니다.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
