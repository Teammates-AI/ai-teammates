---
name: launch-ai-business
description: >-
  Launch and customize an AI-Run Business website using Teammates.ai AI
  Engineer. Use when the user wants to start a new business from a brief, clone
  a reference layout into a live storefront, edit website copy, pricing, or
  interactive sections, or write ad copy drafts.
---

# Launch an AI-Run Business with AI Engineer

**Read `teammates-best-practices` first.** If you have not read `teammates-best-practices` in this conversation, load it first for workspace mode rules, teammate separation, and plain-English reply templates.

## Step 1: Confirm Workspace Mode

Call `get_workspace_live_status`.
- If the workspace is in **Existing Company** mode, stop before calling any AI-Run-only tool. Reply using the **Existing Company mode gate** template in `teammates-best-practices/references/reply-templates.md`.

## Step 2: Launch or Clone the Storefront

If the user has not described what the business sells, who it serves, or its location/language, ask for those details using the **Too broad or missing details** template before calling the tool.

Call `launch_or_clone_ai_run_business` with:
- A crisp, concrete `brief` describing the offer, target customers, location, language (English or Arabic), and any user-supplied pricing.
- Optional `reference_url` only when the user explicitly shared a reference website.

The call answers before the site is built. Say the launch has started only when `status` is `launch_started`, and never that it is done. For `launch_brief_staged`, say the brief is saved and nothing is running yet. If a launch already exists, say so. Never invent prices, discounts, or URLs not returned by the server.

- A launch is not a teammate run. Follow it with `get_workspace_live_status`, not `get_run_result`: `launch_stage` and `launch_progress_percent` say how far it is.
- `preview_url` is a preview. Say the business is live only when `live_url` is returned.
- Never call the launch tool a second time to check on a launch.
- A domain passed in `publish_custom_domain` is not connected by the call. It waits for the founder at `founder_approval_url`.

## Step 3: Iterate on Copy, Pricing, or Interactive Sections

When the user asks to change headlines, pricing, layout, calculators, or interactive stages, call `edit_website_or_interactive_stage` with the exact requested changes. Never invent prices or discounts the user did not supply.

- An edit changes the draft at `preview_url`, never the live site. Say "the draft is updated" only when `status` is `edit_applied` or `awaiting_founder_approval`; with `awaiting_founder_approval` the live change waits for the founder. For any other `status`, pass on `message` and claim no change of your own.
- If `edit_website_or_interactive_stage` answers `turn_started`, AI Engineer makes the change in its own run and nothing is done yet. Fetch the outcome with `get_run_result` and the `run_id`; what waits for the founder is in its `waiting_approvals`.
- Set `publish_live` only when the user asks to publish. It does not publish: the site goes live only after the founder approves at the `founder_approval_url` the result returns. With no such link in the result, pass on `message`.
- A price change can wait for the owner's approval (`price_change_pending`). Repeat what `message` says about a price and state no other.

## Step 4: Write Ad Copy Drafts

- Call `create_ad_pack` when the user wants ad copy drafts. It returns a draft only (`creative_draft_markdown`): no ad is launched, no ad money is spent, and nothing waits for approval. Writing the pack uses Credits: report the cost only from `credits_charged`. Paid Meta ads start only on the Ads page in Teammates, where the founder approves the full cost.
- If a call's `status` is `plan_required`, use the **Call refused** template in `teammates-best-practices/references/reply-templates.md` and stop.

The server's `ai_run_storefront_launch` prompt starts a launch from a brief. Follow only the steps whose tool is in your tool list.
