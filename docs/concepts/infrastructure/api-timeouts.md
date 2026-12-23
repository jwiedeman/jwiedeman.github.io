---
title: "API timeouts"
group: "Network"
order: 3
summary: "Default timeouts of common clients and servers, how to choose your own, and what a timeout does not tell you."
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/axios/axios/v1.x/README.md
    quotes:
      - "timeout: 1000, // default is `0` (no timeout)"
      - "Without one, a stalled request can hang"
      - "If the request takes longer than `timeout`, Axios aborts it."
  - url: https://requests.readthedocs.io/en/latest/user/quickstart/
    quotes:
      - "If no timeout is specified explicitly, requests do not time out."
      - "timeout is not a time limit on the entire response download"
  - url: https://raw.githubusercontent.com/nodejs/undici/main/docs/docs/api/Client.md
    quotes:
      - "waits to receive the complete HTTP headers before the request times out. Use `0` to disable it entirely. **Default:** `300e3`."
      - "Monitors the time between consecutive body chunks. Use `0` to disable it entirely. **Default:** `300e3`."
      - "establishing a socket connection. Use `0` to disable it entirely. **Default:** `10e3`."
  - url: https://nodejs.org/api/globals.html
    quotes:
      - "The implementation is based upon undici"
      - "Added in: v17.3.0, v16.14.0"
  - url: https://nginx.org/en/docs/http/ngx_http_proxy_module.html
    quotes:
      - "proxy_read_timeout 60s;"
      - "The timeout is set only between two successive read operations, not for the transmission of the whole response."
  - url: https://www.php.net/manual/en/info.configuration.php
    quotes:
      - "The default setting is 30. When running PHP from the command line the default setting is 0."
      - "the time spent waiting, for example in system calls, is not counted"
  - url: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/
    quotes:
      - "the origin did not provide an HTTP response before the default 125 seconds Proxy Read Timeout"
      - "Implement status polling of large HTTP processes to avoid hitting this error."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static
    quotes:
      - "The signal aborts with a TimeoutError DOMException on timeout."
      - "It’s been available across browsers since April 2024."
      - "To combine multiple signals, you can use AbortSignal.any()"
  - url: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/
    quotes:
      - "A best practice in Amazon is to set a timeout on any remote call"
      - "we choose an acceptable rate of false timeouts (such as 0.1%). Then, we look at the corresponding latency percentile on the downstream service (p99.9 in this example)"
      - "When a number of requests hold on to resources for a long time, the server can run out of those resources."
      - "A timeout or failure doesn't necessarily mean that side effects haven't happened."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch
    quotes:
      - "The request was aborted due to a call to the AbortController abort() method."
---

Set a timeout on every call to another service. Some widely used clients have none and wait forever, and others wait five minutes. Meanwhile each stuck request holds memory and a connection, and enough of them can take down your own server because of someone else's outage.[^9]

## What happens if you set nothing

| Software | Default | Counts |
|---|---|---|
| axios | None[^1] | The whole request, once you set it |
| Python `requests` | None[^2] | Silence between bytes, once you set it |
| `fetch` in Node.js, built on undici[^4] | 10 s to connect, 300 s for headers, 300 s between pieces of the body[^3] | Each phase separately |
| nginx, waiting for your application | 60 s[^5] | Silence between two reads |
| PHP on a web server | 30 s[^6] | Usually only PHP's own work, not waiting |
| Cloudflare, waiting for your server | 125 s[^7] | Until the response comes |

The last column matters. A timeout on silence never fires if the other side sends one byte now and then, so a response can take much longer than the number suggests. In PHP, most setups do not count the time spent waiting on a database or an API,[^6] so a script can hang well past 30 seconds. Set the timeout on the call itself.

## Set one in JavaScript

`AbortSignal.timeout()` works in Node.js since versions 16.14 and 17.3,[^4] and in all major browsers since April 2024.[^8] `render` and `showCachedStock` stand for your own functions.

```javascript
try {
  const res = await fetch('/api/stock', { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  render(await res.json()); // the limit covers reading the body too
} catch (err) {
  if (err.name === 'TimeoutError') showCachedStock();
  else throw err;
}
```

The error is named `TimeoutError`.[^8] Older examples that build this from `AbortController` and `setTimeout` get `AbortError`,[^10] so code copied from one style into the other misses the timeout. To allow a cancel button as well, combine both signals with `AbortSignal.any()`.[^8]

## Choose the number

Start from measurements. Amazon picks the share of good requests it is willing to cut off, such as 0.1%, and uses the response time that 99.9% of requests stay under.[^9] Add room for slow mobile networks if the caller is a browser.

Then check it against how long the caller itself will wait:

- **Inner timeouts must be shorter than outer ones.** If the CDN gives up after 125 seconds, nginx after 60 and your code after 90, your code never gets to handle the failure. The visitor sees a [504](doc:concepts/infrastructure/server-errors) in place of your message.
- **Add up the calls.** Three calls in a row with 10 seconds each can take 30. [Retries](doc:concepts/infrastructure/retry-strategies) multiply that again.
- **Give optional parts less.** Recommendations or reviews can have one second and then be left out. A payment deserves more patience.

If the work really takes minutes, do not stretch the limits. Accept the request, answer at once, and let the client ask for progress. Cloudflare recommends the same.[^7]

## A timeout does not mean it failed

You stopped listening. The other side may have finished the job a moment later.[^9] For a read this is harmless. For an order, a payment or an email it is the most important fact on this page: sending it again may do it twice. Check the result first, or use an idempotency key, explained under [retries](doc:concepts/infrastructure/retry-strategies#make-writes-safe-to-repeat).

This also explains some differences between analytics and the order system. If the shop's page gives up while the order goes through, the order exists and the purchase event was never sent.
