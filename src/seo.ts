import { getCollection } from "astro:content";
import { sections } from "./docs/nav";
import { noDash } from "./text";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const abs = (path: string) => new URL(`${base}${path}`, import.meta.env.SITE).href;

export const pages = [
  { path: "/", title: "Home", summary: "What the product does: connect, govern and test AI agents' tools." },
  { path: "/docs/install", title: "Install on your server", summary: "Self-hosted install in one command." },
  { path: "/demo", title: "Book a demo", summary: "A 30-minute walkthrough on your own agents." },
  { path: "/beta", title: "Join the private beta", summary: "Request beta access for your team." },
  { path: "/explain/twins", title: "Twins, explained", summary: "How a twin is built, checked and served, with uses." },
  { path: "/security", title: "Security", summary: "How credentials, data and access are protected." },
  { path: "/privacy", title: "Privacy", summary: "What this website collects." },
  { path: "/terms", title: "Terms", summary: "Terms for the website and free plans." },
];

/** Every public docs page, in sidebar order, with its markdown. */
export async function docs() {
  const all = [...(await getCollection("site")), ...(await getCollection("guide"))];
  const byId = new Map(all.map((e) => [e.id, e]));
  return sections.flatMap((s) =>
    s.pages.flatMap((p) => {
      const e = byId.get(p.slug);
      return e ? [{ section: s.title, slug: p.slug, title: noDash(e.data.title), summary: noDash(e.data.summary ?? ""), body: noDash(e.body ?? "") }] : [];
    }),
  );
}
