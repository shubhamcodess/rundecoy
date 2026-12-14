import { writeFileSync } from "node:fs";
// The README "How it works" card, light and dark. Needs Playwright (PLAYWRIGHT=<its index.mjs>).
const { chromium } = await import(process.env.PLAYWRIGHT ?? "@playwright/test");
const [, , site, tmp] = process.argv;
const inter = `${site}/node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2`;
const mono = `${site}/node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2`;
const themes = {
  light: { bg: "#f5f5f3", tile: "#ebebe8", surface: "#fcfcfb", line: "rgb(20 20 18/9%)", text: "#161615", t2: "rgb(22 22 21/62%)", t3: "rgb(22 22 21/42%)", bar: "rgb(20 20 18/16%)", ok: "#3d7a5c", okS: "rgb(61 122 92/11%)", bad: "#b0493d", badS: "rgb(176 73 61/10%)", ink: "#1b1b1a", inkFg: "#f5f5f3" },
  dark: { bg: "#141415", tile: "#1c1c1e", surface: "#222224", line: "rgb(240 240 236/8%)", text: "#efefeb", t2: "rgb(239 239 235/62%)", t3: "rgb(239 239 235/40%)", bar: "rgb(240 240 236/16%)", ok: "#79b294", okS: "rgb(121 178 148/12%)", bad: "#d98a7f", badS: "rgb(217 138 127/12%)", ink: "#efefeb", inkFg: "#161615" },
};
const card = (title, sub, items) => `<div class="screen"><div class="h">${title}</div><div class="s">${sub}</div>${items.map((i) => `<div class="row">${i}</div>`).join("")}</div>`;
const html = (c) => `<style>
@font-face{font-family:I;src:url(file://${inter})}@font-face{font-family:M;src:url(file://${mono})}
*{box-sizing:border-box}body{margin:0;background:${c.bg};font:15px/1.45 I;color:${c.text}}
.wrap{width:1200px;padding:28px}
.tile{background:${c.tile};border-radius:22px;padding:28px;display:grid;grid-template-columns:250px 70px 1fr 70px 250px;align-items:center;row-gap:18px}
.screen{background:${c.surface};border-radius:14px;box-shadow:0 0 0 1px ${c.line};padding:16px 18px}
.h{font-weight:600;letter-spacing:-.01em}.s{color:${c.t3};font-size:13px;margin:2px 0 8px}
.row{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid ${c.line};color:${c.t2};font-size:14px}
.mono{font:13px M;color:${c.text}}
.col{display:grid;gap:16px}
.link{position:relative;height:100%;display:grid;align-content:center;gap:76px}
.link span{display:block;height:1px;background:${c.bar};position:relative}
.link span::after{content:"";position:absolute;right:-1px;top:-3px;border:3.5px solid transparent;border-left:5px solid ${c.bar}}
.link.rev span::after{right:auto;left:-1px;border-left:none;border-right:5px solid ${c.bar}}
.gw{background:${c.surface};border-radius:16px;box-shadow:0 0 0 1px ${c.line};padding:18px 20px}
.gwh{display:flex;justify-content:space-between;align-items:baseline}.gwh b{font-size:17px;font-weight:600;letter-spacing:-.02em}.gwh i{font-style:normal;color:${c.t3};font:12px M}
.step{display:grid;grid-template-columns:22px 1fr auto;gap:10px;align-items:center;padding:9px 0;border-top:1px solid ${c.line};font-size:14px}
.n{font:11px M;color:${c.t3}}.st{color:${c.t2}}
.pill{font-size:12px;padding:2px 8px;border-radius:6px;background:${c.tile};color:${c.t2}}
.pill.ok{background:${c.okS};color:${c.ok}}.pill.bad{background:${c.badS};color:${c.bad}}
.base{grid-column:3;display:grid;grid-template-columns:1fr 1fr;gap:16px}
.mini{background:${c.surface};border-radius:12px;box-shadow:0 0 0 1px ${c.line};padding:12px 16px;font-size:14px}
.mini .s{margin:2px 0 0}
.dot{width:6px;height:6px;border-radius:50%;background:${c.t3};flex:none}
</style><div class="wrap"><div class="tile">
<div class="col">
${card("Agents", "each with its own token", ['<span class="mono">claude-code</span>', '<span class="mono">support-copilot</span>', '<span class="mono">release-bot</span>'])}
${card("People", "approve and review", ["Console", "Slack", "Email"])}
</div>
<div class="link"><span></span><span></span></div>
<div class="gw"><div class="gwh"><b>Gateway</b><i>~3 ms per call</i></div>
<div class="s" style="margin:4px 0 10px">Every call passes the same checks</div>
<div class="step"><span class="n">01</span><span>Identify the agent</span><span class="pill">token</span></div>
<div class="step"><span class="n">02</span><span>Check policy</span><span class="pill bad">blocked</span></div>
<div class="step"><span class="n">03</span><span>Ask a person, if needed</span><span class="pill">approved</span></div>
<div class="step"><span class="n">04</span><span>Route: live or twin</span><span class="pill ok">allowed</span></div>
<div class="step"><span class="n">05</span><span>Record, redacted</span><span class="pill">kept 30 days</span></div>
</div>
<div class="link"><span></span><span></span></div>
<div class="col">
${card("Live tools", "your MCP servers and APIs", ['<span class="mono">postgres.query</span>', '<span class="mono">stripe.create_refund</span>', '<span class="mono">github.get_pull_request</span>'])}
${card("Twins", "compiled from recorded calls", ['<span class="mono">stripe</span> twin v3 <span class="pill ok" style="margin-left:auto">ready</span>', 'Same seed, same answers', 'Gaps flagged, never invented'])}
</div>
<div class="base">
<div class="mini"><b style="font-weight:600">Postgres</b><div class="s">calls, policies, twins, audit</div></div>
<div class="mini"><b style="font-weight:600">AI worker</b><div class="s">builds twins with your model</div></div>
</div>
</div></div>`;
const b = await chromium.launch();
for (const [n, c] of Object.entries(themes)) {
  const p = await b.newPage({ viewport: { width: 1200, height: 600 }, deviceScaleFactor: 2 });
  writeFileSync(`${tmp}/p.html`, html(c));
  await p.goto(`file://${tmp}/p.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.locator(".wrap").screenshot({ path: `${site}/.github/assets/how-it-works-${n}.png`, omitBackground: false });
  await p.close();
}
await b.close();
