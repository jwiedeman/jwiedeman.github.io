---
title: Common problems
summary: "Fixes for Spree guides that do nothing, images that return 400, product changes that appear late, shoppers hitting rate limits together, and a missing Tag Manager container."
status: proven
checked: 2026-12-30
sources:
  - url: https://spreecommerce.org/docs/developer/upgrades/spree-6-vs-older-versions
    quotes:
      - 'Spree 6 is a different platform from the Spree most tutorials, forum answers and AI models describe.'
      - 'the endpoint mapping from API v2 to API v3'
  - url: https://spreecommerce.org/docs/developer/storefront/nextjs/environment-variables
    quotes:
      - 'The storefront only loads images from a host it has been told about.'
      - 'pointing SPREE_IMAGES_URL at a bucket breaks images rather than fixing them'
      - 'A value without a protocol is ignored and the storefront allows only localhost.'
      - 'It is read when the storefront is built, so rebuild after changing it.'
      - 'If the image URLs point at localhost in production, the fix is on the Spree side: set SPREE_HOST.'
  - url: https://github.com/spree/storefront
    quotes:
      - 'are cached for up to 10 minutes, and the category list and store settings for up to an hour'
      - 'Every Store API call leaves from the storefront''s server, so Spree would count all shoppers as one visitor.'
      - 'New publishable keys are server-side by default; tick the setting on a key created before Spree 6.1.'
      - 'Run the storefront behind a proxy that sets x-forwarded-for'
  - url: https://spreecommerce.org/docs/user/settings/storefront
    quotes:
      - 'navigate to Settings → Storefront & checkout'
      - 'add it to your storefront’s environment variables as SPREE_WEBHOOK_SECRET, redeploy the storefront, then click Check again'
      - 'click Get a new key'
  - url: https://raw.githubusercontent.com/spree/storefront/main/.env.example
    quotes:
      - 'Prerendered pages read it at build time, so set it'
  - url: https://raw.githubusercontent.com/spree/storefront/main/Dockerfile
    quotes:
      - 'ARG VERCEL_ANALYTICS=""'
      - 'build argument; the runner stage keeps the same value for on-demand pages.'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/lib/analytics/gtm/GtmScript.tsx
    quotes:
      - 'const gtmId = process.env.GTM_ID;'
  - url: https://spreecommerce.org/docs/developer/storefront/nextjs/deployment
    quotes:
      - 'is read while the image is built, so passing it to docker run has no effect'
      - 'ARG SPREE_IMAGES_URL=""'
      - 'declare it next to them in the builder stage'
  - url: https://raw.githubusercontent.com/spree/storefront/main/next.config.ts
    quotes:
      - 'revalidate: 600, // 10 minutes until background revalidation'
      - 'expire: 86400, // 1 day'
      - 'so an idle entry can safely be served stale while'
  - url: https://raw.githubusercontent.com/spree/storefront/main/.dockerignore
    quotes:
      - '# env files (provide at runtime, not build time)'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/lib/analytics/klaviyo/KlaviyoScript.tsx
    quotes:
      - 'const companyId = process.env.KLAVIYO_COMPANY_ID?.trim();'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/components/layout/DocumentShell.tsx
    quotes:
      - 'const override = process.env.VERCEL_ANALYTICS?.trim().toLowerCase();'
      - '<AnalyticsScripts />'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/lib/analytics/scripts.tsx
    quotes:
      - 'server, where the vendors'' account ids are.'
order: 1
---

## A guide's instructions do nothing

The guide is probably for Spree 5 or older. Spree 6 is a different platform from the one most tutorials describe.[^1] Anything that edits an `.erb` view, a Rails layout or the asset pipeline to change the storefront has no effect on the Next.js one. Calls to `/api/v2` belong to the older versions too. See [what changed in version 6](doc:spree-commerce).

## Product images are missing

The browser gets `400` from `/_next/image`, with the message `"url" parameter is not allowed`. The storefront loads images only from the host in `SPREE_API_URL`, and Spree is returning image addresses on another host. This happens when Spree sits behind a CDN hostname, or when the storefront reaches Spree through an internal address.[^2]

Look at an image URL in a Store API response. Set `SPREE_IMAGES_URL` to its host, with `https://` in front, and rebuild the storefront. Three mistakes are common:[^2]

- Entering the S3 or R2 bucket address. Spree always serves images from its own host, so this breaks them.
- Leaving out the protocol. The value is ignored without it.
- Restarting without a rebuild. The setting is read at build time.

In Docker, `docker run` cannot set it. Add `ARG SPREE_IMAGES_URL=""` and `ENV SPREE_IMAGES_URL=$SPREE_IMAGES_URL` to the `builder` stage of the `Dockerfile`, which does not declare it, and pass it with `--build-arg`.[^8]

If the image URLs point at `localhost` in production, set `SPREE_HOST` on the Spree side instead.[^2]

## Product changes appear late

The storefront caches products and listings for up to 10 minutes, and the category list and store settings for up to an hour. Spree clears those caches through a signed webhook.[^3] If changes are late, the webhook is probably not working. Without it, a product nobody has opened for a while can be up to a day out of date: the first visitor gets the old copy while a new one is fetched.[^9]

Open **Settings → Storefront & checkout** and look at **Storefront sync**. If it says **Not working**, the storefront usually lacks its key. Copy the sync key into `SPREE_WEBHOOK_SECRET`, redeploy, and click **Check again**. The key is shown once; if it is lost, click **Get a new key**.[^4]

## Shoppers get rate-limit errors at busy times

All Store API calls come from the storefront's server, so Spree can count every shopper as one visitor and limit them together. The storefront forwards each shopper's IP address, but Spree uses it only if the publishable key is marked **Server-side key**.[^3]

Keys created before Spree 6.1 are not marked. Tick the setting under **Settings → API keys**. The storefront must also run behind a proxy that sets `x-forwarded-for`.[^3]

## Tag Manager is missing on a Docker deployment

Check that `GTM_ID` was present when the image was built, not only when it was started. Spree's example settings warn that prerendered pages read `VERCEL_ANALYTICS` at build time.[^5] `GTM_ID` is read the same way,[^7] by a server component inside the same document shell,[^12][^13] but the `Dockerfile` declares a build argument for the first and none for the second.[^6] An `.env` or `.env.local` file does not help, because `.dockerignore` keeps both out of the build.[^10]

Add `ARG GTM_ID=""` and `ENV GTM_ID=$GTM_ID` beside the `VERCEL_ANALYTICS` lines in both the `builder` and `runner` stages, and pass `--build-arg GTM_ID=GTM-XXXXXXX`. `KLAVIYO_COMPANY_ID` is read the same way[^11] and needs the same change. This comes from reading the code; we have not tested it.

## Other problems

- Item reports or revenue look wrong in Analytics: see [known faults in the events](doc:spree-commerce/with/google-tag-manager#known-faults-in-the-events).
- Staff cannot do anything after an upgrade: see [roles after an upgrade](doc:spree-commerce/admin/roles#after-an-upgrade-from-spree-5).
- Pages are slow or jump about: see [slow loading](doc:spree-commerce/troubleshoot/slow-loading) and [layout shift](doc:spree-commerce/troubleshoot/layout-shift).
