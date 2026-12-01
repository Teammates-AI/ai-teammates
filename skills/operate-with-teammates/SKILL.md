---
name: operate-with-teammates
description: >-
  Check live operations or delegate work to Teammates.ai autonomous teammates
  via the Teammates MCP server. Use whenever the user asks what is happening in
  their support queue, customer inbox, or tickets (Raya), what sales outreach or
  B2B leads are running (Adam), what hiring roles or candidates are active
  (Sara), ad packs, or executive status and priorities (AI Co-Founder) across
  both AI-Run Business and Existing Company workspaces.
---

# Operate Your Business with AI Teammates

**Read `teammates-best-practices` first.** Keep every teammate separate in identity and job, and format every external draft using the plain-English templates in `teammates-best-practices/references/reply-templates.md`.

## Choosing the Right Teammate

1. **Strategy, weekly priorities, or cross-teammate synthesis (AI Co-Founder):** call `ask_ai_cofounder`.
2. **B2B lead discovery and outbound outreach drafts (Adam, AI Sales):** call `adam_research_leads_and_draft_outreach`.
   - Put the target ICP and geography in `icp_query` and the message angle in `value_proposition`.
   - Present discovered leads and drafts clearly. Never say outreach was sent: no result shows a send (see Start, Then Fetch).
3. **Live support queue, ticket inspection, knowledge search, updates, or reply drafting (Raya, AI Support):** call `raya_knowledge_and_reply_drafts`.
   - Put the ask in `request`: inspect open tickets and escalated items, query or update authoritative company knowledge, or draft a grounded customer reply. Put a customer's message, word for word, in `customer_message`.
   - For a quick read-only look at queue health, `get_workspace_live_status` returns `support_queue`.
   - Customer sends follow the approval rules the founder set. Anything that waits is listed in `waiting_approvals` from `get_run_result`.
4. **Recruiting roles and cited candidate evaluation (Sara, AI Recruiter):** call `sara_roles_and_candidate_scorecards`.
   - Use for drafting role specs or summarizing cited candidate scorecards.
   - Never say a role is posted on a job board: no result shows that. Job-board posts that wait for the founder are listed in `waiting_approvals` from `get_run_result`.
5. **Ad copy drafts (AI Co-Founder):** call `create_ad_pack`.
   - Present the generated ad drafts (`creative_draft_markdown`) as drafts. No ad is launched, no ad money is spent, and nothing waits for approval: paid Meta ads start only on the Ads page in Teammates. Writing the pack uses Credits: report the cost only from `credits_charged`.
6. **Any other teammate by name, including ones the founder made:** call `ask_teammate` with the name in `teammate` and the ask in `request`.

## Start, Then Fetch

Items 1 to 4 and 6 (`ask_ai_cofounder` to `ask_teammate`) start a real run of that teammate and answer at once. Only when `status` is `turn_started` does the teammate have the request, and nothing is done yet; for any other `status`, pass on `message`. Fetch the outcome with `get_run_result` and the `run_id`:

- `reply` is the teammate's own answer. `saved_items` lists the drafts, leads, roles, tasks and files the run saved, and `tools_used` counts its tool calls by outcome: neither shows a send, so say what was drafted and that what went out shows in Teammates. If `unconfirmed_items` is above zero, say that part could not be confirmed.
- `waiting_approvals` is what waits for the founder: give each `founder_approval_url`. Nothing in that list has happened yet.
- `unkept_followups` are follow-ups that cannot run from this chat. Tell the user to ask for them again in Teammates.
- A run reports no cost. It is billed in Teammates like any chat with that teammate, so give no number.

## A Weekly Growth Routine

The server's `weekly_growth_sprint` prompt runs, in order, the steps the plan includes: `get_workspace_live_status`, then `adam_research_leads_and_draft_outreach`, then `create_ad_pack`. Read each result before the next step.

## Output Standard

- Lead with the outcome in plain everyday English (or natural Arabic if the user writes in Arabic).
- Never claim one teammate performed another teammate's job.
- Distinguish clearly between **completed internal work** and **external actions waiting for the founder's approval in Teammates**.
