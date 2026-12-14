import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// The product guide (copied into ./guide by scripts/sync-guide.sh) plus pages written for the site.
const schema = z.object({
  title: z.string(),
  section: z.string().optional(),
  summary: z.string().optional(),
});

export const collections = {
  guide: defineCollection({ loader: glob({ pattern: "*.md", base: "./guide" }), schema }),
  site: defineCollection({ loader: glob({ pattern: "*.md", base: "./src/docs" }), schema }),
};
