---
title: Slow loading (LCP)
summary: The API cache is off by default, clearing it automatically stops CDNs from keeping responses, and images are resized on first request.
status: proven
checked: 2026-12-22
sources:
  - url: https://directus.com/docs/configuration/cache
    quotes:
      - "Whether or not data caching is enabled. false"
      - "How long the data cache is persisted. 5m"
      - "Automatically purge the data cache on actions that manipulate the data. false"
      - "Current user ID (or null for unauthenticated requests)"
      - "If set, returns the cache status in the configured header."
      - "Where to store the cache data. Either memory , redis"
      - "Environment variables are configurable for Directus Enterprise Cloud projects via our Customer Success team."
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/utils/get-cache-headers.ts
    quotes:
      - "if (globalCacheSettings && env.CACHE_AUTO_PURGE) return 'no-cache';"
      - "const access = !!req.accountability?.role === false ? 'public' : 'private';"
  - url: https://directus.com/docs/api/query-parameters
    quotes:
      - "we recommend only requesting specific fields in production"
  - url: https://directus.com/docs/guides/files/transform
    quotes:
      - "Directus allows you to transform assets using URL query parameters."
      - "If a processed asset does not yet exist, it is dynamically generated, stored, and returned."
      - "Will try to format it in webp or avif if the browser supports it, otherwise it will fallback to jpg."
      - "you can restrict the transformations to a set of presets"
  - url: https://directus.com/docs/configuration/files
    quotes:
      - "How long assets will be cached for in the browser."
      - "value of the Cache-Control header. 30d"
      - "limits the source image. A request to transform a larger image is rejected."
      - "The max pixel dimensions size (width/height) that is allowed to be transformed. 6000"
      - "to force CDNs to revalidate assets on every request"
      - "How many file transformations can be done simultaneously. 25"
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/controllers/assets.ts
    quotes:
      - "getCacheControlHeader(req, env.ASSETS_CACHE_TTL, false, true)"
      - "vary.push('Accept');"
  - url: https://directus.com/docs/self-hosting/requirements
    quotes:
      - "1x 0.25 vCPU / 512 MB, although the recommended minimum is 2x 1 vCPU / 2GB"
      - "is a requirement with horizontally scaling your Directus instance"
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/middleware/respond.ts
    quotes:
      - "// Don't cache anything by default res.setHeader('Cache-Control', 'no-cache');"
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/utils/permissions-cacheable.ts
    quotes:
      - "Check if the read permissions for a collection contain the dynamic variable $NOW. If they do, the permissions are not cacheable."
order: 3
---

Directus can slow a page in two places: the API response your front end waits for, and the image it shows. Find out which one it is first. [LCP](doc:concepts/web-performance/lcp) explains how to split the time.

If your site is built in advance, visitors never wait for the API. Go straight to the images.

## Wait less for the API

**Ask for less.** Name the fields you print. Directus itself advises against wildcards in production.[^3] A request such as `fields=*.*.*` loads relations inside relations, whether you print them or not.

**Turn on the cache.** It is off by default, and keeps responses for five minutes once enabled:[^1]

```bash
CACHE_ENABLED=true
CACHE_TTL=5m
CACHE_STATUS_HEADER=X-Cache-Status
```

The last line adds a header that says `HIT` or `MISS`, so you can see whether it works. The cache is kept separately for each user.[^1] Let all public pages use the Public role, or one shared token, so that they share entries. With more than one Directus container you need Redis.[^7] On Directus Cloud, only Enterprise customers can have these variables changed.[^1]

A read rule that uses `$NOW`, such as "publish date is in the past", turns the cache off for that collection. The cache documentation does not mention this. It comes from the source code.[^9] To keep the cache, use a status field and let a scheduled flow change it.

**Decide how content gets refreshed.** By default, an edit does not clear the cache, so the site can be five minutes behind. `CACHE_AUTO_PURGE=true` clears it on every change.[^1] The cost is not on the cache documentation page: the source code then sends `Cache-Control: no-cache` with every API response, so CDNs and browsers check with Directus each time.[^2]

| You want | Use |
|---|---|
| Editors to see changes at once, one server region | `CACHE_AUTO_PURGE=true` |
| A CDN to answer for the API | `CACHE_ENABLED=true` with auto-purge off, and requests without a token. Accept content as old as `CACHE_TTL` |

With the cache off, API responses say `no-cache` by default,[^8] and responses to a user with a role are marked `private`.[^2] A CDN that follows these headers answers for neither.

**Check the server size.** The minimum of a quarter of a CPU and 512 MB runs, but Directus recommends two instances with one CPU and 2 GB each.[^7]

## Make images smaller

Files are served in their original size unless you ask for another one. Add the size and format to the address:[^4]

```text
https://directus.example.com/assets/<file-id>?width=1200&quality=75&format=auto
```

`format=auto` picks AVIF or WebP if the browser supports it.[^4] What to load early, and which sizes to offer, is the same as on any site: see [image optimization](doc:concepts/web-performance/image-optimization).

Four things are particular to Directus:

- **The first visitor waits.** A new size is created on its first request and then stored.[^4] After publishing, open the page once yourself. Use the same few sizes everywhere, or restrict the project to presets.[^4]
- **A token keeps images out of the CDN.** For a user with a role, the source code marks the response `private`,[^2][^6] which tells [shared caches](doc:concepts/web-performance/caching) not to store it. Serve public images from a [public folder](doc:directus/admin/roles#set-up-a-public-sites-access) without a token.
- **Replaced images stay old.** Browsers keep files for 30 days.[^5] Upload a new file, which gets a new address, or set `ASSETS_CACHE_REVALIDATE=true` and accept one extra check per request.
- **Very large originals fail.** An image over 6,000 pixels on either side cannot be resized, and the request is rejected.[^5]

A CDN in front of `format=auto` must respect the `Vary: Accept` header that Directus sends.[^6] If it does not, one browser's AVIF can reach another that cannot show it. In that case, ask for `format=webp`.

These samples were not run against a live project.
