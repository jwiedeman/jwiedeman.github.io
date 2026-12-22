---
title: "HSTS"
group: "Headers"
order: 3
terms: ["HSTS"]
summary: "What Strict-Transport-Security does, how to raise it in steps, why to skip preloading, and how it breaks email click tracking."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.rfc-editor.org/rfc/rfc6797
    quotes:
      - "HTTP Strict Transport Security (HSTS)"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security
    quotes:
      - "any future attempts to access it using HTTP should automatically be upgraded to HTTPS"
      - "the browser does not offer the user a way to proceed"
      - "it does not take effect until the browser has made at least one secure connection to the host"
      - "Browsers ignore the header if sent over HTTP"
      - "the HSTS policy applies to all subdomains of the host's domain as well"
      - "To disable HSTS, set max-age=0. This only takes effect once the browser makes a secure request and receives the response header."
      - "Therefore, www.example.com also should send HSTS headers."
  - url: https://help.klaviyo.com/hc/en-us/articles/56291021034395.md
    quotes:
      - "browsers enforce HTTPS on your click-tracking subdomain as well"
      - "a certificate problem becomes a hard failure with no option to continue"
      - "Do not remove or weaken your HSTS policy to work around a certificate problem."
  - url: https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-28379
    quotes:
      - "people that visit landing pages or click on tracked links in emails will receive security errors and browsers will not load the pages"
  - url: https://hstspreload.org/
    quotes:
      - "max-age=300; includeSubDomains"
      - "max-age=604800; includeSubDomains"
      - "max-age=2592000; includeSubDomains"
      - "check for broken pages and monitor your site's metrics (e.g. traffic, revenue)"
      - "Strict-Transport-Security: max-age=63072000; includeSubDomains; preload"
      - "This HSTS preload list is built into Chrome."
      - "This also includes internal subdomains that are not publicly accessible."
      - "While HSTS is recommended, HSTS preloading is not recommended."
      - "it is considered to be requesting inclusion in the preload list"
      - "it takes months for a change to reach users with a Chrome update"
---

HTTP Strict Transport Security (HSTS, RFC 6797[^1]) is a response header that tells the browser to use only HTTPS for your host from now on. A later request over HTTP is changed to HTTPS before it leaves the browser.[^2] It closes the gap that a [redirect to HTTPS](doc:concepts/security/missing-https) leaves open, where the first request travels unencrypted.

```text
Strict-Transport-Security: max-age=63072000; includeSubDomains
```

It only works when sent over HTTPS, and only after a first secure visit.[^2]

## The catch: certificate errors become final

On a host covered by HSTS, the browser offers no way past a certificate error.[^2] An expired certificate that used to cost you some visitors now costs you all returning ones. Have monitoring for [certificate expiry](doc:concepts/infrastructure/ssl-certificates) in place first.

You cannot take the header back quickly either. Removing it does nothing until the time runs out. `max-age=0` cancels it, but only for browsers that reach you over working HTTPS.[^2]

## Check your tracking subdomains before includeSubDomains

`includeSubDomains` extends the rule to every subdomain,[^2] including those that point to a marketing vendor: `links.example.com` for email clicks, `go.example.com` for landing pages, a tagging server. If the vendor serves one of them without a valid certificate, it stops working the day the header goes live.

- Klaviyo says that a policy on the root domain also covers your click-tracking subdomain, and that a certificate problem there becomes a hard failure.[^3]
- Adobe says the same of Marketo: if its subdomains have no certificate, visitors who open landing pages or click tracked links get security errors, and the page does not load.[^4]

The damage is easy to misread. Clicks from email drop in both the email platform and analytics, and nobody looks at a header the web team added. The remedy is a certificate for the subdomain, not a weaker policy.[^3]

List all subdomains from your DNS zone, not from memory. The rule also reaches internal ones that the public cannot open.[^5]

## Raise it in steps

The maintainers of the preload list suggest this ramp, waiting out each stage while you watch traffic and revenue:[^5]

| Stage | Header value |
|---|---|
| 5 minutes | `max-age=300; includeSubDomains` |
| 1 week | `max-age=604800; includeSubDomains` |
| 1 month | `max-age=2592000; includeSubDomains` |
| Then | `max-age=63072000; includeSubDomains` (two years) |

Send the header from `www` as well as the bare domain. A visitor who only ever opens `www` never sees the header of the bare domain.[^2]

## Skip preloading

Browsers ship with a built-in list of HTTPS-only domains, which protects even the first visit. The site that runs the list now says plainly that HSTS is recommended and preloading is not. Leaving the list takes months.[^5]

Many copied configurations still contain the word `preload`. Take it out unless you have decided to join: sending it counts as a request to be listed.[^5]
