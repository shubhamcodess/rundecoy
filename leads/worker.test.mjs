import assert from "node:assert/strict";
import worker, { clean, issue } from "./worker.js";

const good = { name: "Ada @octocat", email: "ada@acme.com", company: "Acme | Inc", role: "Security", team_size: "11–50",
  agents: ["Cursor", "evil"], deployment: "Docker", plan: "enterprise", message: "Hi #1\nsee [x](http://e)", consent: true, elapsed: 9000 };

assert.equal(clean({ ...good, _gotcha: "x" }).bot, true);
assert.equal(clean({ ...good, elapsed: 500 }).bot, true);
assert.equal(clean({ ...good, email: "nope" }).error, "email");
assert.equal(clean({ ...good, consent: false }).error, "consent");
assert.equal(clean({ ...good, message: "x".repeat(4001) }).error, "message");
const l = clean(good);
assert.deepEqual(l.agents, ["Cursor"]);
const i = issue(l);
assert.ok(!/(^|[^\\])@octocat/.test(i.body) && !i.title.includes("@"));
assert.ok(i.body.includes("Acme \\| Inc") && i.body.includes("> Hi \\#1"));
assert.deepEqual(i.labels, ["demo-request", "plan:enterprise"]);
assert.equal(issue(clean({ ...good, request: "beta" })).labels[0], "beta-request");
assert.ok(issue(clean({ ...good, request: "beta" })).title.startsWith("Beta: "));

const env = { LEADS_REPO: "o/r", ALLOWED_ORIGINS: "https://site.test", GITHUB_TOKEN: "t" };
let sent;
globalThis.fetch = async (url, init) => { sent = { url, init }; return new Response("{}", { status: 201 }); };
const req = (origin, body) => new Request("https://w/", { method: "POST", headers: { origin, "content-type": "application/json" }, body: JSON.stringify(body) });
assert.equal((await worker.fetch(req("https://evil.test", good), env)).status, 403);
const r = await worker.fetch(req("https://site.test", good), env);
assert.equal(r.status, 200);
assert.equal(r.headers.get("access-control-allow-origin"), "https://site.test");
assert.equal(sent.url, "https://api.github.com/repos/o/r/issues");
assert.equal(sent.init.headers.authorization, "Bearer t");
sent = null;
assert.equal((await worker.fetch(req("https://site.test", { ...good, _gotcha: "1" }), env)).status, 200);
assert.equal(sent, null);
console.log("leads worker: ok");
