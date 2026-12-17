---
title: Add scripts and tags
summary: Zyro is closed; its sites moved to Hostinger AI Builder, where custom code goes under More → Integrations.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.hostinger.com/support/6445594-hostinger-ai-builder-manual-mode-how-to-integrate-custom-code/
  - https://www.hostinger.com/support/6463270-hostinger-ai-builder-manual-mode-how-to-add-integrations/
  - https://www.hostinger.com/support/6463152-website-builder-how-to-embed-custom-code
  - https://www.hostinger.com/support/8596186-zyro-user-migration-to-hostinger/
order: 1
---

Zyro no longer exists. Sites with an active plan were moved to Hostinger, so a "Zyro site" today is edited in Hostinger AI Builder. The steps below are for that product, in what Hostinger calls manual mode.

1. In the builder, open **More** (the ⋯ button) **→ Integrations**.
2. Paste the code in **Custom code**, below anything already there:

   ```html
   <script data-render-head async src="https://example.com/tag.js"></script>
   ```

3. Save, then update the website.

## Where the code ends up

There is one field, and the builder sorts what you paste:

| Tag | Placed in |
|---|---|
| `<meta>`, `<link>`, `<style>` | `<head>` |
| `<script>`, `<noscript>`, `<iframe>` | End of `<body>` |
| `<script data-render-head>` | `<head>` |

Leave out `data-render-head` and a script that must run early, such as a consent banner, runs last.

For code in a fixed place on one page, use **Add elements → Embed code**.

Google Analytics, Google Tag Manager, Meta Pixel and Hotjar have their own fields on the same Integrations screen. Check those before pasting a tag, or it loads twice.

## Check that it works

Custom code runs in preview and on the live site, not in the editor. After updating, open the live site, inspect the page and search for `tag.js`. If the site breaks, remove every snippet, update, and add them back one at a time.
