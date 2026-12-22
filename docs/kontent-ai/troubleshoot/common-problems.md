---
title: Common problems
summary: Changes that do not reach the site, code that breaks after an SDK update, the wrong language, missing linked items, and rejected API keys.
status: proven
checked: 2026-12-22
sources:
  - url: https://kontent.ai/learn/docs/webhooks
    quotes:
      - "Each webhook can focus on changes either in the preview data or published data, not both."
      - "In Environment settings > Webhooks, you can find a list of your webhooks and their health statuses."
      - "no notifications have been accepted for 7 days"
      - "You can revive a dead webhook by resetting it."
      - "all notifications waiting to be sent will be deleted"
      - "By default, Delivery API serves stale content (provided it’s cached by the CDN) while fetching the latest content"
      - "It can take up to a few minutes to receive a notification after a webhook is triggered."
      - "The notification includes only the directly modified object."
      - "List items that reference an item"
      - "a request timeout, which occurs after 60 seconds, will result in repeated notification delivery"
  - url: https://kontent.ai/learn/docs/environments
    quotes:
      - "Webhooks are set as disabled in the new environment"
      - "because the environment IDs and API keys are different for each environment, you need to update them in your app after the swap so the app uses the new production environment"
  - url: https://kontent.ai/learn/docs/apis/delivery-api/api-limitations
    quotes:
      - "if you publish 100 content items, the first item will be available a few minutes earlier than the last"
      - "we enforce a rate limitation of 100 requests per second and 2000 requests per minute"
      - "the API rejects the request and responds with a 429 HTTP error"
      - "This error comes with the Retry-After header"
      - "For cached requests served from our CDN, we don't enforce any rate limits."
      - "Requests made with multiple API keys to a single environment count against a single rate limit."
      - "This number covers both the items that directly match the specified query and the linked items"
      - "which can take up to a few hours in total"
      - "the API processes your publish once the current batch finishes, without waiting for the whole content type update to complete"
  - url: https://raw.githubusercontent.com/kontent-ai/delivery-sdk-js/HEAD/migration.md
    quotes:
      - "v17 is a ground-up rewrite."
      - "| List items | `client.items().type(\"movie\").toPromise()` | `client.listContentItems({ filters: [...] }).fetchPageSafe()` |"
      - "| Response data | `response.data.items` | `response.payload.items` |"
      - "| Linked items | `element.linkedItems` | `element.items` (resolved) |"
      - "| `system.lastModified` | `system.last_modified` |"
      - "| `previewApiKey` / `secureApiKey` | Replaced by `apiMode` + `deliveryApiKey` |"
      - "v17 requires Node.js ≥ 24."
      - "Returns `{ success, response, error }`, never throws"
      - "| `defaultQueryConfig.waitForLoadingNewContent` | Per request: `headers: { \"X-KC-Wait-For-Loading-New-Content\": true }` |"
  - url: https://registry.npmjs.org/-/package/@kontent-ai/delivery-sdk/dist-tags
    quotes:
      - '"latest":"17.0.0","legacy":"16.4.9"'
  - url: https://kontent.ai/learn/develop/hello-world/get-localized-content
    quotes:
      - "If the content exists in the fallback language set for the requested language, you get the content item's content in the fallback language."
      - "you can filter out the content items that are in another language than specified"
      - ".equalsFilter('system.language', 'es-ES')"
  - url: https://kontent.ai/learn/docs/apis/delivery-api/linked-content-and-components
    quotes:
      - "By default, the API returns only one level of linked items."
      - "set the depth query parameter to 2 or more"
      - "Components are always present in the API response."
  - url: https://kontent.ai/learn/docs/apis/api-keys
    quotes:
      - "For Delivery API keys, the default expiration length is one year."
      - "For Management API keys, the default expiration length is six months."
      - "Any requests made with a revoked API key result in the 401 Unauthorized error."
      - "the users who can manage the API keys are notified via email"
      - "For previewing the latest and unpublished content, select Content preview."
  - url: https://kontent.ai/learn/docs/apis/delivery-api/api-keys
    quotes:
      - "For requests made with a revoked API key, you receive the 403 Unauthorized error."
  - url: https://kontent.ai/learn/docs/security/secure-access
    quotes:
      - "When you activate secure access, Delivery API requires an API key with each API request for content."
      - "Go to Environment settings > General."
  - url: https://kontent.ai/learn/docs/preview/preview-configuration/typescript
    quotes:
      - "Kontent.ai doesn't check if a URL slug value is unique across your project."
  - url: https://kontent.ai/learn/docs/apis/delivery-api/content-items
    quotes:
      - "It doesn't reduce the number of linked items in the modular_content property so you may hit the response size limit unexpectedly."
order: 1
---

## A published change does not appear on the site

First ask the API directly. Open `https://deliver.kontent.ai/ENVIRONMENT_ID/items/ITEM_CODENAME` in a browser. Load it twice, because the first answer can be a stale cached copy.[^1]

**The API has the old version.** The item may not be in the Published step yet, or it may be waiting in a queue. The API handles changes one after another: with 100 items published together, the last appears a few minutes after the first. Changing a content type that has very many items can take hours to reach all of them, but a publish made meanwhile only waits for the current batch.[^3]

**The API has the new version, the site does not.** Your site was not told, or it fetched too early:

- Open **Environment settings → Webhooks** and read the status. A webhook that fails for 7 days is marked **Dead** and its waiting notifications are deleted. Click **Reset** after you fix the endpoint, then rebuild the site once to catch up.[^1]
- Check that the webhook listens to **Published data**. Each webhook covers published or preview data, never both.[^1]
- Your endpoint must answer within 60 seconds.[^1] Reply first and rebuild afterward.
- When a cached answer has gone stale, the API serves it once more while it fetches the new one. Send the `X-KC-Wait-For-Loading-New-Content: true` header in the request that follows a webhook.[^1]
- A notification names only the object that changed.[^1] If an author's name changes, the articles that show it are not listed. Ask the API for the items that reference it.

**It stopped after work on environments.** Webhooks are switched off in a cloned environment. After you swap environments, the new production environment has a different ID and different API keys, and your app keeps reading the old one until you change both.[^2]

## Code breaks after an SDK update

`npm install @kontent-ai/delivery-sdk` now installs version 17. Version 16 is tagged `legacy`.[^5] Version 17 is a rewrite, and it requires Node.js 24 or later:[^4]

| Version 16 | Version 17 |
|---|---|
| `client.items().type('article').toPromise()` | `client.listContentItems({ filters: [...] }).fetchPageSafe()` |
| `response.data.items` | `response.payload.items` |
| `element.linkedItems` | `element.items` |
| `system.lastModified` | `system.last_modified` |
| `previewApiKey` | `apiMode: 'preview'` and `deliveryApiKey` |
| `waitForLoadingNewContent` | The header, set on each request |

An error such as `client.items is not a function` means old code with the new package. To stay where you are for now, install `@kontent-ai/delivery-sdk@legacy`. Kontent.ai's own tutorials still showed version 16 code on the day we checked.[^6]

Watch `fetchPageSafe()`: it returns an error object instead of throwing, so code that ignores the error renders an empty page. Use `fetchPage()` if you want the exception.[^4]

## Content appears in the wrong language

If an item has no translation, the API follows the fallback language set in the project and returns that content without an error.[^6] To accept only the language you asked for, send the `language` parameter and also filter on `system.language` with the same codename. Then a missing translation gives an empty result, which your code can turn into a 404 or a link to another language.

## Linked items are missing

The API returns one level of linked items by default. Set `depth` to 2 or more for items linked from linked items. Components inside rich text are always included.[^7]

A single response holds at most 2,000 items, and linked items count.[^3] Fetch large lists in pages. The `limit` parameter does not cap the linked items, so lower `depth` as well.[^12]

## The API answers 401 or 403

- **The key expired.** By default Delivery keys last one year and Management keys six months.[^8] The warning goes by email to the people who manage the key, so it is lost if they have left.
- **Someone turned on secure access** at **Environment settings → General**. Every request now needs a key.[^10]
- **The key has the wrong scope.** Preview needs a Delivery key with **Content preview** selected. A key can also be limited to certain environments.[^8]
- **The key was revoked.** Kontent.ai's page on managing keys says you get 401[^8] and its Delivery API reference says 403,[^9] so treat both the same in your code.

## The API answers 429

Requests that miss the CDN are limited to 100 per second and 2,000 per minute for each environment. More keys do not help. Wait the number of seconds in the `Retry-After` header.[^3] A static build that sends a request for every page can reach the limit: fetch lists instead, or build fewer pages at once.

## Two items share one address

Kontent.ai does not check that URL slugs are unique.[^11] If your page takes the first match, one item hides the other. Have the build fail when a slug returns more than one item.
