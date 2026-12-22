---
title: Add scripts and tags
summary: Site-wide code goes in Site settings → Custom code, page code in Page settings, and both need a paid plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://webflow.com/integrations/google-tag-manager
    quotes:
      - "an active Site plan works, as does a Workspace on the Core, Growth, Freelancer or Agency tier"
      - "Next, find the Custom code tab under Site settings."
      - "Publish the site, because custom code goes live only after you publish."
      - "Head code lands before the closing head tag on every page."
      - "Footer code, which sits before the closing body tag"
      - "Page-level code loads after site-wide custom code, and each section holds up to 50,000 characters."
      - "Leave <html>, <body> and <head> tags out of pasted code"
      - "A Code Embed element accepts HTML wherever you drop it on the canvas"
      - "Under Custom code, paste the snippet into the Inside <head> tag section."
  - url: https://community.webflow.com/discover-share/post/webflow-custom-code-map-where-each-of-the-5-code-boxes-lands-and-6-wwuO1Pt3JzJf5GS
    quotes:
      - "It can use CMS fields"
      - "inline, exactly where you drop it on the canvas or inside a Rich Text element"
      - "right after Webflow's own jquery-3.5.1 and webflow.js script tags"
      - "the site already loads jQuery 3.5.1, and importing another version can conflict"
      - "add defer to external scripts, and wrap inline code in window.addEventListener('load', ...)"
      - "custom code also runs in Preview and Comment modes. Wrap it in <!-- EXCLUDE FROM PREVIEW: START --> and <!-- EXCLUDE FROM PREVIEW: END -->"
  - url: https://webflow.com/updates/site-previews-with-custom-code
    quotes:
      - "Any user can toggle custom code on or off in preview or comment modes"
      - "Site managers can default enable or disable custom code for all users on a site"
  - url: https://developers.webflow.com/data/v2.0.0/docs/custom-code-preview-mode.md
    quotes:
      - "{shortName}.canvas.webflow.com"
      - "return domain.endsWith('.webflow.io') ||"
  - url: https://webflow.com/updates/per-page-javascript
    quotes:
      - "it may prevent custom code from running as expected"
      - "is disabled by default and is only available on paid Site plans or paid Workspace plans"
  - url: https://webflow.com/updates/per-page-css
    quotes:
      - "Custom code or embedded HTML that relies on user-defined CSS classes may not render properly when per page CSS is enabled."
      - "disabled by default"
  - url: https://webflow.com/webflow-way/seo/site-level-seo
    quotes:
      - "use async for scripts like analytics that don’t depend on the rest of the page, and use defer for scripts that need the whole page to finish loading first"
      - "Custom code doesn’t get minified by Webflow"
      - "you can store it on another server and reference the script in your custom code"
  - url: https://webflow.com/integrations/consent-pro
    quotes:
      - "Site managers and Designers can add it, and it goes live when you publish."
  - url: https://webflow.com/integrations/google-site-tools-for-webflow
    quotes:
      - "server-side languages like PHP or Python do not run there"
      - "The Measurement ID field in Site settings accepts IDs beginning G-, GT-, AW-, or GTM- on any plan, free ones included."
      - "custom code it added is removed the next time you publish"
  - url: https://webflow.com/blog/simplified-plans-and-updated-pricing-2026
    quotes:
      - "It also unlocks enhanced security and compliance features like custom SSL certificates and security headers."
  - url: https://university.webflow.com/resources/checklists/build-and-launch-checklist
    quotes:
      - "Where: Site settings > Publishing > Custom Headers"
      - "Where: Site settings > Publishing > Advanced publishing options"
  - url: https://webflow.com/pricing
    quotes:
      - "Use CMS data dynamically inside custom code embeds."
      - "that share a common template or layout"
      - "Custom security headers"
order: 1
---

Custom code needs [[fact:webflow#code_plans]].[^1] Site managers and Designers can add it.[^8] For a Google tag you may not need it at all: Webflow has a native ID field that works on every plan.[^9] See [Google Analytics](doc:webflow/with/google-analytics) and [Meta](doc:webflow/with/meta-ads) for the native fields.

## Every page

1. Open **[[fact:webflow#site_code_path]]**.
2. Paste the script into **Head code** (prints before `</head>`) or **Footer code** (prints before `</body>`).
3. Save the changes, then publish. Saving alone changes nothing on the live site.[^1]

```html
<script src="https://example.com/tag.js" async></script>
```

Use `async` for independent tags such as analytics, and `defer` when the script needs the whole page.[^7] Leave out `<html>`, `<head>` and `<body>` tags, because Webflow adds them.[^1]

## One page, or one spot on a page

| Where | Scope | Notes |
|---|---|---|
| **Page settings → Custom code** | That page | A head section and a before-`</body>` section. Prints after the site-wide code[^1] |
| Collection template page | Every item in that Collection[^12] | One template, so one place to edit |
| **Code Embed** element | Where you drop it[^1] | Can contain CMS fields,[^2] on [plans that allow it](doc:webflow#cms-values-in-a-script)[^12] |

An embed prints exactly where you drop it.[^2] Inside a Collection List it is part of the repeated item, so its script prints and runs once for each item.

## Limits

- [[fact:webflow#code_limit]].[^1] Host longer scripts elsewhere and link to them.[^7]
- No server-side code.[^9]
- Webflow does not minify what you paste, even if minification is on for the rest of the site.[^7]
- A community guide lists jQuery 3.5.1 as already loaded, just before your footer code. Do not add another version, which can conflict with it.[^2]

## Things that catch people out

**Custom code can run in preview.** Anyone can switch it on or off there, and a site manager sets the default.[^3] The preview loads from `{shortName}.canvas.webflow.com`.[^4] To keep a tag out of preview and comment modes, wrap it in these comments:[^2]

```html
<!-- EXCLUDE FROM PREVIEW: START -->
<script src="https://example.com/tag.js" async></script>
<!-- EXCLUDE FROM PREVIEW: END -->
```

**It also runs on the `webflow.io` address.** Filter that hostname in the tool, or load the tag only on your own domain:

```html
<script>
  if (!/\.webflow\.(io|com)$/.test(location.hostname)) {
    var s = document.createElement('script');
    s.src = 'https://example.com/tag.js';
    s.async = true;
    document.head.appendChild(s);
  }
</script>
```

**Two speed settings can break pasted code.** Both are off by default and sit in **[[fact:webflow#publishing_options_path]]**.[^5][^6][^11] With **Asynchronously load JavaScript** on, code that relies on Webflow's scripts may run too early;[^5] add `defer` to external scripts and wrap inline code in a window `load` listener.[^2] With **Per page CSS** on, pasted HTML that borrows your site's classes may lose its styling.[^6]

**Content-Security-Policy** applies only if someone added one under **Site settings → Publishing → Custom Headers**,[^11] which needs a Team or Enterprise plan.[^10][^12] If a policy exists, each tag's domains must be allowed in it.

**An app's code outlives the app.** Code added by an app stays live after you uninstall it, until the next publish.[^9]

## Check it is live

Open the published URL in a private window, view source, and search for the script's address. Then confirm the request in the browser's Network tab. A tag that shows in preview but not on the site means the site was not published again.
