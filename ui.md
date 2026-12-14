# Product site: research and build plan

Status: plan, written 2026-12-14. Nothing built yet. This folder (`site/`) moves to a new
public repository (`trydecoy`) once it exists; build nothing here that depends on the core
repository.

"Decoy" is still a working name. Every place the name, domain, tagline or logo appears reads
from one file (`site/src/brand.ts`), so a rename is a single edit.

---

## 1. What the reference sites do, and what we take from each

| Site | What makes it work | What we take |
|---|---|---|
| **Linear** | No illustrations. The product *is* the artwork: real UI rendered crisply, 1 px borders at ~8% white, tight type (-0.02em tracking on display), dark near-black surfaces, one restrained accent. Sections are short and each makes one claim. | Real console UI as the hero visual; hairline borders; one accent; one claim per section. |
| **Baseten** | Pairs developer metrics (latency, throughput) with enterprise trust (architecture diagram, deployment options, SOC 2 badges, "talk to us"). Two audiences on one page, each with its own CTA. | A "Deploy anywhere" block (desktop / Docker / Helm, air-gapped) and a Security block with concrete controls, not badges we don't have. |
| **Modal** | Code first: a short snippet beside its live result. Complex infra explained in seconds by showing input → output. Sharp mono vs. sans contrast. | "Three lines to connect" block: an MCP config on the left, live calls arriving on the right. |
| **Vercel** | Pacing: outcome headline → interactive architecture flow → bento grid of features → specs → CTA. Lots of whitespace; dense features stay scannable in bento cells. | The overall page rhythm, and the bento grid for the feature tour. |
| **Resend** | Feels engineered: subtle micro-interactions (hover glow on borders, copy buttons that confirm), terminal and API embeds, high contrast dark. | Copy-to-clipboard install command, border-glow on hover, terminal embed. |
| **Cursor** | Zero-fluff hero: one sentence saying what it is, two CTAs, then an oversized product preview right under the fold. | Hero structure exactly: sentence, sub-line, Download / Book a demo, giant product frame. |
| **PostHog / Axiom** | Show logs, traces and replay timelines in the marketing layout itself, at a scale that reads as "look how much you can see" without asking you to read it. | A recorded-calls timeline and the live → twin replay as animated, mostly decorative panels. |
| **Galleries** (Saaspo, SaaSFrame, Regards) | Patterns seen across Dash0, Unkey, Cartesia: dark infra aesthetic; logo strip under hero; "how it works" in 3 steps; governance/control blocks with toggles; pricing with a "Self-hosted / Enterprise: contact us" column; big final CTA band. | The section inventory below follows this consensus. |

**The common rules across all of them**
1. The hero states what the product is in one sentence, for one buyer. No "AI-powered platform for the future of…".
2. Show, don't illustrate: product UI, code, diagrams. No stock art, no 3D blobs, no people.
3. Every section is one claim + one proof (a UI panel, a number, a snippet).
4. Two CTAs everywhere: a self-serve one (download / `docker run` / GitHub) and a sales one (book a demo).
5. Trust is concrete: deployment model, data location, controls. Never invented logos, quotes or certifications.
6. Motion is small and purposeful: things arrive, connect and update. Nothing bounces.

---

## 2. Positioning (the words the page is built around)

- **Category line:** The control plane for AI agents' tools.
- **Hero headline (pick one, A/B later):**
  - "Every tool call your agents make. Seen, governed, replayable."
  - "Let agents use real tools. Safely."
- **Sub-line:** "Decoy sits between your agents and every MCP server and API they use. It records every call, enforces who may do what, asks a person before risky actions, and swaps any tool for a verified twin so you can test agents without touching production."
- **Buyer:** platform / AI-infra lead at a company running agents (Claude Code, Cursor, custom agents) against internal tools. Secondary: the security team that must approve it.
- **Three pillars** (used in nav, hero chips and the bento):
  1. **See** — every call recorded, redacted, with tokens and cost by agent.
  2. **Control** — identity, policy, approvals, Safe Mode, effect classes.
  3. **Test** — twins: compiled stand-ins for any tool, replay, red-team, benchmark.

Claims must match what ships. Anything not yet built (Helm, metrics exports, SAML) is labelled "Coming" or left out.

---

## 3. Page structure (single long page, top to bottom)

| # | Section | Claim | Proof / visual | CTA |
|---|---|---|---|---|
| 0 | **Nav** (sticky, blurs on scroll) | — | Logo, Product, Twins, Security, Docs, Pricing, GitHub stars | "Book a demo" (ghost), "Get started" (solid) |
| 1 | **Hero** | One-sentence what-it-is | Headline, sub-line, 3 pillar chips, two CTAs, `docker run` copy line. Below: oversized framed console (Overview screen, real UI, dark) with a slow perspective tilt-in | Get started / Book a demo |
| 2 | **Works with** strip | It plugs into what you use | Static row (no marquee) of monochrome marks: Claude Code, Cursor, any MCP client, OpenAPI, Ollama, Postgres, Okta/Entra (SSO). Labelled "Works with", never "Trusted by" | — |
| 3 | **The problem** | Agents now call real tools, and nobody can see or stop them | Three short stat-style lines ("An agent deleted…", "Which agent spent…", "You can't test against prod") beside a still log excerpt | — |
| 4 | **How it works** (3 steps) | Connect, govern, test | Interactive flow diagram: Agents → Gateway → Upstreams, with a toggle that flips one route from Live to Twin (the violet dashed path). Each step lights its part of the diagram on scroll | — |
| 5 | **Connect in one line** | Minutes, not a project | Modal-style split: MCP client config snippet (tabs: Claude Code / Cursor / HTTP) ↔ live "calls arriving" list | Copy snippet |
| 6 | **Bento: See** | Every call, with its cost | Cells: Calls table with filters; Usage by Agent; token ledger with "estimate" labels; redaction before/after | — |
| 7 | **Bento: Control** | People stay in charge | Cells: policy rule card; approval request (Slack-style card with Approve/Deny); Safe Mode toggle; effect classes (read / write / destructive) | — |
| 8 | **Twins** (hero-sized feature) | Test agents against a twin, not production | Split screen: same call sequence, Live vs Twin, responses identical; fidelity meter 100%; "seeded, deterministic" note. Animated replay timeline (PostHog-style) | "See how twins work" → docs |
| 9 | **Deploy anywhere** | Your data never leaves | Three cards: Desktop app, Docker, Kubernetes/Helm (Coming). Architecture diagram: core + AI worker + Postgres inside "your network" boundary; model providers optional incl. local Ollama | `docker run` copy |
| 10 | **Security** | Built for the security review | Grid of controls: SSO (OIDC), per-tenant encryption (AES-256-GCM, wrapped keys), row-level security, audit log, no telemetry, sandboxed Code Mode (WASM). Link to a security page / trust doc | "Read the security overview" |
| 11 | **Numbers** | It's fast | Large mono figures: "< 3 ms p99 overhead", "5,000 calls/s per replica", "10,000 sessions". Only targets we've measured; footnote the method | — |
| 12 | **Pricing** | Simple | Three columns: **Individual — Free**, **Small team — Free**, **Enterprise — Contact us** (SSO, SLA, support, deployment help). Feature ticks from the licence tiers | Get started / Contact sales |
| 13 | **FAQ** | Removes objections | Accordion: Is my data sent anywhere? Which agents work? What is a twin? Does it add latency? Open source? Air-gapped? | — |
| 14 | **Final CTA band** | — | Big headline repeat, two CTAs, `docker run` line, faint grid background | Get started / Book a demo |
| 15 | **Footer** | — | Logo, columns (Product, Docs, Company, Legal), GitHub, status, "Self-hosted. No telemetry." | — |

Extra pages (later, same components): `/security`, `/twins`, `/pricing`, `/demo` (form), `/changelog`.

---

## 4. Conversion

- **Primary (self-serve):** "Get started" → install page: desktop download, `docker run`, GitHub release. Track clicks only with a cookieless, self-hostable counter (Plausible or none); no third-party trackers, matching the product's no-telemetry stance.
- **Sales:** "Book a demo" → `/demo`, then a Cal.com embed for a slot. Form fields (short; only email and company required):
  | Field | Type | Why |
  |---|---|---|
  | Name | text | Address them |
  | Work email * | email | Reply; reject free-mail domains softly ("work email works best") |
  | Company * | text | Qualify |
  | Role | select: Platform/Infra, Security, Engineering lead, Founder/CTO, Other | Tailor the demo |
  | Team size | select: 1–10, 11–50, 51–200, 201–1000, 1000+ | Free vs Enterprise |
  | Agents in use | multi-select: Claude Code, Cursor, Copilot, custom agents, other | Demo the right setup |
  | Deployment | select: Desktop, Self-hosted Docker, Kubernetes, Air-gapped, Not sure | Infra fit |
  | What do you want to solve? | textarea, optional | Their words |
  | Consent | checkbox: "Contact me about this request" | Privacy; no newsletter opt-in by default |
  Plus a hidden honeypot field and `?plan=` from the pricing button. No phone number, no tracking cookies. GitHub Pages is static, so the form posts to a hosted form service. **Decision: Formspree** (free tier, spam filtering, sends each request to your inbox; swap later without changing the page). Cal.com link: to be provided; until then the button opens the form only.
- **Contact sales** on Enterprise pricing → the same form with `?plan=enterprise`.
- **Newsletter / changelog**: optional email field in the footer, same form backend.
- Every section ends with the reader closer to a CTA; the sticky nav keeps "Book a demo" visible.

---

## 5. Visual system

Dark-first, one accent, product-led. It continues the console's look (web/DESIGN.md) so the
site and the app feel like one product.

**Taste rules (from the user, 2026-12-14)**
- No marquee / auto-scrolling logo strips, no gradient-mesh blobs, no sparkle or "AI"
  glow icons, no purple-to-pink gradients, no typing-cursor headlines, no glassmorphism
  stacks, no emoji, no "✨ Powered by AI" badges. None of the AI-slop markers.
- Never pure black or pure white. Soft charcoal and warm off-white only.
- Gentle, professional colours; fluid, calm motion.

**Colour**
- Background `#17171A` (soft charcoal), raised surface `#1C1C20`, panel `#222227`.
- Hairline borders `rgb(255 255 255 / 8%)`; hover `/ 16%`.
- Text: primary `#F3F1EA` (the console's warm white), secondary `/ 64%`, muted `/ 40%`.
- **One accent: violet** (the console's twin colour), used only for "twin", focus and the key CTA glow. Live = warm white dot, Denied = red, never decorative.
- Violet is desaturated (around `#8B85C9`), never neon.
- Optional light section (Security or Pricing) on warm paper `#EFEDE6` with ink `#262521` text for rhythm.

**Type**
- Display and UI: **Inter Display / Inter** (variable). Alternative with more character: **Geist**. Display at 56–72 px, weight 600, tracking −0.03em, line-height 1.05.
- Mono: **Geist Mono** or **JetBrains Mono** for code, numbers and the `docker run` line.
- Body 16–18 px, line length ≤ 68ch. Eyebrows: 12 px mono, uppercase, +0.08em.
- Self-host fonts (woff2, `font-display: swap`); no Google Fonts call.

**Layout**
- 12-column grid, max width 1200 px content / 1400 px for hero frames, 24 px gutters.
- Section padding 128 px desktop, 80 px mobile. Bento cells 16 px radius, 1 px border, 24–32 px padding.
- Works from 320 px: bento collapses to one column, diagrams become vertical, hero frame crops instead of shrinking text.

**Motion** (CSS + a little Motion One / `motion` library; nothing heavy)
- Fluid and calm: spring-like ease (`cubic-bezier(0.22, 1, 0.36, 1)`), 500–700 ms, nothing faster than 200 ms, nothing loops forever except the slow calls list.
- Reveal on scroll: 12 px rise + fade, staggered 60 ms. Once per element.
- Hero frame: perspective tilt (rotateX 12° → 0) tied to scroll for the first 400 px.
- Flow diagram: animated dashes along paths (stroke-dashoffset), Live ↔ Twin toggle re-routes the path.
- Calls list: new rows slide in every ~1.5 s (scripted, not live data).
- Border glow following the cursor on bento cells (Resend/Linear style), 1 px radial gradient.
- Respect `prefers-reduced-motion`: everything static, toggles still work.

**Real renders of the app (demo visuals)**
- Yes: every product visual comes from the real console, never a mockup.
- A seeded **demo workspace** (`scripts/dev.sh seed` + a demo script: agents, upstreams, calls, one approval, one twin) is the single source for all captures.
- **Short clips** (6–12 s, muted, looping once per view, poster frame, WebM + MP4, < 1.5 MB each), recorded with Playwright's video capture at 2× and trimmed: (1) calls arriving on Overview, (2) an approval approved, (3) Rebuild → twin ready → route switched to Twin, (4) Safe Mode stopping a destructive call. Play when scrolled into view; paused and showing the poster under reduced motion.
- **Stills** (AVIF 2×) for bento cells, captured by the same Playwright script so they can be re-shot after every UI change (`site/scripts/capture.ts`).
- **HTML replicas** only for the interactive bits (Live/Twin toggle, calls list) so they stay crisp and responsive.
- Captures are re-run before each release so the site never shows an outdated UI.

**Imagery**
- Real console screens, captured from the app with seeded demo data, exported as crisp PNG/AVIF at 2×, or rebuilt as HTML/SVG for the animated ones.
- Diagrams as SVG drawn in the same hairline style. No stock photos, no AI-generated art, no people.

---

## 6. Components to build

Primitives
- `Button` (solid, ghost, link; sizes), `Badge`/`Chip`, `Eyebrow`, `Kbd`
- `CopyCommand` (mono line + copy button that confirms "Copied")
- `CodeBlock` with tabs and syntax highlight (Shiki at build time)
- `Section` (eyebrow, title, lead, slot), `Container`, `Grid`
- `Accordion` (FAQ), `Tabs`, `Toggle` (Live/Twin)

Composites
- `Nav` (sticky, blur, mobile sheet), `Footer`
- `Hero` with `ProductFrame` (window chrome + screenshot or live HTML, tilt-in)
- `LogoStrip` ("Works with")
- `FlowDiagram` (SVG agents → gateway → upstreams, animated paths, Live/Twin toggle)
- `BentoGrid` + `BentoCell` (cursor glow)
- `CallsTicker` (scripted rows arriving)
- `ApprovalCard`, `PolicyCard`, `SafeModeSwitch` (static replicas of console bits)
- `TwinCompare` (Live vs Twin split with fidelity meter) and `ReplayTimeline`
- `DeployCards` + `ArchitectureDiagram`
- `SecurityGrid`, `StatRow`
- `PricingTable`, `CtaBand`
- `DemoForm` (+ Cal.com embed)

---

## 7. Stack and repository (`trydecoy`)

- **Astro** (static output, perfect for GitHub Pages) with a few React islands only where interactive (FlowDiagram toggle, CodeBlock tabs, DemoForm). Plain CSS modules with tokens; no Tailwind needed, though Tailwind v4 is fine if preferred for speed.
- Shiki for code, `motion` for the few JS animations, Astro image pipeline for AVIF.
- Deploy: GitHub Actions → Pages (in the public repo Actions are fine; the private-repo "local CI" rule doesn't apply). Domain: later; build for `<user>.github.io/trydecoy` with a configurable base path.
- **Closed source.** The public repo holds only the site and distribution files (releases, images, install scripts), never core source. It may later sit under the user's Labs umbrella, so the footer shows a "A … Labs product" slot in `brand.ts`, empty for now.
- The same public repo can carry the distribution side:
  - **GitHub Releases** for the desktop app builds and the CLI.
  - **GHCR images** (`ghcr.io/<org>/core`, `…/ai-worker`) pushed from the private repo's release job.
  - `install.sh`, `compose.yaml` and Helm chart (later) for users.
  - The site's "Get started" links point to these.
- Lighthouse budget: 95+ performance, LCP < 1.5 s, < 150 KB JS on the home page.

---

## 8. Logo

**From the brief (direction A, the extruded "D"):** an isometric block letter D with a
slot cut into it. Good: strong, reads at 16 px, works as an app icon on black or white.
Risk: block-letter monograms are common in dev tools; it says "D", not what we do.

**Suggestions that carry the idea (a stand-in that behaves like the real thing):**

- **B. The twin outline.** Two identical rounded squares, one solid, one dashed and offset
  behind it: the real tool and its twin. Uses the console's existing "dashed = stand-in"
  glyph, so the logo and the product share one symbol. Works in one colour.
- **C. The split D.** The D from direction A, cut vertically: left half solid, right half
  a dashed outline. "Real on one side, twin on the other." Keeps the letter, adds meaning.
- **D. The gate.** Two vertical bars with a gap and a single dot passing through
  (a call crossing the gateway). Abstract, very small-size friendly, name-independent if
  the name changes.
- **E. Decoy duck, geometric.** A few straight lines forming a duck silhouette (the
  literal decoy). Memorable and friendly, but playful for an enterprise buyer and tied to
  the working name.

**Recommendation:** C for now (keeps the letter you like, says "twin"), with B as the
fallback if the name changes, since B doesn't depend on the name. Wordmark in Inter
Display 600, tracking −0.02em. Logo work happens last, after the page exists.

---

## 9. Build order (next sessions)

1. Scaffold Astro in `site/`, tokens, fonts, `brand.ts`, Container/Section/Button.
2. Nav, Hero with ProductFrame (screenshot first), LogoStrip, Footer. Deploy a preview.
3. FlowDiagram + How it works; Connect-in-one-line with CodeBlock and CallsTicker.
4. Bento See / Control; TwinCompare + ReplayTimeline.
5. Deploy, Security, Numbers, Pricing, FAQ, CTA band.
6. DemoForm + `/demo`; reduced-motion pass; 320 px pass; Lighthouse.
7. Logo (direction C), favicon, OG image. Move `site/` to `trydecoy`, enable Pages.

Decided 2026-12-14: Individual and Small team free, Enterprise contact us; Formspree for
the form; closed source (GitHub CTA points to releases, not code; FAQ says "closed source,
self-hosted"). Still open: Cal.com link, domain, Labs name.
