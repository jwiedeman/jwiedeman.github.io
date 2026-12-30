---
title: Add scripts and tags
summary: "Site-wide code goes in the Head HTML or Body End HTML field in the site's settings. Use Body End unless the tool insists on the head."
status: proven
checked: 2026-12-30
order: 1
sources:
  - url: https://universally.com/docs/install-on-duda/
    quotes:
      - "Custom code is available on Team plans and higher."
      - "In Duda, open More › Settings › Head HTML, then the Head HTML field."
  - url: https://hazelchat.co/integrations/duda/
    quotes:
      - "Open Header HTML (Duda's help also calls it Head HTML) and paste the line into Body End HTML. Duda adds it just before the end of every page."
      - "Duda's head field accepts only link, script and meta tags and removes anything it considers incorrect."
      - "Duda says its page speed optimisation can interfere with custom code, and its support can switch it off for a site."
      - "These steps follow Duda's own help (Custom Code and Privacy Settings), read on 14 October 2026."
  - url: https://support.corksy.io/articles/7514782574-site-settings
    quotes:
      - "Consent management apps are not able to prevent code from running prior to consent when the code is placed in the header HTML."
      - "We place scripts and CMP banners lower on the page, in order to improve the performance of primary content."
      - "it is recommended to place code in the body-end when using a consent management app"
  - url: https://fullschema.app/guides/duda
    quotes:
      - "In the editor, open Pages, open the settings for the page, and go to its SEO screen. The Header HTML box is there"
      - "More → Settings → Header HTML: one Organization block for the whole site"
      - "Updated Dec 29, 2026"
  - url: https://electricblaze.com/help/how-to-add-electricblaze-widget-to-duda.html
    quotes:
      - "Header HTML in the site settings, with a Head HTML field and a Body End HTML field. Both apply to every page"
      - "external scripts must load over HTTPS to work in the editor"
      - "Header HTML missing from Settings. Your client account lacks permission for site-wide code"
      - "Duda Support does not troubleshoot custom code"
      - "drag it to the section where the widget should appear"
  - url: https://developer.duda.co/docs/javascript-api
    quotes:
      - "It is strongly recommended to place any code using Duda's JS api in the body-end.html file."
  - url: https://www.duda.co/vibe
    quotes:
      - "If you do code, you have full access to your project's code."
  - url: https://www.duda.co/product-updates/two-powerful-new-vibe-updates-form-integration-seo-ai-search-optimization
    quotes:
      - "from the Optimization Center. These Google integrations are available for Editor sites as well, through the site dashboard."
  - url: https://developer.duda.co/docs/site-wide-code
    quotes:
      - "Duda's App Store allows app providers to inject code into all the pages of a Duda site."
      - "rendered at the end of the BODY section of all the pages of a site"
      - "until the user republishes the site"
  - url: https://developer.duda.co/reference/snippets-object.md
    quotes:
      - "Duda has created this specifically to load before scripts, but, after critical visual content."
      - "HEADER` should be used for meta tags, schema, link tags & other data"
      - "places the script at the end of the"
      - "places the script after visible content, but before native Duda scripts"
  - url: https://developer.duda.co/reference/snippets-publish-snippet.md
    quotes:
      - "Publishes a snippet to the live site without republishing the whole site."
      - "/api/sites/multiscreen/{site_name}/snippets/{id}/publish"
  - url: https://developer.duda.co/reference/snippets-create-snippet.md
    quotes:
      - "Creates a snippet: HTML added to every page of a site, at the `location` you choose."
      - "/api/sites/multiscreen/{site_name}/snippets"
  - url: https://www.duda.co/product-updates/duda-s-monthly-wrap-up-november-2026
    quotes:
      - "API access is available with a Custom account plan."
  - url: https://support.uplisting.io/en/article/privacy-seo-settings-1dtjxm0/
    quotes:
      - "This disables platform analytics, including Google Analytics and the default platform analytics"
      - "click Privacy Settings, and then click the Enable cookie tracking on this site toggle"
      - "as well as any tracking code you have added (for example, Facebook tracking pixels)"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type
    quotes:
      - "The embedded content is treated as a data block, and won't be processed by the browser."
---

Custom code needs a Team plan or higher.[^1] Google Analytics and Tag Manager do not need to be pasted at all: give Duda [the ID](doc:duda/with/google-analytics) instead.

Duda's help center refuses automated readers, so the steps below come from other companies' install guides that follow it. The dated ones are from September to December 2026.

## Every page

1. In the editor's side panel, open **[[fact:duda#head_html_path]]**.[^4] Some guides, and parts of Duda's own help, call it Head HTML.[^2]
2. Paste the code into **Body End HTML**, or into **Head HTML** if the tool insists on it. Both fields apply to every page.[^5]
3. Save, then republish the site.

```html
<script src="https://example.com/tag.js" async></script>
```

## Which field to use

| Field | Good for | Limits |
|---|---|---|
| Body End HTML | Nearly everything: pixels, chat, code that uses [Duda's `dmAPI`](doc:duda/troubleshoot/events-not-firing)[^6] | Runs late |
| Head HTML | Verification tags, structured data | Keeps only `<script>`, `<link>` and `<meta>`, and removes the rest[^2] |

Pixels often come with an `<img>` or `<iframe>` inside `<noscript>`. The head field throws that part away, so put the whole snippet in Body End.

## If you use a consent banner

**A consent app cannot reliably stop code in Head HTML.** Duda moves scripts and banners lower on the page for speed, so head code can run before the banner. The help text of a white-label Duda reseller says this and recommends Body End.[^3] Vendors who tell you to paste their banner "first in the head" are assuming an order Duda does not promise.

With API access there is a place made for this. A [snippet](#many-sites-at-once) with the location `BEFORE_SCRIPTS` loads ahead of the other scripts, and Duda suggests it for consent banners.[^10]

The safest method without the API does not depend on order. Mark each tracking script with `type="text/plain"` and the attribute your banner asks for. Browsers do not run a script with that type,[^15] so it waits until the banner starts it.

Duda also has a switch of its own, **Enable cookie tracking on this site**, in Privacy Settings. Turning it off stops Duda's Google Analytics connection and the tracking code you added, according to a help page for a product built on Duda.[^14] It works for all visitors at once, so it is no substitute for a banner.

## One page or one spot

For a single page, open **Pages**, the page's settings, then **SEO**, and use the **Header HTML** box there.[^4] To place something at a certain point in the page, drag in the **HTML** widget.[^5]

## Vibe projects

Vibe is a separate product with its own screens. Google Analytics and Tag Manager are connected in its Optimization Center.[^8] Anything else goes into the project's code, which you can edit,[^7] or you can ask its assistant to add it.

## Many sites at once

The fields belong to one site. On the Custom plan, which has API access,[^13] your own script can add a snippet to any site with `POST /api/sites/multiscreen/{site_name}/snippets`.[^12] You choose where it goes:[^10]

| `location` | Where it lands |
|---|---|
| `BODY` | The end of the body. Right for most code |
| `BEFORE_SCRIPTS` | After the main visible content, before other scripts |
| `CONTENT_END` | After the visible content, before Duda's own scripts |
| `HEADER` | The head. For meta tags, link tags and structured data |

A snippet has its own publish call, which puts it live without republishing the whole site.[^11] That matters when a client has half-finished edits waiting in the editor.

Apps from Duda's App Store add code through a similar call, but theirs goes live only when the site is republished.[^9]

## If it does not work

- **The settings are not there.** A client account may lack the permission.[^5] Ask whoever manages the site.
- **The code vanished after saving.** It was in Head HTML and was not a script, link or meta tag.
- **It works in the preview and not live.** Republish.
- **It works live and not in the editor.** The script's address must start with `https` to run there.[^5]
- **It is live but behaves strangely.** Duda's speed optimization can interfere with custom code. Support can switch it off for a site,[^2] but does not troubleshoot the code itself.[^5]
