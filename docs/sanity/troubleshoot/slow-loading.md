---
title: Slow loading
summary: Never use the plain image URL, query the API CDN for visitor traffic, and ask only for the fields a page needs.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.sanity.io/docs/apis-and-sdks/image-urls
    quotes:
      - "If you fetch this, you will be served the original asset."
      - "content managers are advised to upload full-resolution assets"
      - "Set auto=format to automatically return an image in the most optimized format supported by the browser"
      - "Small images get scaled up to the width or height you specify. To avoid this use &fit=max."
      - "you get a tremendous performance boost if your front end limits the number of sizes and crops you ask for"
      - "The first few requests for an AVIF may get the second best option"
  - url: https://www.sanity.io/docs/apis-and-sdks/asset-cdn
    quotes:
      - "The first request for an asset or image transformation is slower, because the CDN doesn't have a cached copy yet."
      - "Image responses larger than 10 MB currently can't be cached in the CDN, so they're served uncached on every request."
  - url: https://www.sanity.io/docs/nextjs/next-sanity-image-component
    quotes:
      - "the built-in loader bypasses the Next.js optimization proxy entirely"
      - "Your Next.js server doesn't process the images"
      - "Sets auto=format so the CDN returns the best format the browser supports"
      - "lazy loading, srcSet generation, preloading, and layout stability"
  - url: https://nextjs.org/docs/app/api-reference/components/image
    quotes:
      - "// Defaults to lazy"
      - "for an above-the-fold image to disable lazy loading"
      - "to ask the browser to prioritize that request over other images"
      - "CSS is used to make the image responsive"
      - "If sizes is missing, the browser assumes the image will be as wide as the viewport (100vw)."
  - url: https://www.sanity.io/docs/content-lake/api-cdn
    quotes:
      - "requests are slower because each one reaches the backend"
      - "If you fetch content from a browser, use the API CDN so your requests can scale."
      - "For static builds, integrations with Sanity, or webhook handlers, use the live API so you capture the latest saved content."
      - "Responses larger than 10 MB are not cached."
      - "Caching is segmented for each unique authentication token."
      - "500 requests per second per IP"
      - "static site generators that fetch many pages at build time can exceed the 500 concurrent query limit"
  - url: https://www.sanity.io/docs/nextjs/query-content-nextjs
    quotes:
      - "For ISR, set useCdn: false on the client you fetch with, so revalidation doesn't return content cached by the Sanity CDN"
  - url: https://www.sanity.io/docs/developer-guides/high-performance-groq
    quotes:
      - "Inefficient filtering may not become apparent until your dataset reaches a certain size"
      - "needlessly repeating the -> operator will perform that subquery over and over"
      - "It is particularly expensive to use -> inside a filter expression"
      - "However, this may be returning significantly more data than required."
      - "The rest of the metadata on the asset record may not be used by your frontend and adds bloat"
      - "the performance is directly related to the number of results that are skipped"
  - url: https://nextjs.org/docs/app/guides/draft-mode
    quotes:
      - "While an editor is in Draft Mode, cached or pre-rendered content is bypassed"
---

If the server answers slowly, look at the queries. If it answers quickly and the main picture is late, look at the images. [LCP](doc:concepts/web-performance/lcp) shows how to tell the two apart.

Measure in a private window. Draft mode skips the caches,[^8] so a page is slower for an editor than for a visitor.

## Images

The URL stored with an asset delivers the original file, and editors are encouraged to upload at full resolution.[^1] A query with `image.asset->url` put straight into an `<img>` can therefore send a photo of many megabytes.

Always add parameters to the URL, by hand or with the `@sanity/image-url` builder:

```
https://cdn.sanity.io/images/<project>/<dataset>/<file>.jpg?w=1200&auto=format&fit=max
```

- `auto=format` sends AVIF or WebP to browsers that can use them. The first few requests may still get WebP or JPEG while the AVIF is made, so do not judge by one test.[^1]
- `fit=max` stops small images from being enlarged.[^1]
- Use the same few widths everywhere. Each new size or crop has to be made on first request.[^1][^2]
- An image response over 10 MB is never cached.[^2]

### In Next.js

`Image` from `next-sanity/image` sets the format and sizes for you, and sends the browser straight to Sanity's CDN. The plain `next/image` component passes pictures through your own server unless you give it a loader, which repeats work Sanity has already done.[^3]

Both load images lazily, which is wrong for the picture at the top. Give that one `loading="eager"` and `fetchPriority="high"`. If the picture uses `fill` or CSS changes its width, set `sizes` as well, or the browser assumes it fills the screen and may fetch too large a file.[^4]

## Use the API CDN in the right place

`useCdn: true` queries Sanity's cache, and `useCdn: false` queries the database each time, which is slower.[^5]

| Where the query runs | Setting |
|---|---|
| In the browser, or on the server for each visit | `true`[^5] |
| In a static build or webhook handler | `false`, to get the newest content[^5] |
| In pages rebuilt on a timer (ISR) | `false`, or the rebuild may store an old copy[^6] |

Two things quietly defeat this cache. Each token has its own copy, so use one token for the site, not one per user. Responses over 10 MB are not stored at all.[^5]

A large static build that gets status 429 has gone over one of two limits: 500 queries at once for a dataset, or 500 requests a second from one address.[^5] Limit how many pages build in parallel.

## Queries that slow down as content grows

A bad query is fast on a small test dataset and slows down once there are thousands of documents.[^7] The usual culprits:

- **`...` in a list.** It returns every field of every document. Name the fields you show.
- **`->` in a filter**, as in `author->name == "Ann"`. Compare `author._ref` with an ID instead.
- **The same reference followed several times.** Each `->` is a query of its own. Follow it once and take all the fields together.
- **`image.asset->` for every picture.** It fetches metadata you may not use. The plain `image` field is enough to build a URL.
- **Deep pages**, such as `[10000..10100]`. The time grows with the number of skipped results. Sort by a field such as `_id` and filter for values after the last one shown instead.

Sanity explains each case in its GROQ performance guide.[^7]
