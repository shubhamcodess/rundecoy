import { abs } from "../seo";

export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${abs("/sitemap.xml")}\n`, { headers: { "content-type": "text/plain" } });
