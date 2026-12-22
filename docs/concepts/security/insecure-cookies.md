---
title: "Cookie security flags"
group: "Attacks and exposure"
order: 6
summary: "What Secure, HttpOnly and SameSite do, which of them analytics cookies can use, and where they break checkouts and embeds."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - "Indicates that the cookie is sent to the server only when a request is made with the https: scheme"
      - "Forbids JavaScript from accessing the cookie"
      - "Send the cookie only for requests originating from the same site that set the cookie."
      - "The Secure attribute must also be set when using this value."
      - "Some browsers use Lax as the default value if SameSite is not specified"
      - "The request uses a safe method: in particular, this excludes POST, PUT, and DELETE."
      - "cookies are also included in POST requests, as long as they were set no more than two minutes before the request was made"
      - "Setting the domain makes the cookie available to that domain and all its subdomains."
      - "This guarantees that such cookies are only sent to the host that set them"
      - "navigations inside <iframe> elements"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/config
    quotes:
      - "gtag('set', 'cookie_flags', 'SameSite=None;Secure');"
      - "The gtag('config') command is deprecated."
      - "Set to 'auto' (the default value) to set the cookie to the top level domain plus one subdomain"
      - "In Google Tag Manager, set cookie_flags in your destination tag's"
  - url: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
    quotes:
      - "tricks an authenticated user's web browser into performing an unwanted action on a trusted site"
      - "be careful to NOT set a cookie specifically for a domain"
      - "a subdomain has a CNAME to domains not in your control"
  - url: https://developer.chrome.com/docs/devtools/application/cookies
    quotes:
      - "Open Application > Storage > Cookies and select an origin."
  - url: https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Privacy_sandbox/Partitioned_cookies
    quotes:
      - "with a separate cookie jar per top-level site"
      - "Partitioned cookies must be set with Secure."
---

Three attributes decide who can see a cookie. A login cookie should have all of them. An analytics cookie that a script manages cannot, and scanners that complain about it are asking for something that would break it.

| Attribute | What it does | Login cookie | Analytics cookie set by a script |
|---|---|---|---|
| `Secure` | Sent over HTTPS only[^1] | Yes | Yes, on an HTTPS site |
| `HttpOnly` | Scripts cannot read it[^1] | Yes | No. The tag has to read it |
| `SameSite` | Limits sending on requests from other sites[^1] | `Lax` or `Strict` | `Lax`, unless you run in frames |

```text
Set-Cookie: __Host-session=VALUE; Path=/; Secure; HttpOnly; SameSite=Lax
```

The prefix `__Host-` makes the browser insist that the cookie belongs to one host only.[^1] No subdomain can receive it.

## SameSite and the return from payment

`Lax` sends the cookie when somebody follows a link to you, but not when another site submits a form to you with `POST`.[^1] If your payment or login provider sends customers back in that way, the visitor arrives without a session: signed out, with an empty cart, and on a confirmation page that has nothing to report to your analytics.

It is hard to reproduce. When a cookie has no `SameSite` value, some browsers assume `Lax` but still include it in such a `POST` during its first two minutes.[^1] A quick test order passes, and a customer who takes longer to find a card fails.

Ask the provider for a return by ordinary link (`GET`) and carry an order reference in the address. Setting the session cookie to `None` also works, but gives up protection against forged requests.

## When you need SameSite=None

A page in a frame on another site, such as a booking form, counts as cross-site, and `Lax` cookies are not sent there.[^1] The cookie then needs `SameSite=None`, which is accepted only together with `Secure`.[^1]

For Google Analytics, the setting is `cookie_flags`. In Tag Manager it belongs in the tag's configuration settings. In page code, set it before the tag starts. Older examples put it in `gtag('config')`, which Google has deprecated.[^2]

```javascript
gtag('set', 'cookie_flags', 'SameSite=None;Secure');
```

This makes the cookie eligible, not certain. Browsers that block [third-party cookies](doc:concepts/tracking/cookie-deprecation) still refuse it. `Partitioned`, which also requires `Secure`, stores a separate copy for each embedding site.[^5] That keeps a visit together inside the frame but does not connect it with visits to your own site. On a site that is never framed, leave the flags alone.

## Forged requests

`SameSite` helps against cross-site request forgery, in which another site makes the browser of a signed-in visitor do something on yours.[^3] `Lax` stops the usual form of it. Keep your framework's CSRF tokens as well, and never let a plain link change data.

## Cookies shared with subdomains

A cookie with a `Domain` value goes to every subdomain.[^1] Google Analytics sets its cookie this way by default,[^2] so that `www` and `shop` recognize the same visitor. For a session cookie it is a risk: OWASP warns about subdomains whose DNS record points to somebody else's servers.[^3] That describes the usual setup of email click tracking and landing page tools. Those vendors receive every cookie that covers the whole domain, so leave `Domain` out for logins.

## Check your own site

In Chrome's developer tools, open **Application → Storage → Cookies** and select your site.[^4] Look at the session cookie first. A missing `HttpOnly` there is a real finding. On `_ga` it is not.
