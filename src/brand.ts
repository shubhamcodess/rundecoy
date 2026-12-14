// The only place the product name, links and contact details live. A rename is one edit here.
export const brand = {
  name: "Decoy",
  tagline: "The control plane for AI agents' tools.",
  labs: "", // e.g. "A … Labs product"; empty hides it
  github: "https://github.com/shubhamcodess/trydecoy",
  docs: "https://github.com/shubhamcodess/trydecoy#readme",
  releases: "https://github.com/shubhamcodess/trydecoy/releases",
  install: "curl -fsSL https://github.com/shubhamcodess/trydecoy/releases/latest/download/install.sh | sh",
  // The newest release; bump it when one is published (scripts/release.sh in the core repo).
  version: "v0.1.0",
  images: "ghcr.io/shubhamcodess",
  imageVersions: "https://github.com/users/shubhamcodess/packages/container/package/core",
  cal: "https://cal.com/shubham-prakash-0x6uz1", // booking link; empty hides it
  formspree: "https://formspree.io/f/xjyrrbyw", // demo form endpoint (used when leads is empty)
  leads: "", // the leads worker URL (leads/worker.js); takes precedence over formspree
} as const;
