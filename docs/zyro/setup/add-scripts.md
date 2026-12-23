---
title: Add scripts and tags
summary: Zyro is closed; its sites moved to Hostinger AI Builder, where custom code goes under More → Integrations.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.hostinger.com/support/6445594-hostinger-ai-builder-manual-mode-how-to-integrate-custom-code/
    quotes:
      - "Within the builder, go to More (ellipsis button ⋯) → Integrations"
      - "Paste the code into the Custom code field"
      - "Just make sure to paste one snippet of code below another"
      - "Finally, save the changes and update your website."
      - "Snippets are auto-placed based on tag type"
      - "tags go to the end of <body>"
      - "Add the data-render-head attribute to a <script> tag if it needs to load from <head> specifically."
      - "Changes made by custom code are visible in the website's preview mode and online, not within the editor."
      - "use Ctrl+F / Cmd+F to search for a keyword from your snippet"
      - "remove all snippets, republish, then re-add them one by one to find the culprit"
  - url: https://www.hostinger.com/support/6463270-hostinger-ai-builder-manual-mode-how-to-add-integrations/
    quotes:
      - "The in-built integrations include the following"
      - "Hotjar is a product experience insights tool"
      - "Meta Pixel is an analytics tool"
      - "Google Tag Manager allows you to add and update your own tags"
      - "Google Tag lets you use a single tag across your entire website"
  - url: https://www.hostinger.com/support/6463152-website-builder-how-to-embed-custom-code
    quotes:
      - "This is the code that goes to the <body> of your website."
      - "Within the builder, open the Add elements panel on the left"
      - "Drag and drop the embed code element to the desired place on your page"
      - "Click on Enter code, insert your code, and click on Embed code"
      - "Finally, update your website for the changes to reflect online."
  - url: https://www.hostinger.com/support/8596186-zyro-user-migration-to-hostinger/
    quotes:
      - "Once your account is migrated to Hostinger, you won't be able to use Zyro anymore."
  - url: https://www.websiteplanet.com/website-builders/zyro/
    quotes:
      - "Zyro's toolkit includes essentials like Google Analytics and Google Tag Manager, along with built-in support for Facebook Pixel"
  - url: https://www.hostinger.com/support/6491116-hostinger-ai-builder-manual-mode-how-to-add-a-cookie-banner/
    quotes:
      - "If no consent is given, or the banner is not enabled, no tracking is loaded by default."
  - url: https://www.hostinger.com/support/hostinger-ai-builder-how-to-add-google-tags-google-analytics-google-tag-manager-and-meta-pixel-in-agentic-mode/
    quotes:
      - "Agentic mode has no separate integrations settings for these tools, unlike manual mode, so each tool is added with a prompt"
      - "Each request uses Hostinger Credits"
order: 1
---

Zyro no longer exists, and its moved sites are edited at Hostinger.[^4] The steps below are for the drag-and-drop editor in Hostinger AI Builder, which Hostinger calls manual mode. Its migration article does not say which mode moved sites open in. If yours opens as an AI chat ("agentic mode") there is no Integrations screen for tracking tools, and you add a tag by asking for it, which uses Hostinger Credits.[^7]

1. In the builder, open **More** (the ⋯ button) **→ Integrations**.[^1]
2. Paste the code in **Custom code**, below anything already there:[^1]

   ```html
   <script data-render-head async src="https://example.com/tag.js"></script>
   ```

3. Save, then update the website.[^1]

## Where the code ends up

There is one field, and the builder sorts what you paste:[^1]

| Tag | Placed in |
|---|---|
| `<meta>`, `<link>`, `<style>` | `<head>` |
| `<script>`, `<noscript>`, `<iframe>` | End of `<body>` |
| `<script data-render-head>` | `<head>` |

Leave out `data-render-head` and a script that must run early, such as a consent banner, waits until the end of the page.

For code in a fixed place on one page, open **Add elements**, drag the embed code element onto the page, choose **Enter code**, paste, and choose **Embed code**. Then update the website.[^3]

## Check the built-in fields first

Google Analytics, Google Tag Manager, Google Tag, Meta Pixel and Hotjar have their own fields on the same Integrations screen.[^2] Zyro supported Google Analytics, Google Tag Manager and Facebook Pixel too, according to Website Planet's review,[^5] so an old site may already hold an ID. Look before pasting a tag, or it loads twice.

The built-in fields also obey the builder's cookie banner. With the banner off, they load no tracking at all.[^6] [Events not firing](doc:zyro/troubleshoot/events-not-firing) explains what to do about it.

## Check that it works

Custom code runs in preview and on the live site, not in the editor. After updating, open the live site, inspect the page and search for `tag.js`. If the site breaks, remove every snippet, update, and add them back one at a time.[^1]
