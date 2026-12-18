// 캡처 이미지에 브라우저 창 프레임을 입히는 공통 코드.
// capture.mjs(찍으면서 바로 입힘)와 frame.mjs(이미 있는 파일에 입힘)가 함께 씀.

/** 최종 저장 이미지 크기 */
export const OUTPUT = { width: 1600, height: 1000 };

/**
 * 원본 캡처에 브라우저 창 프레임 + 둥근 모서리 + #EDEDED 배경을 입힘.
 * 이미지 편집 라이브러리를 더 쓰지 않으려고, 브라우저에 HTML로 그려서 다시 찍는 방식을 씀.
 */
export async function addFrame(framer, rawBuffer) {
  // 캡처 원본의 배율이 달라도 최종 파일은 1600x1000 이 되도록 배율 1로 고정
  const page = await framer.newPage({
    viewport: OUTPUT,
    deviceScaleFactor: 1,
  });
  const base64 = rawBuffer.toString("base64");

  await page.setContent(`
    <html>
      <body style="margin:0;width:${OUTPUT.width}px;height:${OUTPUT.height}px;
                   background:transparent;display:flex;align-items:center;justify-content:center;">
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
               style="width:100%;height:832px;object-fit:contain;object-position:top center;display:block;background:#fff" />
        </div>
      </body>
    </html>
  `);

  const framed = await page.screenshot({ type: "png", omitBackground: true });
  await page.close();
  return framed;
}
