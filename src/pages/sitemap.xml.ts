import { abs, docs, pages } from "../seo";

export async function GET() {
  const paths = [...pages.map((p) => p.path), ...(await docs()).map((d) => `/docs/${d.slug}`)];
  const urls = [...new Set(paths)].map((p) => `  <url><loc>${abs(p)}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { "content-type": "application/xml" },
  });
}
