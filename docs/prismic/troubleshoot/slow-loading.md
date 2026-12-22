---
title: Slow loading (LCP)
summary: What Prismic already does for images, what its image components leave to you in Next.js, Nuxt and SvelteKit, and how to stop waiting for the API.
status: proven
checked: 2026-12-22
sources:
  - url: https://prismic.io/docs/fields/image
    quotes:
      - "All images distributed through the API have an auto=compress,format URL parameter."
      - "serves the most efficient format (usually AVIF)"
      - "It's best not to compress your images before serving them with imgix."
      - "To disable formatting and compression, set auto: null in your imgixParams."
  - url: https://nextjs.org/docs/app/api-reference/components/image
    quotes:
      - "In most cases, use loading=\"eager\" for an above-the-fold image to disable lazy loading. Add fetchPriority=\"high\""
      - "Starting with Next.js 16, the priority property is deprecated."
      - "// Defaults to lazy"
      - "Without sizes, on an image with a width: Next.js generates a limited srcset (e.g. 1x, 2x), suitable for fixed-size images."
  - url: https://raw.githubusercontent.com/prismicio/prismic-next/HEAD/src/PrismicNextImage.tsx
    quotes:
      - "It uses an Imgix URL-based loader by default."
      - "let resolvedWidth = castedWidth ?? field.dimensions.width"
  - url: https://prismic.io/docs/technical-reference/prismicio-react/v3
    quotes:
      - "The index of the slice in the slice zone."
  - url: https://raw.githubusercontent.com/prismicio/prismic-vue/HEAD/src/PrismicImage.vue
    quotes:
      - "the following widths will be used: 640, 750, 828, 1080, 1200, 1920, 2048, 3840."
      - "return { src, srcSet, alt: props.alt ?? (props.field.alt || props.fallbackAlt), width: Math.round(resolvedWidth), height: Math.round(resolvedHeight), }"
  - url: https://raw.githubusercontent.com/prismicio/prismic-svelte/HEAD/src/PrismicImage.svelte
    quotes:
      - "used: 640, 750, 828, 1080, 1200, 1920, 2048, 3840."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
    quotes:
      - "If the sizes attribute is not provided, it has a default value of 100vw (the viewport width)."
  - url: https://prismic.io/docs/nextjs
    quotes:
      - "getPage() caches the page with use cache and cacheLife(\"max\")."
      - "it uses revalidatePrismicPages() to clear the cached pages that use the changed content"
  - url: https://raw.githubusercontent.com/prismicio/prismic-client/HEAD/src/Client.ts
    quotes:
      - "const REPOSITORY_CACHE_TTL = 5000"
      - "const MAX_PAGE_SIZE = 100"
      - "const GET_ALL_QUERY_DELAY = 500"
      - "const masterRef = await this.getMasterRef(params)"
      - "await new Promise((res) => setTimeout(res, GET_ALL_QUERY_DELAY))"
  - url: https://prismic.io/docs/fetch-content
    quotes:
      - "If you do not need all matching pages at once, use the paginated get methods instead for better performance."
  - url: https://prismic.io/docs/technical-reference/prismicio-vue/v6
    quotes:
      - "The index of the slice in the slice zone."
  - url: https://prismic.io/docs/technical-reference/prismicio-svelte/v3
    quotes:
      - "The index of the slice in the slice zone."
order: 3
---

The largest element on a Prismic page is often the image in the first slice. Prismic already compresses it, so the usual faults are that it loads too late or too large. Both are set in your slice component. For what LCP measures, see [Largest Contentful Paint](doc:concepts/web-performance/lcp).

## What Prismic does for you

Every image address from the API carries `auto=compress,format`, which compresses the file and picks an efficient format, usually AVIF. Upload the original: an image compressed beforehand can come out worse and larger.[^1] If your images arrive as plain JPEG or PNG, look for `auto: null` in a component's `imgixParams`, which switches this off.[^1]

## Load the first slice's image early

An editor can put any slice first, so do not mark the hero slice as important by name. Every slice component receives `index`, its position on the page, in React,[^4] Vue[^11] and Svelte.[^12] Use that.

**Next.js.** `<PrismicNextImage>` is built on `next/image`, which loads lazily unless told otherwise.[^2] That is wrong for the first image:

```tsx
<PrismicNextImage
  field={slice.primary.image}
  sizes="100vw"
  loading={index === 0 ? "eager" : "lazy"}
  fetchPriority={index === 0 ? "high" : "auto"}
/>
```

Older code uses `priority`, which is deprecated since Next.js 16.[^2]

**Nuxt and SvelteKit.** The fault is the reverse. `<PrismicImage>` prints an ordinary image tag with a source, alternative text, width and height, and does not set `loading`.[^5][^6] Every image on the page then competes with the first. Add `loading="lazy"` to all but the first slice, and `fetchpriority="high"` to the first.

## Always set `sizes`

**Next.js.** Without a `width`, the component uses the full width of the uploaded original.[^3] Without `sizes`, `next/image` then treats that as a fixed size and offers only 1x and 2x versions of it.[^2] A phone can receive a file meant for a desktop. Set `sizes` on every image that CSS scales.

**Nuxt and SvelteKit.** The component offers widths from 640 to 3840 pixels.[^5][^6] The browser assumes the image fills the window unless `sizes` says otherwise,[^7] so a three-column card downloads about three times the width it needs. For a card, something like `sizes="(max-width: 768px) 100vw, 33vw"` is right.

The Next.js component asks Prismic's image service for each size directly, not the Next.js image optimizer.[^3] Moving hosts or paying for image optimization there will not change these images.

## Do not wait for the API on every visit

If the server is slow to answer, the image starts late whatever its settings. A page rendered on request waits for Prismic once or twice. Before the query, the client asks which content version is current. Each client object remembers the answer for only five seconds.[^9]

- **Next.js:** Prismic's current setup caches each page with the Next.js `max` cache profile, and a [webhook](doc:prismic/troubleshoot/common-problems#a-published-change-does-not-show-on-the-site) clears it when content changes.[^8] An older project may lack this.
- **Nuxt and SvelteKit:** build the pages in advance, or cache them at your host.
- **All three:** keep `getAll` methods out of pages rendered on request. They fetch 100 pages at a time and pause half a second between uncached requests.[^9] For a list, fetch one page of results.[^10]
