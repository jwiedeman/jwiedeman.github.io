---
title: Add scripts and tags
summary: Site-wide code goes in the Head HTML or Body End HTML field in the editor's settings; use Body End when a consent app must block it.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.duda.co/hc/en-us/articles/26519250445079
  - https://support.duda.co/hc/en-us/articles/26519240974487
  - https://support.duda.co/hc/en-us/articles/26519938843287
  - https://support.duda.co/hc/en-us/articles/26519964239767
  - https://developer.duda.co/docs/site-wide-code
order: 1
---

Custom code needs a Team plan or higher.

## Every page

1. In the editor's side panel, open **[[fact:duda#head_html_path]]**. Parts of Duda's help call it **Header HTML**.
2. Paste the script into **Head HTML**, or into **Body End HTML** to print it just before `</body>`.
3. Save, then republish the site.

```html
<script src="https://example.com/tag.js" async></script>
```

## Which field to use

| Use | When |
|---|---|
| Body End HTML | Default. Required if you use a consent app |
| Head HTML | The tool insists on the head, such as a verification tag |

**Consent apps cannot block code in Head HTML.** Duda places consent banners lower on the page for speed, so head scripts run before the banner. Duda itself recommends Body End for this case.

Head HTML normally keeps only `<script>`, `<link>` and `<meta>`. If you paste an `<img>` or `<iframe>` there, as many pixels ask, Duda drops it when you save. Put those in Body End HTML. There is no field directly after `<body>`.

## One page

Open **Pages**, then the page's settings icon, then **SEO**, and scroll to **Header HTML**. To run something at a certain point in the page, drag in the **HTML** widget instead. A widget placed in the shared header or footer appears on every page.

## Vibe projects

Sites built with Duda Vibe do not have these fields. Paste the code into Copilot and say whether it belongs on every page.

## Many sites at once

Apps in Duda's App Store can add code with the `sitewidehtml` endpoint. It prints at the end of the body, and goes live only when each site is republished. It is for app providers.

## Things that catch people out

- Duda runs on jQuery 3.0. Loading another copy can stop the editor working.
- Scripts must load over HTTPS.
- Duda support does not troubleshoot custom code. Make a site backup first.
- Sites created since April 2020 refuse to load in an iframe on other domains. Tools that frame the site need **Site SSL → Allow site to be loaded in an iframe**.

## Check it is live

Open the published site, not the preview. View source and search for the script's address. If it is missing, republish, then check that the field still contains the code.
