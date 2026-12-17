---
title: Add scripts and tags
summary: Scripts go in the storefront, not the backend; use index.html or an Angular service for Composable Storefront, JSP templates for Accelerator.
status: imported
sources:
  - https://sap.github.io/spartacus/injectables/ScriptLoader.html
  - https://sap.github.io/spartacus-docs/server-side-rendering-coding-guidelines
  - https://sap.github.io/spartacus-docs/smartEdit-setup-instructions-for-spartacus/
  - https://learning.sap.com/courses/sap-commerce-cloud-developer/recognizing-deprecations-and-removals_fac2d978-e9af-44b7-8691-24be86efdfa1
order: 1
---

Where the script goes depends on which storefront you run. Backoffice does not have a field for it.

## Composable Storefront (Spartacus)

For a script that should load on every page, edit `src/index.html` in the storefront project and redeploy:

```html
<script async src="https://example.com/tag.js"></script>
```

To load it conditionally, for example after consent or only on one site, use the `ScriptLoader` service from `@spartacus/core`:

```typescript
import { inject, Injectable } from '@angular/core';
import { ScriptLoader, WindowRef } from '@spartacus/core';

@Injectable({ providedIn: 'root' })
export class ExampleTagService {
  private scriptLoader = inject(ScriptLoader);
  private windowRef = inject(WindowRef);

  load(): void {
    if (!this.windowRef.isBrowser()) return;
    this.scriptLoader.embedScript({
      src: 'https://example.com/tag.js',
      attributes: { async: true },
    });
  }
}
```

In the browser it skips a script that is already on the page. The `isBrowser()` check matters when server-side rendering is on: `window` does not exist on the server, and code that touches it breaks the render.

For Google Tag Manager or Adobe's tag manager, use the built-in [tag management module](doc:sap-commerce-cloud/with/google-tag-manager) instead.

### Navigation

The storefront is a single-page app. Only the first page is a document load. Later pages need a listener on Angular's router or the storefront's own `NavigationEvent`.

### SmartEdit

SmartEdit opens the storefront in an iframe at the `cx-preview` route with a `cmsTicketId` parameter. Skip tags when that parameter is present, or editors are counted as visitors. The route redirects, so record the result on first load instead of re-reading the address later.

## Accelerator (JSP)

Edit the master page template in your storefront extension, then rebuild and deploy. SAP has deprecated the Accelerator storefronts and is directing customers to Composable Storefront, so put new work there if a migration is planned.

## Policy, caching and releases

Every change here is a code deployment. If marketing needs to add tags without one, install a tag manager once. A Content-Security-Policy, if you send one, is set where your storefront is hosted and needs the script's host. If server-rendered pages are cached, do not print visitor-specific values into them.

## Check that it works

Load the live storefront, find `tag.js` in the Network panel, then move between a category and a product and confirm that your tool records both.
