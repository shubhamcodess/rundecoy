// llms.txt (llmstxt.org): a plain map of the site for language models.
import { brand } from "../brand";
import { faqs } from "../faqs";
import { abs, docs, pages } from "../seo";

export async function GET() {
  const d = await docs();
  const bySection = Map.groupBy(d, (x) => x.section);
  const out = [
    `# ${brand.name}`,
    "",
    `> ${brand.tagline} A self-hosted gateway between AI agents and the tools they use (MCP servers and HTTP APIs): it authenticates and authorizes every call, records it, asks a person when policy says so, and can swap any tool for a verified twin to test agents safely. No telemetry; free for individuals and small teams.`,
    "",
    `Install: \`${brand.install}\``,
    "",
    "## Site",
    ...pages.map((p) => `- [${p.title}](${abs(p.path)}): ${p.summary}`),
    "",
    ...[...bySection].flatMap(([section, items]) => [
      `## Docs: ${section}`,
      ...items.map((x) => `- [${x.title}](${abs(`/docs/${x.slug}`)})${x.summary ? `: ${x.summary}` : ""}`),
      "",
    ]),
    "## FAQ",
    ...faqs.map(([q, a]) => `- **${q}** ${a}`),
    "",
    "## Optional",
    `- [Full docs as one file](${abs("/llms-full.txt")})`,
    "",
  ];
  return new Response(out.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
