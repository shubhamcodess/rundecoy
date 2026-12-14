import { writeFileSync, mkdirSync } from "node:fs";
import { mark, light, dark, svg } from "./mark.mjs";
// Needs Playwright: node scripts/brand/build.mjs <site dir> <scratch dir>, with PLAYWRIGHT set to its index.mjs.
const { chromium } = await import(process.env.PLAYWRIGHT ?? "@playwright/test");
const site = process.argv[2], tmp = process.argv[3];
mkdirSync(`${site}/public/brand`, { recursive: true });

// Master files.
writeFileSync(`${site}/public/brand/mark-light.svg`, svg(mark(light)));
writeFileSync(`${site}/public/brand/mark-dark.svg`, svg(mark(dark)));
// Favicon: the tile alone, cropped tight, following the system theme.
const fav = (c, id) => mark(c, { twin: false, id });
writeFileSync(`${site}/public/favicon.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 2.8 44 44"><style>.d{display:none}@media (prefers-color-scheme:dark){.l{display:none}.d{display:inline}}</style>` +
  `<g class="l">${fav(light, "l")}</g><g class="d">${fav(dark, "d")}</g></svg>`);

// For the Logo component: geometry with CSS variable colours.
const vars = { ink: "var(--mark-ink)", fg: "var(--mark-fg)", left: "var(--mark-left)", right: "var(--mark-right)", dash: "var(--mark-dash)" };
writeFileSync(`${tmp}/inline.txt`, mark(vars, { id: "logo" }));

// PNGs: apple touch icon and the social preview.
const inter = `${site}/node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2`;
const css = `@font-face{font-family:I;src:url(file://${inter})}body{margin:0;font-family:I}`;
const b = await chromium.launch();
const shot = async (html, w, h, path) => {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  writeFileSync(`${tmp}/page.html`, `<style>${css}</style>${html}`);
  await p.goto(`file://${tmp}/page.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path }); await p.close();
};
await shot(`<div style="width:180px;height:180px;display:grid;place-items:center;background:#f5f5f3">${svg(fav(light, "a"), "10 2.8 44 44").replace("<svg ", '<svg width="132" height="132" ')}</div>`, 180, 180, `${site}/public/apple-touch-icon.png`);
await shot(`<div style="width:1200px;height:630px;box-sizing:border-box;padding:84px 96px;display:flex;flex-direction:column;justify-content:space-between;color:#efefeb;
  background:radial-gradient(circle at 1px 1px,rgb(255 255 255/5%) 1px,transparent 0) 0 0/16px 16px,#141415">
  <div style="display:flex;align-items:center;gap:18px;font-size:44px;font-weight:600;letter-spacing:-.03em">${svg(mark(dark, { id: "o" }), "8 6 48 50").replace("<svg ", '<svg width="84" height="88" ')}Decoy</div>
  <div><div style="font-size:68px;font-weight:500;line-height:1.05;letter-spacing:-.045em;max-width:900px"><span style="color:rgb(239 239 235/50%)">Let agents use real tools.</span><br>Stay in control of every call.</div>
  <div style="margin-top:32px;font-size:24px;color:rgb(239 239 235/55%)">Self-hosted gateway for AI agents' tools · In private beta</div></div></div>`, 1200, 630, `${site}/public/og.png`);
await shot(`<div style="display:flex;gap:40px;padding:40px;background:#f5f5f3">${svg(mark(light, { id: "p1" })).replace("<svg ", '<svg width="160" height="160" ')}<div style="background:#141415;padding:20px;border-radius:12px">${svg(mark(dark, { id: "p2" })).replace("<svg ", '<svg width="120" height="120" ')}</div><img src="file://${site}/public/favicon.svg" width="32"><img src="file://${site}/public/favicon.svg" width="16"><img src="file://${site}/public/apple-touch-icon.png" width="90"></div>`, 760, 240, `${tmp}/check.png`);
await b.close();
