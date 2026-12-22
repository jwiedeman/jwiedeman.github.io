---
title: Common problems
summary: Causes and fixes for failed previews, stale pages, missing slices, empty links and API errors on a Prismic site.
status: proven
checked: 2026-12-22
sources:
  - url: https://prismic.io/docs/previews
    quotes:
      - "If the Page Builder shows \"We can't display your website,\""
      - "Content-Security-Policy: frame-ancestors 'self' https://*.prismic.io"
      - "A repository holds one, and each change replaces it."
  - url: https://prismic.io/docs/slices
    quotes:
      - "Common symptoms include a blank simulator or errors in the browser network tab, such as 401 Unauthorized responses on /_next/static/... files."
      - "x-vercel-set-bypass-cookie=samesitenone"
      - "Update your slice simulator or live preview URL to include both query parameters"
  - url: https://prismic.io/docs/nextjs
    quotes:
      - "Register the endpoint as a webhook so Prismic calls it when content is published or unpublished."
      - "The prismic init command creates a /api/revalidate Route Handler."
      - "Once your website is deployed, update the simulator URL to your production domain."
  - url: https://prismic.io/docs/webhooks
    quotes:
      - "Prismic will automatically disable a webhook if it fails five times consecutively."
      - "If your server responds with anything other than a 200 response, the delivery will be re-attempted every 10 minutes up to 5 times."
      - "to see all events from the past 30 days"
  - url: https://prismic.io/docs/content-modeling
    quotes:
      - "The Content API will not reflect the content model changes until at least one page is published or archived."
      - "If the API ID is changed, existing content is not transferred."
      - "we recommend updating the field's label while keeping its API ID"
  - url: https://raw.githubusercontent.com/prismicio/prismic-react/HEAD/src/SliceZone.tsx
    quotes:
      - "if (!DEV) { return null }"
      - "[SliceZone] Could not find a component for slice type"
  - url: https://prismic.io/docs/content-api
    quotes:
      - "If no routes option is specified, the url property will be null."
      - "By default, the API will return content from your master locale."
      - "The rate limit for the Content API is 200 requests per second."
      - "Cached queries have no rate limit."
      - "the kit will automatically retry the query after one second"
      - "The default is 20, and the maximum is 100."
  - url: https://prismic.io/docs/routes
    quotes:
      - "A link or content relationship is broken if the field's linked page is archived or deleted. The API does not have a URL to return in this case."
      - "Your routes must match your framework's file-system routes."
      - "brokenRoute: \"/404\""
  - url: https://raw.githubusercontent.com/prismicio/prismic-client/HEAD/src/Client.ts
    quotes:
      - "throw new NotFoundError(\"No documents were returned\", response.url, undefined)"
      - "Now retrying with the latest master ref"
      - "If you were previewing content, the response will not include draft content."
      - "case 401: { const json = await response.clone().json() throw new ForbiddenError(json.message, url, json)"
  - url: https://prismic.io/docs/slice-machine
    quotes:
      - "Starting in Chrome 142, local network access restrictions stop public websites from accessing private network resources without permission."
      - "go to Settings > Privacy and security > Site settings and give prismic.io Local network access"
      - "Uninstalls Slice Machine and your project's adapter."
      - "You will lose local changes that are not committed in Git or pushed to Prismic."
  - url: https://prismic.io/docs/billing
    quotes:
      - "the repository will be locked until usage is reduced or a paid plan is selected"
      - "recent activity might take up to 24 hours to appear in the dashboard or logs"
  - url: https://prismic.io/docs/nuxt
    quotes:
      - "If you deploy your website with nuxt generate, it needs to rebuild when content changes in Prismic."
  - url: https://prismic.io/docs/sveltekit
    quotes:
      - "Your website needs to rebuild when content changes in Prismic."
order: 1
---

## Previews do not load in the Page Builder

**"We can't display your website", or "Error" in place of slices.** Your site forbids other sites to frame it. Remove `X-Frame-Options` and send this instead, adding to the policy you already have:[^1]

```
Content-Security-Policy: frame-ancestors 'self' https://*.prismic.io
```

**It works on localhost but not on Vercel.** With a bypass token alone, Vercel's Deployment Protection lets the first request through and then blocks the page's own files with 401 errors. Add both `x-vercel-protection-bypass=YOUR_TOKEN` and `x-vercel-set-bypass-cookie=samesitenone` to the simulator URL.[^2]

**It works only for one developer.** A repository stores a single slice simulator URL, and each change replaces the last.[^1] If someone set it to `localhost`, every editor's thumbnails point there. Set it to the production domain after deploying.[^3]

## A published change does not show on the site

Prismic has the new version, but the site is serving a cached or prebuilt page. What has to happen depends on the framework:

- **Next.js:** a webhook must call your `/api/revalidate` route. `prismic init` creates the route, but you register the webhook yourself.[^3]
- **Nuxt with `nuxt generate`:** a webhook must start a new build.[^12]
- **SvelteKit:** Prismic's setup also rebuilds the site through a webhook.[^13]

If this used to work, open [[fact:prismic#webhooks_path]]. Prismic retries a failed call every 10 minutes, up to five times, and turns the webhook off after five failures in a row. The logs there go back 30 days.[^4] A site that was down for an hour can leave you with a disabled webhook and pages that stay old until someone notices.

## A model change is missing or content disappeared

**The API still returns the old fields.** Model changes reach the API only after at least one page is published or archived.[^5] Publish any page.

**A field came back empty after a rename.** Changing a field's API ID makes a new, empty field, and the old content does not move across. Change the label instead and leave the ID alone.[^5]

## A slice is in Prismic but not on the page

The project has no component for that slice type. In React, `<SliceZone>` shows a "Could not find a component" notice during development but renders nothing in production, so the section vanishes without an error.[^6] Pull the models, add the component, and check that it is exported from the slices index file.

## Links are empty

- **Every link of one page type:** no route matches the type. Without `routes`, `url` is `null`.[^7] Add the type to `prismic.config.json`, with a path that matches your framework's own routes.[^8]
- **One link:** the page it points to was archived or deleted. Set the client's `brokenRoute` option, for example to `/404`, to give these links an address.[^8]

## API errors and missing results

| What you see | Cause | Fix |
|---|---|---|
| `No documents were returned` | Nothing published matches the query.[^9] A page in another language does not match, because the API returns only the master locale by default[^7] | Publish the page, or pass `lang` |
| Only 20 results | 20 is the default page size, and 100 the maximum[^7] | Set `pageSize`, or use a `getAll` method |
| `ForbiddenError` | The API answered 401[^9] | Check the access token, and whether the API is [private](doc:prismic/admin/access-overview#who-can-read-the-content) |
| "Now retrying with the latest master ref" | The content reference in use is invalid or has expired. In a preview, the page then shows published content, not the draft[^9] | Start the preview again |
| Rate limiting | More than 200 uncached requests a second. Cached queries do not count[^7] | Use `@prismicio/client`, which reads from the cache and retries after a second.[^7] Space out large builds |
| The whole repository is locked | A Free plan went over its limits[^11] | Upgrade, or reduce usage. The usage figures can be 24 hours behind[^11] |

## Slice Machine shows "Oops" at login

Since version 142, Chrome blocks public sites from reaching your own machine unless you allow it. Give `prismic.io` **Local network access** in Chrome's site settings.[^10]

Slice Machine is deprecated, so this may be the moment to leave it. Push or commit your changes first, or they are lost, then run `npx prismic init`. The command converts the configuration and uninstalls Slice Machine.[^10]
