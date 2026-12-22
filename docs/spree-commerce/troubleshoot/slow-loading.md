---
title: Slow loading (LCP)
summary: "Why Spree product pages wait on the Store API, the December 2026 storefront fixes to merge, and the lazy-loaded banner in the older Rails storefront."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/spree/storefront/pull/398
    quotes:
      - 'poor time to first byte (1.9–3.3 s at p75)'
      - 'the proxy asked the Store API whether the record exists, before sending anything, and that request was never cached'
      - 'That change is not in this repository, so forks keep their own region.'
      - 'An answer is reused per server instance: for 5 minutes when the record exists'
      - 'commented Dec 18, 2026'
      - 'An idle entry is now served stale for up to a day while a fresh copy renders in the background'
  - url: https://github.com/spree/storefront/pull/399
    quotes:
      - 'On a throttled reload, LCP went from 4.8 s to 0.9 s'
      - 'the order was fetched in an effect after hydration'
  - url: https://spreecommerce.org/docs/developer/storefront/nextjs/customization
    quotes:
      - 'git merge upstream/main'
  - url: https://nextjs.org/docs/app/api-reference/directives/use-cache-remote
    quotes:
      - 'If you''re self-hosting, see the cacheHandlers configuration reference to set up your cache storage.'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/lib/data/products.ts
    quotes:
      - '"use cache: remote";'
  - url: https://spreecommerce.org/docs/developer/deployment/caching
    quotes:
      - 'include every header listed above in that key, or it serves one market’s or store’s prices to another'
      - 'Read-only Store API endpoints (products, categories, collections, markets, locales, currencies, policies, sellers) are HTTP-cacheable for guests'
      - 'Vary: Accept, X-Spree-Api-Key, Authorization, X-Spree-Country, X-Spree-Currency, X-Spree-Locale, X-Spree-Channel'
  - url: https://spreecommerce.org/docs/developer/deployment/cdn
    quotes:
      - '/rails/active_storage/representations/'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/components/home/HeroSection.tsx
    quotes:
      - 'its name is the eyebrow, the `hero_headline` custom field the headline'
      - 'image the background.'
      - 'The first collection in the merchant''s order'
      - 'sizes="100vw"'
  - url: https://raw.githubusercontent.com/spree/spree-rails-storefront/main/storefront/app/views/themes/default/spree/page_sections/_image_banner.html.erb
    quotes:
      - 'class: "w-full h-full object-cover", loading: "lazy"'
  - url: https://raw.githubusercontent.com/spree/spree-rails-storefront/main/storefront/app/helpers/spree/fonts_helper.rb
    quotes:
      - 'font_weights = (200..700).step(100).to_a'
      - 'stylesheet_link_tag "https://fonts.googleapis.com/css2?'
order: 3
---

For what the metric measures, see [Largest Contentful Paint](doc:concepts/web-performance/lcp). On Spree, look at the server's response time first: the Next.js storefront builds pages from the Store API, so a slow or distant API delays everything after it.

## Merge the December 2026 fixes

The storefront is copied into your project, so Spree's fixes do not reach you until you merge them. Two of them, from December 18, 2026, matter here:

- **Product, category, collection, policy and seller pages.** Every visit first asked the Store API whether the record exists, and that answer was never cached. Spree measured a time to first byte of 1.9 to 3.3 seconds at the 75th percentile. Each server instance now keeps the answer for five minutes.[^1]
- **The order confirmation page.** The order was fetched only after the page's JavaScript had loaded. On a throttled reload, LCP fell from 4.8 to 0.9 seconds.[^2]

If your copy is older, add Spree's repository as a remote named `upstream`, run `git fetch upstream`, then `git merge upstream/main`.[^3]

## Put the storefront next to the API

Spree also moved its demo's functions into the same region as its Store API. That is a hosting setting, so a copy of the storefront does not inherit it.[^1] On Vercel, set the function region in the project. Elsewhere, deploy both parts in one region.

## Give a self-hosted storefront a shared cache

The storefront marks its catalog queries `use cache: remote`.[^5] Hosting providers usually supply the storage behind that. If you host it yourself, you configure it with Next.js's `cacheHandlers`.[^4] If product pages are quick on one request and slow on the next, check this first.

## Cache the API and images at a CDN

Guest responses for products, categories and other read-only Store API endpoints can be cached at a CDN. If yours uses a custom cache key, it must include every header in the response's `Vary` list, among them country, currency and channel. Leave one out and shoppers can be shown another market's prices.[^6]

For images, Spree's own Cloudflare example has a cache rule for `/rails/active_storage/representations/`.[^7]

## Check the home page image

The large image on the home page is the image of the first collection in your order.[^8] It is served at full screen width and is probably the page's LCP element. If the home page alone is slow, replace that image before you touch code.

## Rails storefront (Spree 5)

- **The image banner section is lazy-loaded**, wherever you place it.[^9] At the top of a page it is usually the LCP image, and [lazy loading](doc:concepts/web-performance/lazy-loading) delays it. Override that partial for the first banner and use `loading: "eager"`.
- **Fonts come from Google as a stylesheet**, with all six weights from 200 to 700 for each font you choose.[^10] If headings and body use different fonts, switching to one halves that.
