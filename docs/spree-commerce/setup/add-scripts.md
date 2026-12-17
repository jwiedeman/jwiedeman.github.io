---
title: Add scripts and tags
summary: "In Spree 6, add scripts to the Next.js storefront code; with the Rails storefront, use the custom code fields in the admin."
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/spree/storefront
  - https://github.com/spree/spree-rails-storefront
  - https://spreecommerce.org/docs/developer/storefront/nextjs/customization
  - https://spreecommerce.org/docs/developer/upgrades/spree-6-vs-older-versions
order: 1
---

## Spree 6 with the Next.js storefront

The storefront is your own code, in `apps/storefront`. Its pages, checkout included, share one document shell: `src/components/layout/DocumentShell.tsx`. Add the script to its body:

```tsx
import Script from "next/script";

// inside <body>, after {children}
<Script src="https://example.com/tag.js" strategy="afterInteractive" />
```

Deploy to publish it. Links change pages without a reload, so the script loads once per visit and has to watch for navigation itself.

You own this file, so a later merge from the upstream storefront can conflict with your change. Keeping the script in its own component makes that easy to resolve.

For Google tags, do not do this by hand. Set `GTM_ID` instead: see [Google Tag Manager on Spree](doc:spree-commerce/with/google-tag-manager).

## The Rails storefront

The older storefront, used with Spree 5, is now a separate pair of gems. Its storefront settings in the admin have **custom code** fields for the head, the start of the body and the end of the body. The page builder also has a custom code section for a single page. Neither needs a deployment.

Extensions can add partials through `Rails.application.config.spree_storefront`, using `head_partials`, `body_start_partials` and `body_end_partials`. The checkout layout prints the two body groups as well.

This storefront uses Turbo, which changes pages without a reload. Listen for `turbo:load` instead of `DOMContentLoaded`.

## Spree 4 and earlier

Scripts were usually added by overriding the layout view or with a Deface override. Guides that describe this do not apply to the Next.js storefront.

## Check that it is live

Open the store in a private window, then click through to a product and the cart. Confirm in the network panel that the script runs once and still reports after navigation.
