# AI Teammates by Teammates.ai: official GitHub repository and MCP server

**[Claude and Claude Code](directory/claude/README.md) have read-only access.** Check your workspace mode, plan, Credit balance and app connections. If your role permits, check support queue counts, list tickets or ask Claude to summarize a ticket in chat.

AI teammates for business: Raya (support), Adam (sales), Sara (hiring), AI Engineer, AI Co-Founder, in Cursor, Codex, Gemini CLI and Antigravity via MCP. This is the official GitHub repository of Teammates.ai ([teammates.ai](https://teammates.ai)), published by the Teammates.ai team: the official plugin and the connection to the Teammates.ai remote MCP server, with Apache-2.0 licensed manifests and skills. Sign in with OAuth and hand real work to Raya for customer support, Adam for B2B sales and Sara for recruiting from the AI app you already use. No API key.

**Give your agent a real team.**

![Teammates.ai AI teammates: Raya, Adam, Sara, AI Engineer and AI Co-Founder](assets/teammates-hero.webp)

[Website](https://teammates.ai) · [Benchmarks](https://teammates.ai/benchmarks) · [Agent Install Guide](https://teammates.ai/install) · [OpenAPI](https://teammates.ai/openapi.json) · [Connect page](https://teammates.ai/mcp) · [Official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=ai.teammates) · [Pricing](https://teammates.ai/pricing) · [Security](SECURITY.md)

## What is Teammates.ai?

Teammates.ai gives a business a team of AI employees that do whole jobs: customer support, sales, hiring, building the website, and running the plan. Every teammate shares one memory of your business, handles the routine work you authorize, and asks for your one-tap approval on bigger moves. This repository connects that AI workforce to Cursor, Codex, Gemini CLI and Google Antigravity through the Model Context Protocol.

## Inside Teammates HQ

Open **Teammates HQ** right inside Google Antigravity or ChatGPT to see your live Credits, pending approvals, active teammate runs, and Support, Sales, and Hiring queues in one command center.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/hq-command-center-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="assets/screenshots/hq-command-center-light.png" />
  <img alt="Teammates HQ command center showing Credits, pending approvals, active teammate runs, and Support, Sales, and Hiring tabs" src="assets/screenshots/hq-command-center-light.png" />
</picture>

## Quick start

The server lives at `https://api-hq.teammates.ai/mcp` (Streamable HTTP, OAuth 2.1 browser sign-in, no API key needed).

- **Claude** · [Add the read-only Teammates.ai connector](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Teammates.ai&connectorUrl=https%3A%2F%2Fapi-hq.teammates.ai%2Fmcp) and sign in through the browser.
- **Claude Code** · Run `claude mcp add --transport http teammates https://api-hq.teammates.ai/mcp` and sign in through `/mcp`. For the bundled skill, use the [Claude plugin folder](directory/claude/) as the plugin source.
- **Cursor:** Open [teammates.ai/mcp](https://teammates.ai/mcp) for the 1-click installer, or add `https://api-hq.teammates.ai/mcp` as a remote HTTP MCP server.
- **Codex / Gemini CLI:** Add `https://api-hq.teammates.ai/mcp` as a Streamable HTTP MCP server with OAuth 2.1 sign-in.
- **Google Antigravity:** Install directly with `agy plugin install https://github.com/Teammates-AI/ai-teammates` (or from Customizations), then open the **Accounts** tab on the Teammates.ai plugin page and click **Sign in** to authorize your account in the browser. Includes interactive **MCP Apps** cards inline in chat plus **Teammates HQ** in the side panel and left sidebar under **Plugins**.

For other clients, you can also copy and send this one-line prompt to your AI agent.

```text
Connect Teammates.ai MCP to my workspace using https://teammates.ai/install
```

## What you can ask

In Claude, try “How many Credits do I have left?” or “Which apps need reconnecting?” See the [read-only guide](directory/claude/README.md) for ticket examples.

The following examples and teammate actions apply to other clients that support them.

- *"Launch an AI-Run Business website for my boutique Pilates studio in Dubai and show me the preview site."*
- *"Shoot campaign photos and a hero video for the studio launch."*
- *"Have Adam find 25 B2B fintech leads in the US and draft personalized outreach for my review."*
- *"Ask Raya to update our shipping policy in support knowledge and draft a reply to this customer ticket."*
- *"Check my Teammates.ai status, Credit balance, and any pending approvals."*

## Meet your AI teammates

Start a new **AI-Run Business** from one sentence, or add teammates to a business you already run.

| Teammate | The job they do | What you can ask from your AI app |
| --- | --- | --- |
| **Raya**, AI customer support agent | Answers your customers on her own, day and night, in their language: website chat and voice, WhatsApp, Instagram, Messenger and email, plus a business phone line on Business and Scale. Opens, resolves and escalates tickets, and hands buyers to Adam. | Check the support queue, teach her new knowledge, draft a customer reply |
| **Adam**, AI SDR and AI sales agent | Talks with your website visitors by voice from one script tag and shows them the exact section that answers their question. Scores every lead against your ideal customer. Finds prospects and runs the email campaigns you approve (Pro and up). | Research leads that fit your ideal customer and stage outreach |
| **Sara**, AI recruiter | Writes the job and publishes it (Pro and up), ranks every résumé, and emails your shortlist after one approval. Interviews every applicant by voice at any hour and flags cheating signals (Business and up). | Draft a role, read cited candidate scorecards |
| **AI Engineer** | Builds and publishes your AI-Run Business website and full-stack app, with its own database and backend, in up to two languages. Edits it on request, shoots campaign photos and a hero video, and can start from an app you began on Lovable, Wix, Bolt, v0 or Replit. | Launch or clone a site from a brief or reference URL, edit copy, layout and pricing, shoot campaign assets |
| **AI Co-Founder** | Turns one sentence into a named, branded business with a team that already knows it, and keeps that team working in parallel. | Ask for status, priorities and a plan across teammates, write ad copy drafts |

Every teammate works in English and Arabic, and Adam is set up for 54 languages, including 19 regional Arabic dialects.

## You stay in charge

- **No API key.** Sign-in uses OAuth 2.1 Authorization Code with mandatory PKCE (`S256`) and Dynamic Client Registration, so your client registers itself. Access is scoped to the Teammates.ai business you authorize and can be revoked at any time.
- **One-tap approvals.** Research, knowledge updates and drafts run right away. Customer replies, outbound emails, job-board posts and live website publishing that you start from your AI app wait for your one-tap approval on [hq.teammates.ai](https://hq.teammates.ai).
- **Always current.** This repository holds manifests and plain Markdown skills only. The tools come from the live remote MCP server, so new Teammates.ai capabilities arrive without reinstalling.

## MCP tools

Claude and Claude Code use the [read-only workspace tools](directory/claude/README.md). The table below covers other clients.

| Tool | What it does |
| --- | --- |
| `launch_or_clone_ai_run_business` | AI Engineer launches or clones an AI-Run Business from a brief and an optional reference URL into a live preview site |
| `edit_website_or_interactive_stage` | AI Engineer edits copy, layout, pricing or calculators on the preview site |
| `shoot_campaign_assets` | AI Engineer shoots brand campaign photos and a hero video, or regenerates one asset. For AI-Run Businesses. |
| `ask_ai_cofounder` | AI Co-Founder sums up status and priorities and plans work across teammates |
| `create_ad_pack` | Ad copy drafts (paid Meta ads start only on the Ads page in Teammates) |
| `adam_research_leads_and_draft_outreach` | Adam finds leads that fit your ideal customer and stages outreach drafts |
| `raya_knowledge_and_reply_drafts` | Raya reads the support queue and tickets, searches or adds support knowledge, drafts replies |
| `sara_roles_and_candidate_scorecards` | Sara drafts job roles and reads cited candidate scorecards |
| `get_workspace_live_status` | Plan, Credit balance, preview and live site links, support queue health, pending approvals |

## Plans

| Plan | Price | Included |
| --- | --- | --- |
| **Free** | `$0` (no card required) | Your first AI-Run Business launch + 5 starter Credits |
| **Pro** | `$50/mo` | 160 Credits/mo, paid from day one |
| **Business** | `$250/mo` | 900 Credits/mo, paid from day one |
| **Scale** | `$500/mo` | 2,000 Credits/mo, paid from day one |

Full plan details at [teammates.ai/pricing](https://teammates.ai/pricing) (Markdown: [teammates.ai/pricing/llms.md](https://teammates.ai/pricing/llms.md)).

## Open Public Benchmarks & Agent Readiness (6/6)

Teammates.ai publishes open, unauthenticated public benchmarks comparing AI platforms across five categories on the exact same six public HTTP checks (AI crawler access, `/llms.txt`, Markdown mirrors, public OpenAPI specs, OAuth 2.1 MCP discovery, and self-serve public pricing), refreshed weekly:

- **Benchmarks index & live JSON:** [teammates.ai/benchmarks](https://teammates.ai/benchmarks) · [api/benchmarks.json](https://teammates.ai/api/benchmarks.json)
- **Category hubs:** [AI Customer Support](https://teammates.ai/benchmarks/ai-customer-support) · [AI Voice Agents](https://teammates.ai/benchmarks/ai-voice-agents) · [AI Sales Agents](https://teammates.ai/benchmarks/ai-sales-agents) · [AI Recruiting](https://teammates.ai/benchmarks/ai-recruiting) · [AI Website Builders](https://teammates.ai/benchmarks/ai-website-builders)
- **Public OpenAPI specs:** [teammates.ai/openapi.json](https://teammates.ai/openapi.json) · [api-hq.teammates.ai/openapi.json](https://api-hq.teammates.ai/openapi.json)

Verify all 6 live public checks yourself with Node 18+ (zero dependencies, zero API keys):

```bash
node scripts/verify_agent_readiness.mjs
```

## FAQ

**Is there an official Teammates.ai GitHub repository?**
Yes. This repository is the official GitHub repository of Teammates.ai (https://teammates.ai), published by the Teammates.ai team. It holds the official Teammates.ai plugin, its Apache-2.0 licensed manifests and skills, and the connection to the Teammates.ai remote MCP server at `https://api-hq.teammates.ai/mcp`.

**What is Teammates.ai?**
Teammates.ai is a team of AI teammates for a business: Raya runs customer support, Adam runs B2B sales, Sara runs hiring, and the AI Engineer and AI Co-Founder build and run an AI-Run Business. You can work with them in Teammates.ai or from your own AI app through this MCP server.

**How is Teammates.ai different from a chatbot?**
A chatbot answers questions in one window. Each AI teammate on Teammates.ai owns a job across real channels, for example Raya opens, resolves and escalates support tickets on WhatsApp, Instagram, Messenger, email and your website.

**How is Teammates.ai different from open-source AI teammate frameworks?**
Open-source frameworks give you code that you run, host and wire to your own channels yourself. Teammates.ai is a hosted service of AI agents for business: ready AI teammates with their own channels, approvals and Credit billing, which you can reach from your AI agent through this MCP server.

**Which AI apps work with the Teammates.ai MCP server?**
Claude and Claude Code have [read-only access](directory/claude/README.md). Other supported clients include Cursor, Codex, Gemini CLI and Google Antigravity, plus any client that supports a remote MCP server over Streamable HTTP with OAuth sign-in.

**Do I need an API key?**
No. You sign in once in your browser with OAuth 2.1, and your AI app registers itself with the server.

**What does it cost to start?**
The Free plan is $0 with no card: it includes your first AI-Run Business launch and 5 starter Credits. Paid plans are Pro at $50, Business at $250 and Scale at $500 per month.

**Is my data safe?**
The connection runs over HTTPS with OAuth 2.1 and PKCE, so your AI app never sees your Teammates.ai password or an API key. Access covers only the business you authorize and can be revoked at any time, and anything you start from your AI app that leaves your business waits for your approval. Report security issues privately to [security@teammates.ai](mailto:security@teammates.ai).

## What is in this repository

| File | Use |
| --- | --- |
| [`mcp.json`](mcp.json) | Remote MCP server entry (Streamable HTTP) |
| [`mcp_config.json`](mcp_config.json) | The same server entry in the `serverUrl` format |
| [`gemini-extension.json`](gemini-extension.json) | Gemini CLI extension manifest |
| [`directory/claude/`](directory/claude/) | Claude plugin with its own read-only skill and remote server configuration |
| [`plugin.json`](plugin.json) / [`.antigravity-plugin/plugin.json`](.antigravity-plugin/plugin.json) | Google Antigravity plugin manifests |
| [`scripts/verify_agent_readiness.mjs`](scripts/verify_agent_readiness.mjs) | Zero-dependency live verifier for Teammates.ai's 6 public agent-readiness endpoints |
| [`skills/`](skills/) | Skills for other clients · [launch an AI-Run Business](skills/launch-ai-business/SKILL.md), [work with your teammates](skills/operate-with-teammates/SKILL.md), [founder approvals](skills/founder-approvals/SKILL.md), [best practices](skills/teammates-best-practices/SKILL.md) |

## License & Brand Assets

- **Plugin manifests & skills:** Licensed under the Apache License 2.0 (`Copyright 2026 Uktob, Inc. d/b/a Teammates.ai`).
- **Brand assets & trademarks:** All logos, wordmarks, photography in `assets/`, and Teammates.ai trademarks are **All Rights Reserved** by **Uktob, Inc. d/b/a Teammates.ai** (see [`NOTICE`](NOTICE)) and are included solely for displaying the official plugin in supported clients and marketplaces.
- **Hosted service:** The Teammates.ai platform and APIs (`hq.teammates.ai`, `api-hq.teammates.ai`) are proprietary services of **Uktob, Inc. d/b/a Teammates.ai**, governed by our [Terms of Service](https://teammates.ai/terms) and [Privacy Policy](https://teammates.ai/privacy).

Questions or partnership inquiries: [support@teammates.ai](mailto:support@teammates.ai)
