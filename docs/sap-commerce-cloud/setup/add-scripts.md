---
title: Add scripts and tags
summary: Scripts go in the storefront code, not the backend. Use index.html or an Angular service for Composable Storefront, JSP templates for Accelerator.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/core-libs/core/src/util/script-loader.service.ts
    quotes:
      - "if ((callback || errorCallback) && isSSR)"
      - "if (!isSSR && this.hasScript(source))"
      - "script.async = true;"
      - "placement = ScriptPlacement.HEAD"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=05c7f6d6c2de477f86467f47980e90e9.html
    quotes:
      - "because they do not exist on the server"
      - "If you try to use them, or any library that uses them, it will not work."
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=29d58d0df69a4afba0e08923f5d784d7.html
    quotes:
      - "out-of-the-box, and you can easily plug in other tag managers"
      - "is only available for AEPL"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/core-libs/storefront/events/navigation/navigation.event.ts
    quotes:
      - "Indicates that a user navigated to an arbitrary page."
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/feature-libs/smartedit/root/services/smart-edit-launcher.service.ts
    quotes:
      - "it also gets cmsTicketId sent from Smart Edit."
      - "drops the cmsTicketId and other SmartEdit context from the URL"
      - "get cmsTicketId(): string | undefined"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123398&buildNo=6484&file_path=48675e212d94443a8a02d4d73c76ac64.html
    quotes:
      - "application and a website into an iframe"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=4c58da0fd1a54813ac3706b5d48a2a4e.html
    quotes:
      - "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdns.gigya.com;"
      - "This definition overwrites the previous Content Security Policy"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=b24da376325d4afa866a054cfac4b7b3.html
    quotes:
      - "the system automatically applies a set of default response headers"
      - "To change an existing header, edit its value directly in the table."
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=7bc106228a794704accfb047bc352168.html
    quotes:
      - "Assigning an HTTP Response Header Set to an Endpoint"
      - "Creating an HTTP Response Header Set"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812505&buildNo=2118&file_path=36e63775a06d460c8f7ceb2368e96a13.html
    quotes:
      - "not easily upgradable, they were JSP-based"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=27809061&buildNo=4353&file_path=2313d62178494d4aa0d26c2183a9bc26.html
    quotes:
      - "Accelerator UI templates are deprecated"
order: 1
---

Where the script goes depends on [which storefront the site runs](doc:sap-commerce-cloud#find-out-which-storefront-the-site-runs). Either way it is a code change and a deployment. If marketing needs to add tags without one, install a tag manager once.

## Composable Storefront (Spartacus)

For a script on every page, edit `src/index.html` in the storefront project and redeploy:

```html
<script async src="https://example.com/tag.js"></script>
```

For Google Tag Manager or Adobe's tag manager, use the storefront's built-in tag management instead.[^3] See [Google Tag Manager on SAP Commerce Cloud](doc:sap-commerce-cloud/with/google-tag-manager).

To load a script only in some cases, for example after consent, use the `ScriptLoader` service. This sample was checked against the source code but not run in a store:

```typescript
import { inject, Injectable } from '@angular/core';
import { ScriptLoader, WindowRef } from '@spartacus/core';

@Injectable({ providedIn: 'root' })
export class ExampleTagService {
  private scriptLoader = inject(ScriptLoader);
  private windowRef = inject(WindowRef);

  load(): void {
    if (!this.windowRef.isBrowser()) return;
    this.scriptLoader.embedScript({ src: 'https://example.com/tag.js' });
  }
}
```

The loader puts the script in the head, makes it `async`, and in the browser skips an address that is already on the page.[^1]

Keep the `isBrowser()` check. With server-side rendering the same code also runs on the server, where `window` and `document` do not exist and code that needs them fails.[^2] The loader itself does run there and writes the script into the page, unless you gave it a callback.[^1] A tag meant to wait for consent would then be in the HTML for everyone.

### Page changes

Only the first page is a document load. For later pages, subscribe to the storefront's `NavigationEvent`, which fires for any page,[^4] or let a tag manager watch the address.

### SmartEdit

SmartEdit opens the storefront in an iframe,[^6] so editors look like visitors. It passes a `cmsTicketId` in the address, but a redirect can drop it.[^5] Do not check the address on each page. If your project has the SmartEdit library, inject `SmartEditLauncherService` from `@spartacus/smartedit/root` and skip your tags when its `cmsTicketId` is set.[^5]

## Allow the script's host

On SAP's Frontend Hosting Portal every new deployment gets a Content-Security-Policy.[^8] By default it allows scripts only from your own domain and from `cdns.gigya.com`,[^7] so any other vendor's tag is blocked even though the code is right.

1. In the portal, open **Hosting Sources**, select the storefront and then the deployment.
2. Under **Response Headers**, edit `Content-Security-Policy` and add the vendor's hosts.
3. Save.[^8]

Copy the whole default and extend it. If you use the custom variable `Content-Security-Policy` instead, your value replaces the old policy completely.[^7]

On the older hosting, look in Cloud Portal under **Security → HTTP Response Header Sets**. Create a set there and assign it to the endpoint.[^9]

## Accelerator (JSP)

Accelerator pages are JSP templates.[^10] Add the script to the template in your own storefront extension that prints the `<head>`, then build and deploy. Accelerator is deprecated,[^11] so if a move to Composable Storefront is planned, put the tags in a tag manager. The container can then move with you.

## Check that it works

Load the live storefront and find `tag.js` in the Network panel. If it is marked as blocked, read the Console for a Content-Security-Policy message. Then go from a category to a product and confirm that your tool records both.
