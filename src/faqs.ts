// Shared by the FAQ section, its structured data and llms.txt.
export const faqs: [string, string][] = [
  ["Does any of our data leave our network?", "No. Decoy is self-hosted and sends no telemetry. It talks only to the tools you register, the model providers you configure and your identity provider."],
  ["Which agents work with it?", "Any agent that speaks MCP: Claude Code, Cursor, VS Code, Windsurf, the OpenAI Agents SDK and your own. HTTP APIs reach them as MCP tools."],
  ["What exactly is a twin?", "A stand-in for one of your tools, compiled from calls Decoy has recorded and checked against the real responses. A twin never calls the real tool, gives the same answers for the same seed, and flags anything the recordings don't cover."],
  ["Does it slow our agents down?", "Barely. The gateway is written in Rust and adds a few milliseconds per call. No model runs on the request path."],
  ["How do approvals work?", "A policy can hold a call until a person approves it in Slack, by email or in the console. A request nobody answers is denied."],
  ["Can we sign in with our company accounts?", "Yes. Decoy supports OIDC sign-in with providers such as Okta, Microsoft Entra ID and Google."],
  ["Is Decoy open source?", "No. It is closed source and runs on your own infrastructure. Individuals and small teams use it free."],
];
