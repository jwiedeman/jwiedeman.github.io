---
title: "Retries"
group: "Network"
order: 4
summary: "Which failed requests to send again, how long to wait, and how to avoid duplicate orders and self-made outages."
status: proven
checked: 2026-12-30
sources:
  - url: https://www.rfc-editor.org/rfc/rfc9110.html
    quotes:
      - "PUT, DELETE, and safe request methods are idempotent"
      - "A client SHOULD NOT automatically retry a request with a non-idempotent method unless it has some means to know that the request semantics are actually idempotent"
      - "Retry-After = HTTP-date / delay-seconds"
      - "how long the user agent ought to wait before making a follow-up request"
  - url: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/
    quotes:
      - "client errors should not be retried with the same request because they aren't going to succeed later, while server errors may succeed on subsequent tries"
      - "If all the failed calls back off to the same time, they cause contention or overload again when they are retried."
      - "our solution is to limit the number of times that the client retries"
      - "They can even delay recovery by keeping the load high long after the original issue is resolved."
  - url: https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/
    quotes:
      - "In the case with 100 contending clients, we’ve reduced our call count by more than half."
  - url: https://sre.google/sre-book/addressing-cascading-failures/
    quotes:
      - "then a single user action may create 64 attempts (4^3) on the database"
      - "Always use randomized exponential backoff when scheduling retries."
  - url: https://docs.stripe.com/api/idempotent_requests
    quotes:
      - "For API v1, all POST requests accept idempotency keys."
      - "if a connection error occurs, you can safely repeat the request without risk of creating a second object or performing the update twice"
      - "Stripe automatically removes keys after they’re at least 24 hours old"
      - "we suggest using V4 UUIDs, or another random string with enough entropy to avoid collisions"
  - url: https://tanstack.com/query/latest/docs/framework/react/guides/query-retries
    quotes:
      - "has not reached the max number of consecutive retries (defaults to 3)"
      - "On the server, retries default to 0"
      - "The default retryDelay is set to double (starting at 1000ms) with each attempt, but not exceed 30 seconds"
  - url: https://swr.vercel.app/docs/error-handling
    quotes:
      - "SWR uses the exponential backoff algorithm to retry the request on error."
  - url: https://raw.githubusercontent.com/softonic/axios-retry/master/README.md
    quotes:
      - "By default, it retries if it is a network error or a 5xx error on an idempotent request (GET, HEAD, OPTIONS, PUT or DELETE)."
      - "The number of times to retry before failing."
      - "By default there is no delay between retries."
  - url: https://docs.stripe.com/webhooks
    quotes:
      - "Stripe attempts to deliver events to your destination for up to three days with an exponential back off in live mode."
      - "Webhook endpoints might occasionally receive the same event more than once."
  - url: https://shopify.dev/docs/apps/build/webhooks/troubleshooting-webhooks
    quotes:
      - "Shopify retries failed webhook calls up to"
      - "eight times in a four-hour period"
      - "but if failures persist, the subscription is removed."
      - "Removed webhook subscriptions won't receive any deliveries unless you create them again."
---

Retry a request when the failure is likely to pass and repeating it does no harm. Wait longer each time, add some randomness, and stop after a few attempts. Careless retries cause two kinds of damage: the same order placed twice, and a struggling server that never recovers.

## What to retry

| Failure | Retry? |
|---|---|
| Network error or [timeout](doc:concepts/infrastructure/api-timeouts) on a read | Yes |
| Network error or timeout on a write | Only with an idempotency key. It may have worked |
| 429 Too Many Requests | Yes, after the wait the server asks for |
| 502, 503, 504 | Yes for reads |
| 500 | Perhaps once. It is often a bug that will repeat |
| 400, 401, 403, 404, 422 | No. The same request gets the same answer |

The general rule is that client errors are not worth repeating and server errors may be.[^2] By the HTTP standard, GET, PUT and DELETE can be repeated without a different effect. POST cannot, and a client should not resend it automatically unless it knows the operation is safe.[^1]

## Wait longer each time, by a random amount

If a service fails for a second, all its clients fail together. If they all wait two seconds, they all return together and knock it over again.[^2] So double the wait after each failure and pick a random time within it, which is called jitter. In Amazon's simulation with 100 competing clients, jitter cut the number of calls by more than half.[^3]

If the response has a `Retry-After` header, use it. It holds either a number of seconds or a date.[^1]

```javascript
async function fetchWithRetry(url, options = {}, { attempts = 3, base = 500, cap = 10000, timeout = 8000 } = {}) {
  for (let i = 1; ; i++) {
    let wait = Math.random() * Math.min(cap, base * 2 ** i);
    try {
      const res = await fetch(url, { ...options, signal: AbortSignal.timeout(timeout) });
      const retryable = [429, 502, 503, 504].includes(res.status);
      if (!retryable || i === attempts) return res;
      const after = Number(res.headers.get('retry-after')); // a date becomes NaN and is ignored
      if (after > 0) wait = after * 1000;
    } catch (err) {
      if (i === attempts) throw err;
    }
    await new Promise((resolve) => setTimeout(resolve, wait));
  }
}
```

We ran this in Node.js against a local test server that failed twice and then answered. Use it for reads. It also retries when the network fails, so do not pass it a plain POST.

## Retry in one place only

Retries multiply across layers. If the browser, the web server and the backend each make four attempts, one click can become 64 attempts on the database.[^4] Pick one layer, normally the one closest to the user or to the failing call, and turn the others off.

Check what your libraries already do:

| Library | Default |
|---|---|
| TanStack Query | 3 retries in the browser, 0 on the server. The wait starts at 1 second and doubles up to 30[^6] |
| SWR | Retries on error with increasing waits[^7] |
| axios-retry | 3 retries, on network errors and on 5xx for GET, HEAD, OPTIONS, PUT and DELETE. No wait between them unless you set `retryDelay`[^8] |

A visitor watching a spinner through three silent retries sees a broken page. For anything on screen, one quick retry and then a "Try again" button is usually better.

## Make writes safe to repeat

An idempotency key is a random ID that the client creates once for each operation and sends with every attempt. The server remembers it and does not do the work twice. Stripe accepts one on its POST requests. On its API v1, keys can be removed once they are 24 hours old, so a retry the next day may charge again.[^5]

Create the key when the customer presses the button, not inside the retry loop. A new key for each attempt protects nothing.

## You are on the receiving end too

Services that send you webhooks retry, so expect repeats. Stripe keeps trying for up to three days, and says an endpoint may get the same event more than once.[^9] Shopify tries eight times over four hours and then removes the subscription if failures continue, after which nothing arrives until you create it again.[^10] Store the ID of each event you have handled and skip it the second time. [Webhook failures](doc:concepts/tracking/webhook-failures) covers the receiving side, and [duplicate events](doc:concepts/tracking/duplicate-events) covers the same problem in analytics.
