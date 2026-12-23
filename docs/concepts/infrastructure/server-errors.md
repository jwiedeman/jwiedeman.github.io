---
title: "500, 502 and 503 errors"
group: "Servers"
order: 2
summary: "Which machine produced a 5xx error, what each code points to, and how Google reacts to them."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.rfc-editor.org/rfc/rfc9110.html
    quotes:
      - "the server encountered an unexpected condition that prevented it from fulfilling the request"
      - "while acting as a gateway or proxy, received an invalid response from an inbound server"
      - "currently unable to handle the request due to a temporary overload or scheduled maintenance"
      - "did not receive a timely response from an upstream server"
      - "Retry-After indicates how long the service is expected to be unavailable to the client"
  - url: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-520/
    quotes:
      - "This error occurs when the origin server returns an empty, unknown, or unexpected response to Cloudflare."
      - "Headers exceeding 128 KB (often due to excessive cookies)."
  - url: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-522/
    quotes:
      - "Error 522 occurs when Cloudflare times out contacting the origin web server."
      - "Confirm your hosting provider allows all Cloudflare IP ranges (most common cause)."
  - url: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/
    quotes:
      - "the origin did not provide an HTTP response before the default 125 seconds Proxy Read Timeout"
      - "Enterprise customers can increase the 524 timeout up to 6,000 seconds"
  - url: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/
    quotes:
      - "Error 521: web server is down"
      - "The cause of the error is not always found in the origin server's error logs. Be sure to check the logs of any load balancers, caches, proxies, or firewalls"
  - url: https://nginx.org/en/docs/http/ngx_http_proxy_module.html
    quotes:
      - "Defines a timeout for reading a response from the proxied server."
      - "proxy_read_timeout 60s;"
  - url: https://developers.google.com/crawling/docs/troubleshooting/http-status-codes
    quotes:
      - "5xx and 429 server errors prompt Google's crawlers to temporarily slow down with crawling."
      - "already indexed URLs are preserved in the index, but eventually dropped"
      - "Once the server starts responding with a 2xx status code, Google gradually increases the crawl rate for the site."
  - url: https://developers.google.com/search/docs/crawling-indexing/pause-online-business
    quotes:
      - "If you need to urgently disable the site for 1-2 days, then return an informational error page with a 503"
      - "Don't return a 503 HTTP response status code for the robots.txt file because this blocks all crawling."
      - "HTTP header with a best effort date or duration"
---

A 5xx status means the request was fine and the server side failed. The first question is which machine failed. Most sites have several in a row: a CDN, a web server, the application, a database. A 502 or 504 is one of them complaining about the next.

## What each code points to

The definitions are in RFC 9110, section 15.6.[^1]

| Code | Who is speaking | Look first at |
|---|---|---|
| 500 | The application, or a web server that cannot run it | The application log, at the time of the request. A recent release or plugin update is the usual suspect |
| 502 | A proxy that got an invalid answer from the machine behind it | Whether the application is running, or crashed partway through |
| 503 | A server that is overloaded or in maintenance | [Resource limits](doc:concepts/infrastructure/resource-limits), or a maintenance mode somebody forgot |
| 504 | A proxy that got no answer in time | The slow request: a database query or an outside API |

Cloudflare adds its own codes for trouble between itself and your server:

| Code | Meaning |
|---|---|
| 520 | Your server's answer was empty or malformed. Headers over 128 KB, often from too many cookies, also cause it[^2] |
| 521 | Your web server is down[^5] |
| 522 | The connection timed out. The most common cause is a firewall at the host that blocks Cloudflare's addresses[^3] |
| 524 | Connected, but no response within 125 seconds. Only Enterprise customers can raise the limit[^4] |

## Find the failing machine

1. Look at the error page. A page in the CDN's design was made by the CDN. A bare "502 Bad Gateway" with the word nginx was made by nginx, about the application behind it.
2. Note the exact time, the URL and any request ID on the page.
3. Bypass the CDN and ask your server directly. If the error remains, it is yours:

   ```bash
   curl -sI --resolve www.example.com:443:203.0.113.10 https://www.example.com/
   ```

4. Read the log of that machine, then of the next one in line. The reason is not always in the origin's log; load balancers, caches and firewalls keep their own.[^5]
5. Check what the failures share. One URL suggests code. Every URL at once suggests the server or database. Busy hours only suggests a limit. Failure after the same number of seconds each time suggests a timeout.

## Do not fix a 504 by raising the timeout

nginx waits 60 seconds by default for the application to send something.[^6] A longer wait keeps more requests open at once, and that can turn one slow page into a full outage. Raise it only for a known slow job, such as an export. Better, start the job, answer at once and let the browser ask for the result later. How the limits along the chain fit together is covered in [API timeouts](doc:concepts/infrastructure/api-timeouts).

## What Google does

Google slows its crawling when it meets 5xx errors. Pages already indexed stay for a time and are eventually dropped if the errors continue. Crawling speeds up again gradually after the site recovers.[^7]

For planned work, return 503 and not a "we'll be back" page with status 200, which tells search engines that the message is your new content. Add a `Retry-After` header with the expected time.[^1] Google suggests 503 if you must close the site for one or two days. Never return 503 for `robots.txt`, because that stops all crawling.[^8]

## Errors your analytics cannot see

If the server fails before sending a page, the tags on that page never run. Analytics shows a dip in traffic, not a rise in errors. If your error page does carry the tag, give it its own title so you can count it. For the real number use server or CDN logs, and an [outside monitor](doc:concepts/infrastructure/downtime-detection) for the alert.
