import { defineConfig } from "astro/config";

const base = process.env.SITE_BASE ?? "/";
const hidden = new Set(["distribution", "repository-layout", "local-setup", "testing", "contributing"]);

// Guide pages link to each other as `page.md`; on the site they live at /docs/page.
// Links to pages the public guide leaves out turn into plain text.
function guideLinks() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.flatMap((child) => {
      walk(child);
      const href = child.type === "element" && child.tagName === "a" ? child.properties?.href : null;
      if (typeof href !== "string" || /^[a-z]+:|^#|^\/\//.test(href)) return [child];
      if (href.startsWith("/")) {
        // Site-absolute links follow the base path (e.g. /trydecoy/ on GitHub Pages).
        child.properties.href = `${base.replace(/\/$/, "")}${href}`;
        return [child];
      }
      const m = href.match(/^(?:\.\/)?([\w-]+)\.md(#.*)?$/);
      if (!m) return [child];
      if (hidden.has(m[1])) return child.children;
      child.properties.href = `${base.replace(/\/$/, "")}/docs/${m[1]}${m[2] ?? ""}`;
      return [child];
    });
  };
  return (tree) => walk(tree);
}

// The site uses no em dashes: in guide text, "**Term** — text" becomes "Term: text", other
// " — " asides become commas, and a lone "—" (an empty table cell) becomes "None".
function noEmDash() {
  const walk = (node) => {
    node.children?.forEach((child, i) => {
      if (child.type === "text" && child.value.includes("—")) {
        const prev = node.children[i - 1];
        let v = child.value;
        if (v.trim() === "—") v = v.replace("—", "None");
        if (prev?.type === "element" && prev.tagName === "strong") v = v.replace(/^\s*—\s*/, ": ");
        child.value = v.replace(/\s*—\s*/g, ", ");
      } else if (child.type === "element" && child.tagName !== "code" && child.tagName !== "pre") walk(child);
    });
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  // The public address; sitemap, canonical links and llms.txt use it. Set SITE_URL when deploying.
  site: process.env.SITE_URL ?? "http://localhost:4321",
  base,
  server: { port: 4321 },
  devToolbar: { enabled: false },
  markdown: {
    rehypePlugins: [guideLinks, noEmDash],
    // Mermaid blocks stay plain so the docs page can draw them as diagrams.
    syntaxHighlight: { type: "shiki", excludeLangs: ["mermaid"] },
    shikiConfig: { themes: { light: "github-light", dark: "github-dark-dimmed" }, wrap: false },
  },
});
