---
title: Events not firing
summary: "Prismic causes of missing or extra events: preview cookies, a variable name clash, slices without a wrapper, server components and preview addresses."
status: proven
checked: 2026-12-22
sources:
  - url: https://prismic.io/docs/previews
    quotes:
      - "Your preview route stores the token in the io.prismic.preview cookie"
      - "The preview session remains active until closed or expired."
      - "A button to exit the preview session"
      - "The toolbar appears in the bottom-left corner of a preview."
  - url: https://prismic.io/docs/fetch-content
    quotes:
      - "The page's user-provided identifier. Only present if the page type has a UID field."
      - "The page's language code."
      - "The page's tags."
      - "\"type\": \"blog_post\""
      - "\"slice_type\": \"quote\", \"variation\": \"default\""
  - url: https://raw.githubusercontent.com/prismicio/prismic-react/HEAD/src/SliceBoundary.tsx
    quotes:
      - "const comment = document.createComment(value)"
  - url: https://raw.githubusercontent.com/prismicio/prismic-react/HEAD/src/SliceZone.tsx
    quotes:
      - "if (!DEV) { return null }"
  - url: https://nextjs.org/docs/app/getting-started/server-and-client-components
    quotes:
      - "By default, layouts and pages are Server Components"
      - "When you need interactivity or browser APIs, you can use Client Components"
  - url: https://prismic.io/docs/sveltekit
    quotes:
      - "dynamically renders pages prefixed with /preview (e.g. /preview/about)"
  - url: https://raw.githubusercontent.com/prismicio/prismic-next/HEAD/src/SliceSimulator.tsx
    quotes:
      - "window.history.replaceState(null, \"\", url)"
  - url: https://raw.githubusercontent.com/prismicio/prismic-svelte/HEAD/src/kit/PrismicPreview.svelte
    quotes:
      - "goto(new URL(routePrefix + navigation.to.url.pathname, navigation.to.url.origin))"
order: 2
---

Prismic does not send events or load your tags, so most faults here are in the front end. For the general checks, see [events not firing](doc:concepts/tracking/events-not-firing). This page covers the causes that Prismic adds.

## Nothing fires, but only for you

You are probably still in a preview. The cookie `io.prismic.preview` marks a preview session, and the session stays active until it is closed or expires.[^1] If your site [skips tags in previews](doc:prismic/setup/add-scripts), as it should, your own browser sends nothing. Click the exit button in the Prismic toolbar at the bottom left,[^1] or test in a private window.

## The preview check never works

In a component that takes a prop named `document`, a common name for a Prismic page, `document.cookie` reads the prop and not the browser's cookies. Write `window.document.cookie`, or rename the prop to `page`.

## Page details are missing or wrong

These come from the Prismic page object,[^2] and each has a trap:

| Property | Watch for |
|---|---|
| `type` | The page type's API ID, not its label |
| `uid` | `null` if the page type has no UID field |
| `lang` | A locale code such as `en-us`. Map it if your reports use `en` |
| `tags` | A list. Join it into text if the tool expects a string |

## Slice events do not fire

**There is no element to select.** `<SliceZone>` in React marks where a slice starts and ends with HTML comments only.[^3] It adds no wrapper and no attributes. Put your own on the outer element of each slice component:

```tsx
<section
  data-slice-type={slice.slice_type}
  data-slice-variation={slice.variation}
>
```

Both values are in the API response.[^2] Track by these rather than by CSS class, and a redesign will not break the reports.

**The click handler has nowhere to run.** Components in the Next.js App Router run on the server unless you say otherwise.[^5] A slice with `onClick` or `useEffect` needs `"use client"` at the top of its file. To keep the slice on the server, listen for clicks once in the layout and read the attributes above.

**The slice is not on the page.** One without a component renders nothing in production and gives no error.[^4] See [missing slices](doc:prismic/troubleshoot/common-problems#a-slice-is-in-prismic-but-not-on-the-page).

## Too many page views, or strange addresses

| In the reports | Source |
|---|---|
| `/slice-simulator` with a long `state` parameter | Page Builder thumbnails. In Next.js each edit also rewrites the address through the browser history,[^7] which a tag that follows history changes can count as a page |
| Paths that begin with `/preview/` | Preview sessions on SvelteKit, which serves previewed pages under that prefix[^6] and adds it to the links followed from them[^8] |

Both mean the script runs where it should not. Fix the [preview check](doc:prismic/setup/add-scripts) first, and filter those paths out of old data.
