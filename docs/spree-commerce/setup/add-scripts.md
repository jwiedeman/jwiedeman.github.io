---
title: Add scripts and tags
summary: "In Spree 6, add scripts to the Next.js storefront code. With the older Rails storefront, use the custom code fields in the admin."
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/components/layout/DocumentShell.tsx
    quotes:
      - 'Shared document markup for each root layout.'
      - 'import Script from "next/script";'
      - "Klaviyo's onsite script, when KLAVIYO_COMPANY_ID (the public key) is set."
      - 'They are on when Vercel builds or runs the'
      - 'overrides that either way.'
  - url: https://spreecommerce.org/docs/developer/storefront/nextjs/customization
    quotes:
      - 'the code ships in your project so you can restyle it, swap components, and change the data layer directly'
      - 'then edit the storefront under apps/storefront/'
      - 'Resolve any conflicts in your customized files, then commit.'
  - url: https://nextjs.org/docs/app/guides/scripts
    quotes:
      - 'Next.js will ensure the script will only load once, even if a user navigates between multiple pages.'
  - url: https://spreecommerce.org/docs/developer/upgrades/5.6-to-6.0
    quotes:
      - 'are not part of Spree 6.0. Remove both and add'
  - url: https://raw.githubusercontent.com/spree/spree-rails-storefront/main/page_builder/app/views/spree/admin/storefront_settings/edit.html.erb
    quotes:
      - 'f.spree_text_area :storefront_custom_code_head'
      - 'f.spree_text_area :storefront_custom_code_body_start'
      - 'f.spree_text_area :storefront_custom_code_body_end'
  - url: https://raw.githubusercontent.com/spree/spree-rails-storefront/main/storefront/app/views/layouts/spree/checkout.html.erb
    quotes:
      - 'current_store.storefront_custom_code_body_start&.html_safe'
      - 'current_store.storefront_custom_code_body_end&.html_safe'
      - 'render_storefront_partials(:body_end_partials)'
      - 'data-turbo-permanent'
  - url: https://raw.githubusercontent.com/spree/spree-rails-storefront/main/storefront/app/views/layouts/spree/storefront.html.erb
    quotes:
      - 'current_store.storefront_custom_code_head&.html_safe'
  - url: https://turbo.hotwired.dev/handbook/building
    quotes:
      - 'Turbo Drive evaluates <script> elements in a page’s <body> each time it renders the page.'
      - 'if you do not want Turbo to evaluate them after rendering'
  - url: https://turbo.hotwired.dev/reference/events
    quotes:
      - 'Fires once after the initial page load, and again after every Turbo visit.'
  - url: https://raw.githubusercontent.com/spree/spree-rails-storefront/main/page_builder/config/initializers/spree_admin_navigation.rb
    quotes:
      - 'storefront.add :storefront_settings,'
  - url: https://raw.githubusercontent.com/spree/spree-rails-storefront/main/page_builder/app/models/spree/page_sections/custom_code.rb
    quotes:
      - 'class CustomCode < Spree::PageSection'
  - url: https://raw.githubusercontent.com/spree/spree-rails-storefront/main/storefront/lib/spree/storefront/engine.rb
    quotes:
      - 'Rails.application.config.spree_storefront.head_partials = []'
      - 'config.after_initialize do'
order: 1
---

## Spree 6 with the Next.js storefront

Three services need no code. Set `GTM_ID` for [Google Tag Manager](doc:spree-commerce/with/google-tag-manager), or `KLAVIYO_COMPANY_ID` for Klaviyo's onsite script. Vercel's analytics load by themselves when Vercel hosts the storefront; set `VERCEL_ANALYTICS=false` to stop them.[^1]

For anything else, edit the storefront. It is your own code, in `apps/storefront`.[^2] Every page, checkout included, uses one document shell, `src/components/layout/DocumentShell.tsx`, which already imports `Script`.[^1] Add yours before `</body>`:

```tsx
<Script src="https://example.com/tag.js" strategy="afterInteractive" />
```

We have not run this sample against a live store. Deploy to publish it.

Next.js loads such a script once, even when the visitor moves between pages.[^3] A tag that counts pages has to notice navigation by itself.

You own this file, so merging a later version of Spree's storefront can conflict with your change.[^2] Put the script in its own component and the conflict is one line.

## The Rails storefront (Spree 5)

The Rails storefront is not part of Spree 6.[^4] On a Spree 5 store that uses it, open **Storefront → Settings** in the admin.[^10] The **Custom code** card has three fields: head, start of body and end of body.[^5] The page builder also has a custom code section to place on a page.[^11]

Two things catch people out:

- **The head field is missing at checkout.** The normal layout prints it.[^7] The checkout layout prints only the two body fields.[^6] A tag that must run at checkout belongs in a body field or an extension.
- **Body scripts run again on every page.** The storefront uses Turbo,[^6] which swaps pages without a reload and evaluates scripts in the body each time it renders one.[^8] Code that attaches listeners or loads a library there will do it repeatedly. For work that should happen once per page view, listen for `turbo:load`, which fires on the first load and after every visit.[^9] Add that listener only once: put `data-turbo-eval="false"` on its script tag, which stops Turbo from running the script again.[^8]

An extension can register its own partials in `Rails.application.config.spree_storefront`, through `head_partials`, `body_start_partials` and `body_end_partials`. Spree empties these lists after the application initializes, so add yours in a `config.after_initialize` block, not directly in an initializer.[^12]
