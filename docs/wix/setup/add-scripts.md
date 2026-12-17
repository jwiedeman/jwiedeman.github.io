---
title: Add scripts and tags
summary: Paste third-party code at Settings → Custom Code; Google, Meta and TikTok tags go through Marketing Integrations instead.
status: reviewed
checked: 2026-12-16
sources:
  - https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
  - https://dev.wix.com/docs/overview/site-features-tools/about-frontend-security
  - https://dev.wix.com/docs/api-reference/business-management/custom-embeds/introduction
  - https://dev.wix.com/docs/api-reference/business-management/marketing/skills/add-tracking-codes-and-third-party-scripts
order: 1
---

Wix has two places for outside code, and which one you need depends on the tool.

| What you are adding | Where it goes |
|---|---|
| Google Analytics, Google Tag Manager, Google Ads, Meta Pixel, TikTok, Yandex Metrica | Marketing Integrations in the site dashboard. You enter an ID, not code. |
| Anything else: chat, heatmaps, consent banners, verification tags | [[fact:wix#custom_code_path]] |

Wix's developer documentation says that tracking scripts for Google Analytics, Google Tag Manager, and the Facebook and TikTok pixels do not work through custom code. A separate Wix API guide does use a custom embed for them on free sites. Treat the integration as the supported route.

## Add code to the whole site

The site must be published and have a connected domain before you can add custom code.

1. In the site dashboard, open [[fact:wix#custom_code_path]].
2. Add a snippet and paste the code:

   ```html
   <script async src="https://example.com/tag.js"></script>
   ```

3. Choose the pages: all pages, or specific ones. "All pages" includes pages you create later.
4. Choose the placement: head, start of body, or end of body.
5. Choose the loading behavior and the consent category (both below), then apply it.

The same page exists for Wix Editor, Wix Studio, Studio Two and Harmony sites. Harmony has no site code, so custom code is one of the few ways to extend those sites.

## Load once, or on every page

Moving between pages on a Wix site does not reload the document. **Load once**, the default, runs the snippet on the first page of the visit only. The other option runs it again at each navigation.

- A tag that watches the URL by itself should load once. Loading it repeatedly can count each page twice.
- A tag that only acts when its script runs will miss every page after the first unless you reload it or call it yourself.

## The consent category decides whether it runs

Code marked essential always loads. Functional, analytics, advertising and third-party-data code loads after the page, and only if the visitor's consent allows it. With no cookie banner on the site, the default policy allows everything. Do not mark a tracker essential to make it fire: that bypasses the visitor's choice.

## What custom code cannot do

- It cannot call Wix APIs or read store, booking or form data. For that, use site code and [trackEvent](doc:wix/reference/events).
- Class names and element IDs are generated and can change when the site is republished, so do not build triggers on them.
- `window.fetch` and `XMLHttpRequest` cannot be replaced. Tools that wrap them to record network traffic will not see any.
- Wix's own cookies cannot be read. Same-domain iframes are sandboxed, and setting `srcdoc` throws an error.
- `String`, `Object`, `JSON`, `URL`, `addEventListener` and other built-ins are locked. Older libraries that patch them throw errors in the console.

## Check that it works

Custom code never runs in the editor. Publish, open the live domain in a private window, and look for `tag.js` in the Network panel. Accept the cookie banner if there is one, then click to a second page and check that the tool records it. A console error about a read-only or locked object means the snippet is hitting the restrictions above, and its vendor has to fix it.
