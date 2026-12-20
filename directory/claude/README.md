# Teammates.ai for Claude

Check your workspace mode, plan and Credit balance. See which apps need reconnecting. If your role allows access to support tickets, you can also check queue counts, list tickets and ask Claude to summarize a specific ticket in the chat.

## Get started

You need a Teammates.ai account and access to a workspace. Connect Teammates.ai in Claude, sign in through the browser and authorize the workspace you want to check. Keep your credentials out of the chat.

Try asking Claude one of these questions.

- “Which plan am I on, and how many Credits do I have left?”
- “Which of my connected apps need attention?”
- “List my open support tickets with their references and status.”
- “Summarize the issue in the second ticket on that list.”

## What the plugin can access

This plugin is read-only. It contains one skill and connects to the [Teammates.ai server](https://api-hq.teammates.ai/mcp) over HTTPS using OAuth. Claude sends the requested lookup and any necessary parameters, such as a ticket reference. Teammates.ai returns workspace details, app connection status or support records your role allows you to read. Ticket text may contain personal information.

Claude summarizes the results in your conversation. The plugin runs no local scripts and cannot change records or contact anyone.

[Help](https://teammates.ai/help) · [Privacy policy](https://teammates.ai/legal/privacy-policy) · [Terms](https://teammates.ai/legal/terms)
