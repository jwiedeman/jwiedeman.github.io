---
title: Add scripts and tags
summary: Paste third-party code at Settings → Custom Code; Google, Meta and TikTok tags go through Marketing Integrations instead.
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
    quotes:
      - "You add custom code from the site dashboard under Settings > Custom Code."
      - "To add custom code, the site must be published and have a connected domain."
      - "Tracking scripts for Google Analytics, Google Tag Manager, and Facebook and TikTok pixels don't work through custom code. Connect these to a site using marketing integrations instead."
      - "Options include the <head> tag, the start of the <body> tag, or the end of the <body> tag."
      - "Whether the snippet loads on all pages or only on specific pages."
      - "Whether the snippet loads once per visit or on every page the visitor opens."
      - "Custom code can't interact with Wix page elements, data collections, backend methods, or business solutions"
      - "Wix generates class names and element IDs dynamically."
      - "Custom code doesn't take effect in the editor and only runs on the published site."
      - "Dashboard custom code is available on Studio Two, Wix Studio, Wix Editor, and Wix Harmony sites."
      - "each have a field for a verification meta tag in the site dashboard, under Settings > SEO & GEO > Site Verification"
  - url: https://dev.wix.com/docs/overview/site-features-tools/about-frontend-security
    quotes:
      - "If your code attempts to redefine window.fetch or XMLHttpRequest with a custom implementation, the reassignment has no effect."
      - "Code that attempts to read or write Wix internal cookies or security cookies fails silently."
      - "iframes opened on the same domain as the site, or without a specified domain, are automatically sandboxed."
      - "Attempts to set srcdoc on an iframe result in an error."
      - "Wix locks the following objects and their prototypes to prevent overwriting"
      - "setTimeout and setInterval don't accept a string as their first argument."
      - "on Studio Two, Wix Studio, and Wix Editor. That includes custom code, site code, and code from installed apps."
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/skills/add-tracking-codes-and-third-party-scripts
    quotes:
      - "Marketing Tags: a tracking ID for a supported service, shown under Marketing Integrations."
      - "A tracking ID for Google Analytics (G-…), Google Tag Manager (GTM-…), Google Ads (AW-…), Meta Pixel, TikTok Pixel or Yandex Metrica, on a premium site"
      - "A custom embed with the service's snippet (Step 3b). Marketing Tags answers 428 NOT_A_PREMIUM_SITE on a free site."
      - "the code runs on every page, including pages added later"
      - "Up to 15,000 characters."
      - "Default true: loaded once per visit, not on every page change."
      - "After the page, if the visitor's consent allows it"
      - "With no cookie banner on the site, it allows every category, and all enabled code loads."
      - "that category loads whatever the visitor chose"
  - url: https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/about-mpa-architecture
    quotes:
      - "MPA architecture is gradually replacing Single-Page Application (SPA) architecture across Wix sites."
      - "the browser loads a new HTML document for each page"
      - "?experiments=specs.thunderbolt.forceMpaNavigation"
      - "This forces MPA navigation even on sites that normally use SPA mode."
order: 1
---

Wix has two places for outside code, and which one you need depends on the tool.

| What you are adding | Where it goes |
|---|---|
| Google Analytics, Google Tag Manager, Google Ads, Meta Pixel, TikTok, Yandex Metrica | **Marketing Integrations** in the site dashboard. You enter an ID, not code.[^3] |
| A verification tag for Google Search Console, Bing, Pinterest, Yandex or Naver | **Settings → SEO & GEO → Site Verification** [^1] |
| Anything else: chat, heatmaps, consent banners | **[[fact:wix#custom_code_path]]** [^1] |

Wix's documentation says that tracking scripts for Google Analytics, Google Tag Manager, and the Facebook and TikTok pixels do not work through custom code.[^1] A separate Wix API guide does use a custom embed for them on free sites, where the integration is refused.[^3] Treat the integration as the supported route.

## Add code to the whole site

The site must be published and have a connected domain first.[^1]

1. In the site dashboard, open **[[fact:wix#custom_code_path]]**.[^1]
2. Add a snippet and paste the code:

   ```html
   <script async src="https://example.com/tag.js"></script>
   ```

3. Choose all pages or specific ones.[^1] Code for all pages also runs on pages you add later.[^3]
4. Choose the placement: head, start of body, or end of body.[^1]
5. Choose the loading behavior and the consent category (both below), then apply it.

The page is the same for Wix Editor, Wix Studio, Studio Two and Harmony sites.[^1] Through Wix's API one snippet can hold 15,000 characters.[^3] Load anything longer from a file.

## Load once, or on every page

A snippet can load once per visit or on every page the visitor opens.[^1] Wix's API defaults to once.[^3] What that means depends on how the site changes pages, and Wix runs two systems. Some sites swap the content without loading a new document. Wix is gradually replacing those with sites where each page is a new document.[^4]

To see which you have, run `window.test = 1` in the browser console, click a menu link and type `window.test`. If it is still 1, the document did not reload.

- **No reload, and the tag watches the address by itself:** load once. Loading it on every page can count each page twice.
- **No reload, and the tag acts only when its script runs:** load on every page, or it misses every page after the first.
- **Reload:** each page starts fresh, so data your script keeps in memory is lost.

A site can move from one system to the other without an edit of yours. To see how your tags would behave, add `?experiments=specs.thunderbolt.forceMpaNavigation` to the address, which forces the new system.[^4]

## The consent category decides whether it runs

Code marked essential always loads. Functional, analytics, advertising and third-party-data code loads after the page, and only if the visitor's consent allows it. With no cookie banner on the site, everything is allowed.[^3] Do not mark a tracker essential to make it fire: that bypasses the visitor's choice.

## What custom code cannot do

- It cannot call Wix APIs or read store, booking or pricing plan data.[^1] For that, use [`trackEvent`](doc:wix/reference/events#send-an-event-yourself).
- Class names and element IDs are generated and can change when the site is republished,[^1] so do not build triggers on them.

The rest applies to site code and installed apps too. Wix documents it for Studio Two, Wix Studio and Wix Editor sites, and does not mention Harmony:[^2]

- `window.fetch` and `XMLHttpRequest` cannot be replaced. Tools that wrap them to record network traffic will not see any.
- Wix's own cookies cannot be read or written, and no error tells you so.
- Same-domain iframes are sandboxed, and setting `srcdoc` throws an error.
- `String`, `Object`, `JSON`, `URL`, `addEventListener` and other built-ins are locked. Older libraries that patch them throw errors.
- `setTimeout` and `setInterval` refuse a string of code.

## Check that it works

Custom code never runs in the editor.[^1] Publish, open the live domain in a private window, and look for `tag.js` in the Network panel. Accept the cookie banner if there is one, then click to a second page and check that the tool records it. A console error about a read-only or locked object means the snippet hits the restrictions above, and its vendor has to fix it.
