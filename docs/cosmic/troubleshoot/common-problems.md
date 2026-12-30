---
title: Common problems
summary: Empty lists that crash a build, drafts on the live site, old content after publishing, webhooks that stay silent, and API errors that mean a billing limit.
status: proven
checked: 2026-12-30
sources:
  - url: https://www.cosmicjs.com/openapi.json
    quotes:
      - "No Objects matched the query."
      - "No objects found for your query in bucket 'my-bucket'"
      - "an unrecognized path under `/v3` currently answers `200` with a body of"
      - "Guarantees you see writes you just made, at the cost of higher latency."
      - "Set to `true` to fire the corresponding webhook for this action."
  - url: https://raw.githubusercontent.com/cosmicjs/cosmic-sdk-js/main/src/utils/request.promise.handler.ts
    quotes:
      - "const err = new Error(errorData?.message || `HTTP ${response.status}`);"
      - "if (!response.ok) {"
      - "(err as any).response = { data: errorData };"
  - url: https://www.cosmicjs.com/docs/api/preview
    quotes:
      - "Missing token: unchanged. Published by default. status=any still works with the read key alone."
      - "Invalid or expired token: 401. Fall back to published content."
  - url: https://raw.githubusercontent.com/cosmicjs/cosmic-sdk-js/main/src/clients/bucket/lib/methodChaining.ts
    quotes:
      - "useCache() {"
      - "this.endpoint += `&use_cache=true`;"
  - url: https://www.cosmicjs.com/docs/api/objects
    quotes:
      - "Set to false for real-time updates. Increases latency of endpoint."
  - url: https://www.cosmicjs.com/docs/api/webhooks
    quotes:
      - "Options created | edited | deleted"
      - "You can also include custom headers to send any custom information, or for an added layer of security."
      - "Go to Bucket Settings > Webhooks to create a new webhook."
  - url: https://www.cosmicjs.com/docs/how-to/webhooks-sveltekit
    quotes:
      - "if (payload.resource === 'objects' && payload.event === 'published') {"
  - url: https://www.cosmicjs.com/docs/api/errors
    quotes:
      - "Also returned when a project with no payment method on file passes 10 GB of API bandwidth or 1 million API requests in a month"
      - "Also returned when an account token is sent to a Bucket endpoint"
      - "An expired or revoked project token also returns 401"
      - "Also returned when a Workspace is suspended, including 30 days after its plan ended."
      - "Forbidden - You are not allowed to access this content. For a project API token, the message names the missing action"
      - "For a limited account token, the response includes a code of token_permission, token_resource, token_blocked, or browser_required."
      - "Too Many Requests - Too many requests hit the API too quickly."
  - url: https://www.cosmicjs.com/docs/api/request-limits
    quotes:
      - "Rate limit: 100 requests per second"
      - "Burst limit: 200 requests"
      - "These limits apply to non-cached API requests."
  - url: https://www.cosmicjs.com/pricing.md
    quotes:
      - "Media delivery pauses at 10 GB of media bandwidth in a month. Images and files return an error until you add a payment method, upgrade, or the month resets"
      - "On paid plans, media delivery pauses if a project serves more than 100 GB of media in one hour"
      - "You can resume it from the dashboard."
  - url: https://www.cosmicjs.com/docs/api/media
    quotes:
      - "stop working on January 12, 2027, when public access to the storage bucket is turned off"
      - "replace https://s3-us-west-2.amazonaws.com/cosmicjs/ with https://imgix.cosmicjs.com/ and keep the rest of the URL."
  - url: https://www.cosmicjs.com/docs/api/rich-text
    quotes:
      - "Unknown tokens (no matching block definition) are preserved verbatim, never silently dropped."
      - "parses the value, resolves blocks against their definitions, and renders to React."
      - "It stores markdown prose interleaved with {{shortcode}} tokens that reference reusable blocks."
  - url: https://www.cosmicjs.com/blog/cosmic-dashboard-v1-and-api-service-deprecation
    quotes:
      - "which will be discontinued in six months on December 21, 2023"
      - "REST API v1 and REST API v2, this includes the following connected packages"
      - "GraphQL API v1, v2, v3"
      - "Gatsby Source Plugin"
  - url: https://raw.githubusercontent.com/cosmicjs/cosmic-sdk-js/main/src/utils/request.promiser.ts
    quotes:
      - ".catch((err) => reject(err.response ? err.response.data : err.response));"
  - url: https://www.cosmicjs.com/agent-openapi.json
    quotes:
      - '"enum": ["created", "edited", "deleted"]'
order: 1
recheck: 2027-01-12
---

## A page or build fails when a list is empty

A query that matches nothing returns a 404 with "No objects found for your query", not an empty list.[^1] The JavaScript SDK turns any failed response into an error.[^2] So a new category, or a type with no published objects, can crash a page that worked yesterday.

What you catch is the API's own error body, with `status` and `message`.[^14] Catch that one status and let the others through. We wrote this from the SDK's source and have not run it against a live bucket:

```js
async function findOrEmpty(request) {
  try {
    return (await request).objects;
  } catch (err) {
    if (err?.status === 404) return [];
    throw err;
  }
}

const posts = await findOrEmpty(cosmic.objects.find({ type: 'posts' }).limit(10));
```

A mistyped address fails the opposite way. An unknown path under `/v3` answers 200 with the message "Route not found",[^1] so check the body and not only the status.

## Drafts show on the live site

Reads return published content unless the request asks for more. With `status=any` the API returns drafts to anyone who has the read key, with or without a preview token.[^3] The usual cause is preview code that sets `.status('any')` on every request.

Set it only when the request carries a preview token. An invalid or expired token returns 401, so fall back to published content then.[^3]

## Published changes do not appear

First rule out your own site: a static build or framework cache keeps old pages until it is told to refresh. Then look at Cosmic's cache, which is on by default. The documented way around it is `useCache=false`, which is slower.[^5]

The SDK does not offer that switch. Its `.useCache()` method ignores whatever you pass and always adds `use_cache=true` to the request, so `.useCache(false)` does not turn the cache off.[^4] To read past the cache, call the REST API directly with `useCache=false`.[^1] Do that in webhook handlers and build jobs, not on every page view.

## A webhook never fires, or its handler does nothing

**The handler waits for the wrong event.** The reference lists three events: `created`, `edited` and `deleted`,[^6] and so does the machine-readable spec.[^15] Cosmic's own SvelteKit example tests for `published`,[^7] which is on neither list. Log a real delivery and match what arrives.

**The change came from the API.** API calls take a `trigger_webhook` option that has to be `true` to fire the webhook.[^1] Check your import scripts for it.

Webhooks are set up in **Bucket Settings → Webhooks**. The documented way to verify one is a custom header holding a secret, which your handler compares.[^6]

## API errors

| Status | What it usually means here |
|---|---|
| 401 | Wrong key, an expired or revoked project token, or a personal account token sent to a bucket, where only a project token works |
| 402 | A plan or billing limit. A project with no card on file stops at 1 million requests or 10 GB of API traffic in a month. A workspace is suspended 30 days after its plan ends |
| 403 | The token lacks a permission. For a project token the message names it. For a limited account token the response has a code such as `token_permission` |
| 429 | Too many requests at once |

That is Cosmic's documented meaning for each.[^8] The rate limit is 100 uncached requests a second, with bursts to 200.[^9] A large static build can hit it, so fetch lists rather than one object per page.

## All images stop loading at once

Without a card on file, media delivery pauses at 10 GB in a month and files return errors until you add a card, upgrade or wait for the new month. On paid plans it pauses if a project serves more than 100 GB in one hour, and you restart it from the dashboard.[^10]

If only old images are broken, look at their addresses. Direct Amazon S3 links (`s3-us-west-2.amazonaws.com/cosmicjs/`) stop working on January 12, 2027. Replace that part with `imgix.cosmicjs.com/` and keep the file name.[^11] Search the text of old posts too, not only image fields.

## Curly braces appear in the text

`{{ cta /}}` on a public page is a rich text block that nothing replaced. The API returns these tokens as they were written, and your site has to swap in the content.[^12] Render the field with Cosmic's `@cosmicjs/rich-text` package and pass it the bucket's blocks.[^12] If you already do, the block was probably renamed or deleted.

## An old integration is dead

Cosmic announced the end of REST versions 1 and 2, all GraphQL versions, the old Cosmic NPM module and the Gatsby source plugin for December 21, 2023.[^13] Code that still uses them has to move to version 3 and `@cosmicjs/sdk`.
