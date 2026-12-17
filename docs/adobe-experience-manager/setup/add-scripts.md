---
title: Add scripts and tags
summary: Scripts go in through the page component or a client library, deployed by a developer; Edge Delivery sites load them from a consent-gated file instead.
status: reviewed
checked: 2026-12-16
sources:
  - https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/wcm-components/page
  - https://github.com/adobe/aem-core-wcm-components/tree/main/content/src/content/jcr_root/apps/core/wcm/components/page/v3/page
  - https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/full-stack/clientlibs
  - https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/content-delivery/caching
  - https://experienceleague.adobe.com/en/docs/experience-manager-65/content/sites/administering/integration/external-providers
  - https://www.aem.live/developer/anatomy-of-a-project
  - https://www.aem.live/developer/keeping-it-100
  - https://www.aem.live/docs/csp-strict-dynamic-cached-nonce
order: 1
---

First find out how the site is built, because the two kinds share nothing here:

- **AEM Sites** pages are built from components, on AEM as a Cloud Service, 6.5 or 6.5 LTS. Scripts go in the page component.
- **Edge Delivery Services** sites have a GitHub repository with `head.html` and a `scripts` folder. Scripts go in the consented file.

In both, adding a script means a code change and a deployment. If marketing needs to add tags without that, deploy a tag manager once.

## AEM Sites: the page component

The Core Components page has two empty files meant for this, `customheaderlibs.html` and `customfooterlibs.html`. Your site's page component inherits from the Core Components page. Add a file with the same name to yours:

`/apps/mysite/components/page/customheaderlibs.html`

```html
<sly data-sly-test="${wcmmode.disabled}">
    <script async src="https://example.com/tag.js"></script>
</sly>
```

- `wcmmode.disabled` is true on published pages, so the tag stays out of the authoring editor.
- The header file is included before the site's own client libraries.
- Check that your component does not already have this file. Projects often keep favicons and fonts in it.

## AEM Sites: a client library

Use this for JavaScript you write yourself.

1. Create a `cq:ClientLibraryFolder` under `/apps/mysite/clientlibs` with a category such as `mysite.tags`.
2. Set `allowProxy` to `true`. Without it, visitors cannot load anything from `/apps`.
3. Edit the page template and open **Page Information → Page Policy**.
4. Add the category to **Client Libraries JavaScript Page Head** to load it in the `<head>`, or to **Client Libraries** to load it at the end of the body.

The policy applies to every page that uses the template, and only those pages. Other templates need the same change.

## AEM 6.5: snippet from the interface

AEM 6.5 has a **Generic Analytics Snippet** under **Tools → Cloud Services Configurations**. You attach it to a page in **Page Properties → Cloud Services**, and child pages inherit it. Paste the code without `<script>` tags. It works only if the page component includes AEM's cloud service components, which the Core Components page does.

## Edge Delivery Services

Adobe advises strongly against putting marketing scripts in `head.html`, because everything there delays the page. Load them from `consented.js`, which runs after the page has settled and the visitor has agreed:

```js
import { loadScript } from './aem.js';

loadScript('https://example.com/tag.js', { async: '' });
```

The boilerplate's `consent-check.js` is a placeholder that **always declines**. Until you connect a real consent tool to it, nothing in `consented.js` runs. Add `?consent=accept` to the address to test it. Older projects use `delayed.js`, which has no consent check.

## Caching

A change to the page component changes the HTML, and cached HTML keeps the old version. On AEM as a Cloud Service, HTML is cached for five minutes by default in the browser and CDN. The Dispatcher holds its own copy until the page is invalidated. On 6.5, clear the Dispatcher cache after the deployment.

Client libraries get a new address whenever they change, so they do not go stale.

Never print visitor-specific values into the page. The first visitor's values are cached and served to everyone.

## Content-Security-Policy

Edge Delivery's boilerplate includes a policy that allows only scripts carrying a nonce, and whatever those scripts load. A tag added from `consented.js` passes. A `<script>` pasted into the HTML without `nonce="aem"` is blocked. AEM Sites has no policy unless your team added one.

## Check that it is live

Test the published site, not the author environment, where the tag is off by design. Search the page source for the address. If it is missing, add a made-up query string to the URL. If it then appears, you are looking at a cached page.
