---
title: "Third-party APIs"
group: "Pipelines and APIs"
order: 5
summary: "Living with an API someone else controls: when versions are retired, what happens to old calls, and what to do when a request half succeeds."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/docs/graph-api/guides/versioning/
    quotes:
      - "Each version is guaranteed to operate for at least two years."
      - "any calls made to it will be defaulted to the next oldest, usable version"
      - "Both version numbers and their schedules are different from the Graph API's state of things."
      - "An unversioned call uses the version set in the app dashboard Upgrade API Version card"
  - url: https://shopify.dev/docs/api/usage/versioning
    quotes:
      - "Shopify releases a new API version every three months"
      - "Each stable version is supported for a minimum of 12 months"
      - "Shopify falls forward and responds using the oldest accessible stable version"
      - "API responses include the X-Shopify-API-Version header reflecting the version used to fulfill the request."
  - url: https://developers.google.com/google-ads/api/docs/sunset-dates
    quotes:
      - "Major versions have a lifespan of around 12 months."
      - "After a version's sunset date, that version is no longer available."
      - "sunset versions are no longer functional and require an immediate upgrade"
  - url: https://www.rfc-editor.org/rfc/rfc9745.html
    quotes:
      - "allows a server to communicate to a client application that the resource in the context of the message will be or has been deprecated"
      - "It is optional information that cannot be depended on"
  - url: https://www.rfc-editor.org/rfc/rfc8594.html
    quotes:
      - "a URI is likely to become unresponsive at a specified point in the future"
  - url: https://www.rfc-editor.org/rfc/rfc9110.html
    quotes:
      - "A client SHOULD NOT automatically retry a request with a non-idempotent method unless it has some means to know that the request semantics are actually idempotent"
      - "PUT, DELETE, and safe request methods are idempotent"
  - url: https://docs.stripe.com/api/idempotent_requests
    quotes:
      - "you can safely repeat the request without risk of creating a second object or performing the update twice"
      - "Stripe automatically removes keys after they're at least 24 hours old"
  - url: https://developer.mixpanel.com/reference/import-events
    quotes:
      - "If you provide the strict=1 parameter (recommended)"
      - "If some events pass validation and others fail, Mixpanel will ingest the events that pass validation."
  - url: https://shopify.dev/docs/api/usage/limits
    quotes:
      - "Pagination of arrays of objects caps at 25,000 objects"
---

An integration that nobody touches still breaks, because the other side changes. Plan for three things: the version you call will be retired, some requests will end without a clear answer, and some "successful" ones will be incomplete.

Two neighboring problems have their own pages: [API authentication](doc:concepts/tracking/api-authentication) and [rate limits](doc:concepts/tracking/rate-limiting).

## Every version has an end date

| API | How long a version lasts | A call to a retired version |
|---|---|---|
| Google Ads API | Around 12 months[^3] | Fails[^3] |
| Shopify | At least 12 months, with a new version every quarter[^2] | Answered by the oldest version still supported[^2] |
| Meta Graph API | At least two years[^1] | Answered by the next oldest usable version[^1] |

Meta's Marketing API, which manages and reports on ads, follows its own schedule, so look that up separately.[^1]

Being answered by a different version is more dangerous than failing. Nothing fails, but fields can change or vanish, and your report quietly goes wrong. Shopify names the version it really used in the `X-Shopify-API-Version` response header.[^2] Log it, and raise an alarm when it differs from the one you asked for.

Always put a version in the request. Meta takes an unversioned call to mean whatever is set in the app's dashboard,[^1] so somebody can change your integration without touching its code.

Two standard headers can announce a retirement. `Deprecation` says that something is or will be out of favor,[^4] and `Sunset` gives the date when it is likely to stop answering.[^5] Log them if they appear, but do not wait for them: the standard itself calls the information optional.[^4] Subscribe to the vendor's changelog with a shared mailbox, and keep a list of every API you call, its version and its end date.

## When you do not know whether it worked

A timeout tells you that no answer came, not that nothing happened. The conversion or order may have been stored.

Reading again is safe, and so is repeating a `PUT` or `DELETE`. HTTP's rules say not to repeat other requests automatically, such as a `POST`, unless you know that doing so is harmless.[^6] An idempotency key gives you that. You send a unique ID with the request, and the server recognizes the repeat. Stripe does this, and keeps keys for at least 24 hours.[^7] Many analytics APIs have an equivalent, listed under [Measurement Protocol](doc:concepts/tracking/measurement-protocol#a-success-code-may-mean-nothing).

Create the key once, before the first attempt, and store it with the job. If the API has no such key, look for the record before you send it again.

## When it only half worked

- **Batches.** One request can hold both good and bad records. In strict mode, Mixpanel's import returns an error but still stores the good events.[^8] Read the result for each record, and send again only the ones that failed.
- **Pages.** A list that comes in pages needs a loop, and the loop can hit a ceiling. Shopify stops at 25,000 objects.[^9] Split large requests by date, and compare the number of rows with a count from the vendor's own screen.
- **Empty answers.** A `200` with no rows can mean a quiet day, a wrong account ID or data that is not ready. Treat zero rows as suspicious on any day that normally has some.

## Keep their failure away from your visitors

Never call an outside API while a customer waits for a page, if the page can work without it. Put the job in a queue, answer the customer, and let the queue retry. Where the call has to be live, set a [timeout](doc:concepts/infrastructure/api-timeouts) and decide in advance what the page shows without the answer.

Save the raw response as well, so that you can [rebuild your tables](doc:concepts/tracking/data-pipeline#keep-the-raw-copy) when a field changes meaning.
