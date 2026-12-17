---
title: SAP Commerce Cloud
summary: Enterprise ecommerce platform, formerly Hybris, with a Java backend and a separate Angular storefront.
status: imported
---

SAP Commerce Cloud is an ecommerce platform for large companies with many catalogs, countries or business customers. It began as Hybris, founded in 1997. SAP bought Hybris in 2013 and gave the product its current name in 2018.

It suits companies that already run SAP and have a development team or partner. Its cost and release process are hard to justify for a single store with a simple catalog.

How it works:

- The **backend** is a Java application that holds products, carts, orders and content.
- The **OCC API** exposes it to storefronts.
- **Composable Storefront**, based on the open-source Spartacus project, is an Angular single-page app with optional server-side rendering.
- **Accelerator** is the older storefront, printed by the backend from JSP files. It is deprecated since version 2205. SAP's training material puts the end of mainstream maintenance for related extensions in the third quarter of 2027; confirm the dates for your release with SAP.
- **SmartEdit** is the visual content editor. It opens the storefront in an iframe.

For outside code, see [Add scripts and tags](doc:sap-commerce-cloud/setup/add-scripts). For Google Tag Manager, start with the [built-in module](doc:sap-commerce-cloud/with/google-tag-manager).

## Common Issues

### SmartEdit Iframe Breaking Analytics

SmartEdit loads the storefront in an iframe with a `cmsTicketId` query parameter. Analytics scripts fire inside the iframe, sending false pageviews.

Detect and suppress:

```typescript
initialize(): void {
  if (!isPlatformBrowser(this.platformId)) return;

  // Skip analytics in SmartEdit
  const params = new URLSearchParams(window.location.search);
  if (params.has('cmsTicketId') || window.location.href.includes('smartedit')) {
    return;
  }

  // ... load analytics
}
```

### SPA Navigation Not Tracked

Spartacus is a single-page application. The initial page load fires a standard pageview, but subsequent navigations do not trigger new page loads. You must listen to Angular Router events and push virtual pageview events.

### SSR Hydration Duplicating Events

If using server-side rendering with Angular Universal, the analytics initialization runs on the server (where `document` does not exist) and again on the client during hydration. The `isPlatformBrowser` check prevents server-side execution, but ensure you do not double-push events during client hydration:

```typescript
private initialized = false;

initialize(): void {
  if (this.initialized || !isPlatformBrowser(this.platformId)) return;
  this.initialized = true;
  // ... load analytics
}
```

### OCC API CORS Issues for Client-Side Fetches

If you fetch OCC API endpoints directly from the browser for data layer enrichment, you may hit CORS restrictions. Configure the SAP Commerce backend to allow the storefront origin:

```properties
# local.properties or project.properties
corsfilter.commercewebservices.allowedOrigins=https://storefront.example.com
corsfilter.commercewebservices.allowedMethods=GET
```

## Platform-Specific Considerations

**Composable Storefront (Spartacus) vs. Accelerator** -- The modern Spartacus storefront is an Angular SPA. All analytics logic lives in TypeScript services and modules. The legacy Accelerator uses server-rendered JSP pages where you inject scripts via tag files. Do not mix patterns -- choose one approach based on your storefront.

**CMS-driven script injection** -- SAP Commerce's CMS system allows content managers to create and place components via SmartEdit. While this provides flexibility, it also means analytics scripts can be removed or misconfigured by non-technical users. For critical tracking (GTM container, data layer initialization), use the Angular module approach rather than CMS components.

**Multi-site and multi-country** -- SAP Commerce supports multiple base stores with different catalogs, currencies, and languages. Each base store can have its own tracking configuration. Use site configuration properties to store per-store GTM IDs and ensure the data layer includes the current base store identifier for segmentation.
