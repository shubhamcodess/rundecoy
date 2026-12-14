// Every public docs page as one markdown file, for language models.
import { brand } from "../brand";
import { abs, docs } from "../seo";

export async function GET() {
  const parts = (await docs()).map((d) => `<!-- ${abs(`/docs/${d.slug}`)} -->\n\n${d.body.trim().startsWith("# ") ? "" : `# ${d.title}\n\n`}${d.body.trim()}`);
  return new Response(`# ${brand.name} documentation\n\n> ${brand.tagline}\n\n${parts.join("\n\n---\n\n")}\n`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
