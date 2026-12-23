---
title: Common problems
summary: Published changes that do not appear, missing linked entries, a blank live preview, API errors and other faults that come from Contentful rather than your front end.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/content-delivery/includes-links.md
    quotes:
      - "The linked entry is not published (CDA only shows published content)"
      - "The linked entry/asset was deleted"
      - "Unresolvable links remain as link stubs in the response"
      - "Maximum include depth is **10**."
  - url: https://github.com/contentful/contentful.js/blob/master/ADVANCED.md
    quotes:
      - "The link resolution is applied to one level deep by default."
      - "you can use the chain modifier `withoutUnresolvableLinks`"
  - url: https://github.com/contentful/contentful.js/blob/master/README.md
    quotes:
      - "- **Is the library doing any caching?** No"
      - "By default, this library is retrying requests which resulted in a 500 server error and 429 rate limit response."
      - "Optional number of retries before failure."
      - "Set the environment that the API key has access to."
  - url: https://nextjs.org/docs/app/api-reference/functions/revalidateTag
    quotes:
      - "Pass { expire: 0 } to expire the data immediately"
      - "for example a webhook or another service calling a Route Handler"
      - "to mark data as stale and use stale-while-revalidate semantics"
      - "Tags must first be assigned to cached data."
      - "Using the next.tags option with fetch for caching external API requests"
      - "Using cacheTag inside cached functions or components"
  - url: https://github.com/contentful/template-blog-webapp-nextjs/blob/main/config/headers.js
    quotes:
      - "frame-ancestors 'self' https://app.contentful.com https://app.eu.contentful.com"
      - "value: 'SAMEORIGIN'"
  - url: https://www.w3.org/TR/CSP3/
    quotes:
      - "then the ``X-Frame-Options`` header will be ignored"
  - url: https://github.com/contentful/template-blog-webapp-nextjs/blob/main/src/app/api/enable-draft/route.ts
    quotes:
      - "sameSite: 'none'"
      - "name: '__prerender_bypass'"
  - url: https://github.com/contentful/live-preview/blob/main/README.md
    quotes:
      - "Live updates works only with untransformed data."
      - "Due some security settings the draft mode is not always shared with the iframe."
      - "can cause Next.js to load the SDK singleton twice"
      - "avoid importing from `@contentful/live-preview` in server modules"
      - "We currently do not support multiple locales within a single GraphQL query or a single CPA response."
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/authentication.md
    quotes:
      - "| Content Delivery | `cdn.contentful.com` | `cdn.eu.contentful.com` |"
      - "| Content Preview | `preview.contentful.com` | `preview.eu.contentful.com` |"
      - "Same endpoints as CDA but returns draft and changed content. Never expose in client-side code."
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/http-conventions.md
    quotes:
      - "| `limit` | 100 | 1000 | Items per page |"
      - "| 401 | `AccessTokenInvalid` | Invalid or expired token | Check/refresh token |"
      - "| 404 | `NotFound` | Resource doesn't exist | Check IDs |"
      - "- **Default**: 78 requests/second per space (varies by plan)"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/graphql/overview.md
    quotes:
      - "- **Max complexity**: 11,000 points"
      - "Collection queries cost more than single-entry queries"
  - url: https://github.com/contentful/rich-text/blob/master/packages/rich-text-react-renderer/src/index.tsx
    quotes:
      - "type: {node.nodeType} id: {node.data.target.sys.id}"
      - "[BLOCKS.EMBEDDED_ENTRY]: (node, children) => <div>{children}</div>"
  - url: https://github.com/contentful/rich-text/blob/master/packages/rich-text-react-renderer/src/util/nodeListToReactComponents.tsx
    quotes:
      - "if (!node.nodeType || !renderNode[node.nodeType]) { return <>{children}</>; }"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/content-delivery/localization.md
    quotes:
      - "Contentful returns the fallback locale's value instead"
  - url: https://github.com/contentful/live-preview/blob/main/packages/content-source-maps/README.md
    quotes:
      - "e.g. when being used for CSS values, for dates or URL content"
      - "Encoding will be skipped on these formats"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-guide/references/lexicon.md
    quotes:
      - "Default alias ID `master`; it cannot be deleted or renamed."
      - "Static identifier that points to a target environment and can be switched without changing client-facing IDs."
  - url: https://github.com/contentful/contentful-management.js/blob/master/lib/entities/webhook.ts
    quotes:
      - "Topics the webhook wants to subscribe to"
order: 1
---

First find out which side is at fault. Request the entry straight from the API:

```bash
curl "https://cdn.contentful.com/spaces/SPACE_ID/environments/master/entries/ENTRY_ID" \
  -H "Authorization: Bearer DELIVERY_TOKEN"
```

If the answer is right, the fault is in your front end or its cache. If it is wrong, the cause is below.

## A published change does not show

The Contentful JavaScript library does no caching of its own,[^3] so an old page usually comes from your framework or host. A Contentful webhook can call an address of yours when chosen events happen.[^17] Use one to tell the site what changed. In Next.js, call `revalidateTag(tag, { expire: 0 })` in the route that receives the webhook.[^4] With the more common `'max'` setting, the next visitor still gets the old page.[^4] Neither does anything unless the data was tagged when it was fetched: `next.tags` on a plain `fetch`, or `cacheTag` in a cached function that calls the Contentful library.[^4]

Also check which environment the site reads. The library uses `master` unless told otherwise.[^3] `master` can be an alias, a fixed name that points to another environment and can be switched,[^16] so the entry you edited may be in an environment the site does not use.

## A linked entry or image is missing

The page fails on something like `post.fields.author.fields.name`, or a section is empty. The link was not resolved, usually for one of two reasons:

- **The linked item is not published, or was deleted.** The Delivery API returns only published content, and leaves a bare link where the entry should be.[^1] It works in preview, which makes this easy to miss. Publish the linked item as well.
- **It is too deep.** One level of links is resolved by default.[^2] Raise `include`, up to 10.[^1]

An editor can unpublish a linked entry at any time, so code has to survive it. The library's `withoutUnresolvableLinks` modifier removes dead links from the response.[^2]

## Live preview is blank

Your site is refusing to be framed. Its Content Security Policy has to allow Contentful's app, as Contentful's own Next.js template does:[^5]

```
Content-Security-Policy: frame-ancestors 'self' https://app.contentful.com https://app.eu.contentful.com
```

An `X-Frame-Options` header on its own blocks the pane. Browsers ignore it once `frame-ancestors` is present,[^6] and the template sends both.[^5]

If the pane loads but shows published content instead of the draft, the draft mode cookie may not be reaching the iframe, a problem Contentful documents.[^8] Its template works around it by setting Next.js's `__prerender_bypass` cookie again with `sameSite: 'none'`.[^7]

## Live preview does not update as you type

- The data was changed before it reached the hook. Live updates need the API response in its original form. Transform it afterward.[^8]
- The response holds several locales, which is not supported.[^8]
- In the Next.js App Router, from version 4.9.13 of `@contentful/live-preview`, importing the package in server code can load it twice. Updates stop, and complex previews can crash. Contentful's workaround is to keep that import out of server modules.[^8]

## The API returns an error

| Answer | Look at |
|---|---|
| 401 | The token.[^10] Delivery and preview use different tokens and different hosts[^9] |
| 404 | The space, environment and entry IDs.[^10] An unpublished entry is missing from the Delivery API[^1] |
| 429 | Too many requests. Contentful's API guide gives a default of 78 a second for the Delivery API, varying by plan.[^10] The JavaScript library retries, five times by default,[^3] so this mostly shows up as a slow or failed build. Fetch lists, not one entry at a time |
| GraphQL complexity error | The query is over 11,000 points. Collections cost the most, so set a small `limit` on each[^11] |

Accounts in the EU region have their own hosts, such as `cdn.eu.contentful.com` and `preview.eu.contentful.com`.[^9] Never put the preview token in browser code. It exposes drafts.[^9]

## Only 100 entries arrive

That is the default page size. Ask for up to 1,000 with `limit`, and use `skip` for the rest.[^10]

## Rich Text shows an ID, or nothing

The React renderer does not know what your embedded items should look like. An inline entry prints as `type: embedded-entry-inline id: …`, and a block entry becomes an empty `<div>`.[^12] An embedded image has no default either, so it shows nothing at all.[^12][^13] Pass a function for each kind in `renderNode`. [Layout shift](doc:contentful/troubleshoot/layout-shift#images-inside-rich-text) has one for images.

## Text is in the wrong language

If a field has no value in the locale you asked for, Contentful returns the fallback locale's value and no error.[^14] Request `locale=*` to see which translations exist.

## A value looks right but does not match

In preview, text can contain invisible characters. They can cause trouble in CSS values, dates and URLs, although Contentful skips ISO dates, some other date formats and URLs when it adds them.[^15] See [hidden characters in preview text](doc:contentful/setup/add-scripts#hidden-characters-in-preview-text).
