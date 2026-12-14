import sidebar from "../../guide/_sidebar.json";

// A lighter public guide: internal sections and pages are left out, and links to them become plain text.
const hiddenSections = new Set(["Develop"]);
const hiddenPages = new Set(["distribution.md", "repository-layout.md", "local-setup.md", "testing.md", "contributing.md"]);

export const slugOf = (path: string) => path.replace(/\.md$/, "");

export const sections = [
  {
    title: "Get started",
    pages: [
      { title: "Install on your server", slug: "install" },
      { title: "Run the Docker images yourself", slug: "docker-images" },
    ],
  },
  ...sidebar
    .filter((s) => !hiddenSections.has(s.title))
    .map((s) => ({
      title: s.title,
      pages: s.pages.filter((p) => !hiddenPages.has(p.path)).map((p) => ({ title: p.title, slug: slugOf(p.path) })),
    })),
].reduce<{ title: string; pages: { title: string; slug: string }[] }[]>((acc, s) => {
  const same = acc.find((a) => a.title === s.title);
  if (same) same.pages.push(...s.pages);
  else acc.push(s);
  return acc;
}, []);

export const visible = new Set(sections.flatMap((s) => s.pages.map((p) => p.slug)));
