---
title: Layout shift (CLS)
summary: "In Composable Storefront most shift comes from the switch between server-rendered and browser-rendered pages. SAP fixed the main causes in 2211.43, behind toggles that older apps had to turn on."
status: proven
checked: 2026-12-22
sources:
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=f27e70ed630840e59202921c619135e3.html
    quotes:
      - "heuristics assume the unknown client's viewport is"
      - "It is no longer recommended to use breakpoint-specific layout configurations"
      - "This carousel implementation caused layout shifts"
      - "to dynamically change the layout"
      - "of the page. The server-side rendered page is displayed first"
      - "Although the back end does not return the"
      - "you need to review your custom components"
      - "Starting in version 2211.43"
      - "can cause some components to be rendered only after a delay, even in server-side rendered pages"
      - "you need to enable this feature manually"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812502&buildNo=2105&file_path=8ab47651d4e2446f9d0950866cd983ec.html
    quotes:
      - "Activated by Default (configurable)"
      - "<p>2211.43</p>"
      - "<p>221121.7</p>"
      - "<p>221121.17</p>"
      - "Activated (non-configurable)"
      - "all of the toggles are enabled by default"
      - "Note that the following dates are subject to change."
      - "defaultLayoutConfigWithoutPageFold"
      - "rendered only after a small delay, even in SSR pages"
      - "To fully enable this functionality, you also"
      - "reserveSpaceForImagesOnPdpAndPlp"
      - "unifiedDefaultHeaderSlotsAcrossBreakpoints"
      - "useExtendedMediaComponentConfiguration"
      - "productCarouselScrolling"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/core-libs/storefront/recipes/config/layout-config.ts
    quotes:
      - "values are still present in the deprecated"
      - "Use `layoutConfigFactory` and `provideConfigFactory(layoutConfigFactory)` instead."
order: 4
---

The server does not know how wide the visitor's screen is, so Composable Storefront renders the mobile layout. On a desktop, the browser then loads the JavaScript and rebuilds the page for the wide layout.[^1] That rebuild is the shift to look for. The [general page on layout shift](doc:concepts/web-performance/cls) covers how it is measured, and causes such as fonts and ads.

## Turn on SAP's fixes

SAP repaired its own components step by step. Each repair is a feature toggle that starts off, is later on by default, and in the end cannot be turned off. SAP says the planned releases can change.[^2]

| Toggle | What it stops | Available | On by default | Always on |
|---|---|---|---|---|
| `unifiedDefaultHeaderSlotsAcrossBreakpoints` | Header and top navigation moving on desktop | 2211.43 | 221121.7 | 221121.17 |
| `defaultLayoutConfigWithoutPageFold` | Some components on the home, category and product pages appearing late | 2211.43 | 221121.7 | 221121.17 |
| `productCarouselScrolling` | Product carousels being rebuilt | 2211.43 | 221121.7 | 221121.17 |
| `reserveSpaceForImagesOnPdpAndPlp` | Product images pushing content down on product and listing pages | 2211.43 | 221121.7 | 221121.17 |
| `useExtendedMediaComponentConfiguration` | Nothing by itself. It lets images carry a width and height | 2211.31 | 2211.41 | 221121.4 |

New storefront apps start with all toggles on.[^2] An app created earlier keeps the old behavior until you turn them on or upgrade far enough, so check the version first. Toggles are set with `provideFeatureToggles` in `spartacus-features.module.ts`.[^1]

## The header still moves after an upgrade

The header and `pageFold` repairs need a second change that an upgrade may not make for you. Older projects contain `provideConfig(layoutConfig)`. That configuration is deprecated and still holds the old values.[^3] Replace it in `providers`:

```typescript
import { provideConfigFactory } from '@spartacus/core';
import { layoutConfigFactory } from '@spartacus/storefront';

provideConfigFactory(layoutConfigFactory),
```

The `pageFold` setting in the default page layouts delays some components even on a server-rendered page. The new configuration leaves it out.[^1]

If you cannot upgrade to 2211.43, override the desktop header instead:[^1]

```typescript
provideConfig({
  layoutSlots: { header: { lg: undefined } },
});
```

After either change, check the desktop header. All screen widths now share one list of header slots, so only CSS can arrange them differently.

## Banners and other images

The backend does not send the width and height of an image, so the storefront cannot reserve the space for a banner.[^1] You have three choices:

- Add the two values to the backend's response. This is the cleanest and needs a backend developer.
- Put the size in the file name and read it in the storefront. SAP publishes an example of this and calls it a workaround.
- Set `aspect-ratio` in CSS, if all banners in a slot have the same shape.

The first two only work with `useExtendedMediaComponentConfiguration` on.[^1]

## Your own components

- **Do not change the layout with `BreakpointService`.** It runs in JavaScript, after the page is already visible. Use CSS media queries.[^1]
- **Do not give a page different slots for each screen width.** Use one list and arrange it with CSS.[^1]
- **Check hydration.** Since 2211.43 Angular can take over the server's HTML without rebuilding it. New apps have this. Older ones must add `provideClientHydration` themselves, and every custom component has to follow Angular's rules for it.[^1] Hydration errors appear in the browser console of a development build.

## Test it

Use a desktop window, throttle the connection and load the page signed out with an empty cache. Moving from page to page inside the storefront will not show the problem, because only the first page is rendered on the server.
