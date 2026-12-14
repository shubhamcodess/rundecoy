// Demo and beta requests from the site's /demo and /beta forms become GitHub issues in LEADS_REPO.
// A Cloudflare Worker (free plan): the GitHub token never reaches the browser.
//
// Env: LEADS_REPO ("owner/repo"), ALLOWED_ORIGINS (comma-separated), GITHUB_TOKEN (secret:
// fine-grained, this one repository, Issues read/write only), LIMITER (optional rate-limit binding).

const LIMITS = { name: 120, email: 254, company: 160, role: 60, team_size: 20, deployment: 40, plan: 40, request: 10, message: 4000 };
const AGENTS = new Set(["Claude Code", "Cursor", "Copilot", "Custom agents", "Other"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
  async fetch(request, env) {
    const origin = request.headers.get("origin") ?? "";
    const allowed = (env.ALLOWED_ORIGINS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    const cors = allowed.includes(origin)
      ? { "access-control-allow-origin": origin, "access-control-allow-methods": "POST", "access-control-allow-headers": "content-type", vary: "origin" }
      : {};
    const reply = (status, body) =>
      new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...cors } });

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return reply(405, { error: "method" });
    if (!allowed.includes(origin)) return reply(403, { error: "origin" });
    if (Number(request.headers.get("content-length") ?? 0) > 16_384) return reply(413, { error: "size" });

    if (env.LIMITER) {
      const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
      const { success } = await env.LIMITER.limit({ key: ip });
      if (!success) return reply(429, { error: "rate" });
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return reply(400, { error: "json" });
    }
    const lead = clean(data);
    if (lead.bot) return reply(200, { ok: true }); // honeypot or too fast: pretend it worked
    if (lead.error) return reply(422, { error: lead.error });

    const res = await fetch(`https://api.github.com/repos/${env.LEADS_REPO}/issues`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.GITHUB_TOKEN}`,
        accept: "application/vnd.github+json",
        "x-github-api-version": "2022-11-28",
        "user-agent": "site-leads",
        "content-type": "application/json",
      },
      body: JSON.stringify(issue(lead)),
    });
    if (!res.ok) return reply(502, { error: "upstream" });
    return reply(200, { ok: true });
  },
};

export function clean(d) {
  if (!d || typeof d !== "object") return { error: "body" };
  if (d._gotcha || (typeof d.elapsed === "number" && d.elapsed < 2500)) return { bot: true };
  const out = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    const v = typeof d[k] === "string" ? d[k].trim() : "";
    if (v.length > max) return { error: k };
    out[k] = v;
  }
  if (!EMAIL.test(out.email)) return { error: "email" };
  if (!out.company) return { error: "company" };
  if (d.consent !== true) return { error: "consent" };
  out.request = out.request === "beta" ? "beta" : "demo";
  out.agents = Array.isArray(d.agents) ? d.agents.filter((a) => AGENTS.has(a)) : [];
  return out;
}

// GitHub renders issue text as Markdown: keep visitors from mentioning people, linking issues
// or breaking the table.
const safe = (s) => (s || "—").replace(/[\\`*_[\]<>|#@]/g, "\\$&").replace(/\r?\n/g, " ");
const quote = (s) => s.replace(/[\\`*_[\]<>|#@]/g, "\\$&").split(/\r?\n/).map((l) => `> ${l}`).join("\n");

export function issue(l) {
  const rows = [
    ["Name", l.name], ["Work email", l.email], ["Company", l.company], ["Role", l.role],
    ["Team size", l.team_size], ["Agents", l.agents.join(", ")], ["Deployment", l.deployment], ["Plan", l.plan],
  ];
  const body = [
    "| Field | Value |", "|---|---|",
    ...rows.map(([k, v]) => `| ${k} | ${safe(v)} |`),
    "", "**What they want to solve**", "", l.message ? quote(l.message) : "—",
  ].join("\n");
  return {
    title: `${l.request === "beta" ? "Beta" : "Demo"}: ${l.company.slice(0, 80)}${l.name ? ` (${l.name.slice(0, 40)})` : ""}`.replace(/[@#]/g, ""),
    body,
    labels: [`${l.request}-request`, ...(l.plan ? [`plan:${l.plan.toLowerCase().replace(/[^a-z0-9-]/g, "")}`] : [])],
  };
}
