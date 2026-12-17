---
title: Add scripts and tags
summary: Site-wide code goes in Site settings → Custom code, page code in Page settings, and both need a paid plan.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.webflow.com/hc/en-us/articles/33961357265299
  - https://help.webflow.com/hc/en-us/articles/33961332238611
  - https://help.webflow.com/hc/en-us/articles/57073523993107
  - https://help.webflow.com/hc/en-us/articles/46651836279059
  - https://help.webflow.com/hc/en-us/articles/33961364474643
order: 1
---

Custom code needs [[fact:webflow#code_plans]]. Site managers and Designers can edit it. Google and Meta tags also have native ID fields, which are separate from custom code.

## Every page

1. Open **Site settings → Custom code**.
2. Paste the script into **Head code** (prints before `</head>`) or **Footer code** (prints before `</body>`).
3. Click **Save changes**, then publish. Saving alone changes nothing on the live site.

```html
<script src="https://example.com/tag.js" async></script>
```

Use `async` for independent tags. Use `defer` when the script needs the page's HTML or has to run in order. Do not paste `<html>`, `<head>` or `<body>` tags; they break the layout.

## One page, or one spot on a page

| Where | Scope | Notes |
|---|---|---|
| **Page settings → Custom code** | That page | Separate head and before-`</body>` fields. Prints after the site-wide code |
| Collection page settings | Every item in that Collection | One template, so one place to edit |
| **Code Embed** element | Where you drop it | Can contain CMS fields, which is how to pass item data to a script |
| HTML embed inside a Rich text field | That CMS item | Easy to lose track of; avoid it for tags |

An embed placed inside a Collection List prints once per item, so a script there runs once per item.

## Limits

- [[fact:webflow#code_limit]], for each site field, page field and embed. Host longer scripts elsewhere and link to them.
- HTML, CSS and JavaScript only. No server-side code.
- Webflow already loads jQuery 3.5.1. Loading another version can break the site's own interactions.
- The checkout and order confirmation pages are pages you design, with their own page settings, so scripts can run there. Webflow leaves PCI responsibility for scripts on them to you.

## Things that catch people out

- **Custom code runs in preview.** Wrap a tag in these comments to keep it out of preview and comment modes:

```html
<!-- EXCLUDE FROM PREVIEW: START -->
<script src="https://example.com/tag.js" async></script>
<!-- EXCLUDE FROM PREVIEW: END -->
```

- **It also runs on the `webflow.io` staging address.** Filter that hostname in the tool, or test `location.hostname` before loading the tag.
- **"Asynchronously load JavaScript"** (Site settings → Publishing → Advanced publishing options) delays Webflow's own scripts. Inline code that relies on them must then wait for the window `load` event.
- **Content-Security-Policy** only applies if someone added one. Custom security headers are an Enterprise feature under Site settings → Publishing → Custom Headers. If a policy exists, each tag's domains must be allowed in it.

## Check it is live

Open the published URL in a private window, view source, and search for the script's address. Then confirm the request in the browser's Network tab. A tag that shows in preview but not on the site means the site was not republished.
