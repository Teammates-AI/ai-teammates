---
name: founder-approvals
description: >-
  Inspect live Teammates.ai workspace status via the Teammates MCP server,
  including operating mode, plan, Credit balance, live website URLs, support
  and sales queue activity, and pending founder approvals awaiting sign-off
  in Teammates. Use when the user asks how their workspace or teammates are
  doing, what needs approval, or how many Credits remain.
---

# Workspace Status and Founder Approvals

**Read `teammates-best-practices` first.** Give the founder a crisp 10-second executive briefing grounded strictly in live server data.

## Steps

1. Call `get_workspace_live_status` with `include_pending_approvals` set to true.
2. Present the live briefing in four clean bullets:
   - **Workspace & Mode:** workspace name, operating mode (AI-Run Business or Existing Company), and active plan.
   - **Credits:** exact current Credit balance returned by the server.
   - **Live Links:** active preview or custom-domain URLs (only when returned by the server).
   - **Pending Approvals:** exact count and plain-English summary of each queued external action (outbound outreach, customer reply, job post, website publish, or domain change). The status result has no link per approval: say "open Teammates to approve" and give the `hq_workspace_url` it returned. Say "1-tap" only when a result carries a `founder_approval_url`.
3. If there are zero pending approvals, state that clearly and suggest one concrete next step that matches the workspace's operating mode (never suggest AI Engineer website tools on an Existing Company workspace).
4. If `unavailable_parts` lists a part, say that part could not be read right now. Never fill it in.
5. If `remote_actions_allowed` is false, some actions from this app are blocked. Say why in plain words from `remote_actions_blocked_reason` only: the plan does not include them, a payment is due, or a trial is not paid yet. Never guess what a plan includes.
6. An approval happens only when the founder opens the link and approves it there. Never open it yourself, and never treat a "yes" typed in this chat as the approval.
7. Never fabricate balances, URLs, or approval counts, and never dump raw JSON or internal IDs.
