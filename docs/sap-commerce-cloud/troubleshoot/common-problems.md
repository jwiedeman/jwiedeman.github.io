---
title: Common problems
summary: "Old content after an update, pages that arrive empty, \"window is not defined\", and SmartEdit refusing to open the storefront."
status: proven
checked: 2026-12-22
sources:
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=2bbf95ec53234c1ea48b586fc01410fc.html
    quotes:
      - "The platform cannot detect back-end data changes."
      - "Automatic cache purge is controlled by a per-deployment setting that is enabled by default."
      - "Deploying a new commit."
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=501fa39959e044fbacc6e53b188a4656.html
    quotes:
      - "Clears every URL from a path."
      - "Sometimes, even though the deployment has not changed, the cached server-rendered HTML content"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=c48860c28fbf443d906c682a2aed23b2.html
    quotes:
      - "in your response is empty, it means SSR is not working correctly."
      - "SSR rendering exceeded timeout, falling back to CSR for"
      - "It is possible that the SSR server's IP is being blocked."
      - "check if it blocked the SSR server's IP address"
      - "allows you to optimize SSR for your specific use cases"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=6f2e561df0b54cd38cbbbb519ac8b181.html
    quotes:
      - "When server-side rendering is enabled and the API endpoint is private"
      - "that allows the cluster CIDR for that environment"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/core-libs/setup/ssr/optimized-engine/rendering-strategy-resolver-options.ts
    quotes:
      - "excludedUrls: ['checkout', 'my-account', 'punchout', 'opf'],"
  - url: https://userapps.support.sap.com/sap/support/knowledge/en/3317170
    quotes:
      - "ERROR ReferenceError: window is not defined"
      - "ERROR ReferenceError: sessionStorage is not defined"
      - "which leads to a significant number of 504 or 502 exceptions"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=05c7f6d6c2de477f86467f47980e90e9.html
    quotes:
      - "because they do not exist on the server"
      - "It slows down the server-side rendering process"
  - url: https://sap.github.io/spartacus-docs/smartEdit-setup-instructions-for-spartacus/
    quotes:
      - "is not allowed to override this storefront., it means allowOrigin is not set correctly."
      - "disallowed storefront is trying to communicate with smarteditcontainer, it means your storefront is not in the SmartEdit allowlist."
      - "The perspective toolbar will be missing if webApplicationInjector.js is not loaded."
      - "scroll down to whiteListedStorefronts and add the exact URL of your Spartacus storefront"
      - "You must specify a port."
      - "If the page does not refresh, it may be caused by the caching in OCC."
      - "allowOrigin: 'localhost:9002'"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=4c58da0fd1a54813ac3706b5d48a2a4e.html
    quotes:
      - "frame-ancestors 'self'; base-uri 'self';"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=dfa2c456f2a340929005ea126ce5bbf2.html
    quotes:
      - "headers are recommended to allow SmartEdit and other functionality to work with"
      - "frame-ancestors 'self' {commerce-occ-api-host} {smartedit-host};"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=61796a7974f44e46a649efa79027468b.html
    quotes:
      - "The CDN respects these directives and"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=38662f62e4514d4fb1af400c190d6aed.html
    quotes:
      - "The platform automatically renders the deployment in the CSR mode."
      - "SSR runtime failures, if any, are"
      - "Changing the front-end rendering mode triggers a redeployment."
order: 1
---

These are faults of the Composable Storefront and its hosting. Missing analytics events have [their own page](doc:sap-commerce-cloud/troubleshoot/events-not-firing), and so do [slow pages](doc:sap-commerce-cloud/troubleshoot/slow-loading).

## An updated product or page still shows the old version

On the Frontend Hosting Portal, SAP's content delivery network (CDN) stores the finished HTML. It is cleared by itself when you deploy, but not when someone changes a product or publishes a page: the hosting cannot see changes in the backend.[^1]

Clear it by hand on the **CDN Settings** card under **Cache Purge**. Choose **URL Prefix** to clear one section instead of the whole site.[^2] If editors publish often, a shorter storage time is less work than asking someone to purge. The CDN follows the `Cache-Control` header that your storefront sends.[^11]

With your own CDN the same thing happens, and the fix is in that CDN's settings.

## Pages arrive empty and fill in late

Request a page and look at the HTML:

```bash
curl https://www.example.com/
```

If `<app-root>` is empty, the server did not render the page and the browser has to build it.[^3] Check these in order:

1. **The page is excluded on purpose.** Addresses containing `checkout` or `my-account` are never rendered on the server by default.[^5] Test the home page or a product.
2. **Rendering took too long.** The server log says `SSR rendering exceeded timeout, falling back to CSR for ...`.[^3] See [rendering on the server](doc:sap-commerce-cloud/troubleshoot/slow-loading#keep-pages-rendered-on-the-server).
3. **Server rendering is off or has failed.** On the Frontend Hosting Portal, look at **Frontend Render Mode** on the deployment's **General** tab. If the rendering server becomes unhealthy, the portal switches the site to browser rendering by itself and the deployment shows **Needs Attention**.[^12]
4. **The backend refuses the storefront server.** On the older hosting, a private API endpoint answers the storefront server's requests with a 403. Add the cluster's address range to the IP filter set of the API endpoint.[^4] A CDN in front of the API can block the same server because so many requests come from it.[^3]

## "window is not defined" in the server log

Custom code, or a library, used something that exists only in a browser. Variants name `document`, `self` or `sessionStorage`. SAP links these errors to servers that get stuck and return 502 and 504, so it is more than noise in the log.[^6]

Inject `WindowRef` from `@spartacus/core` and check that you are in a browser first. Avoid `setTimeout` in code that runs during rendering, because it slows the render down.[^7] Third-party tags are a frequent cause: [load them in the browser only](doc:sap-commerce-cloud/setup/add-scripts#composable-storefront-spartacus).

## SmartEdit does not open the storefront

| What you see | Cause and fix |
|---|---|
| "... is not allowed to override this storefront" | `allowOrigin` in the storefront's SmartEdit configuration does not include SmartEdit's address. The default is `localhost:9002`. Include the port |
| "disallowed storefront is trying to communicate with smarteditcontainer" | Add the storefront's exact URL to `whiteListedStorefronts` in SmartEdit's settings |
| The page opens without the toolbar | `webApplicationInjector.js` is missing from the storefront's assets |
| Edits do not appear | The backend API's cache may be returning the old page data. Check the response in the Network panel |

These come from the open-source Spartacus documentation for version 4.3.[^8]

There is one more on the Frontend Hosting Portal. Its default Content-Security-Policy contains `frame-ancestors 'self'`,[^9] which lets a page be framed only by its own domain. SmartEdit on another domain is then refused by the browser. SAP's recommended policy for a storefront with SmartEdit [names the SmartEdit host](doc:sap-commerce-cloud/setup/add-scripts#allow-the-scripts-host) in that directive.[^10]

## A person cannot see or change something

This is usually a right missing in one place or denied in another. See [how rights add up](doc:sap-commerce-cloud/admin/access-overview#how-rights-add-up).
