---
title: Cross-domain tracking
summary: Subdomains share one visitor automatically; for separate domains, add the visitor's ID to the link as kmi, or identify logged-in users on both sides.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/docs/can-i-use-the-javascript-library-on-multiple-domains
  - https://support.kissmetrics.io/docs/url-api
  - https://support.kissmetrics.io/docs/javascript-settings
order: 5
---

## Subdomains

`www.example.com`, `app.example.com` and `help.example.com` share the same visitor if the same snippet is on each. If you build URL rules in the Event Manager, turn on **Include URL Host and Subdomain** in the JavaScript settings so the rules can tell the subdomains apart.

To give one subdomain its own visitors, set the cookie domain before the snippet:

```js
var KM_COOKIE_DOMAIN = 'www.example.com';
```

## Separate domains

`example.com` and `example-checkout.com` cannot share a cookie. Kissmetrics documents two ways:

1. **Identify on both.** If people log in on both sites, call `identify` with the same ID on each. This is the clean option.
2. **Carry the ID in the link.** Add `kmi` with the current ID to links that cross over:

```js
_kmq.push(function () {
  var id = encodeURIComponent(KM.i());
  document.querySelectorAll('a.cross-domain').forEach(function (a) {
    a.href += (a.href.indexOf('?') > -1 ? '&' : '?') + 'kmi=' + id;
  });
});
```

We adapted this from Kissmetrics' sample and have not run it. The receiving site must have the same API key's snippet.

The second site treats a `kmi` value as a named identity, not an anonymous one. When that visitor later signs up, `identify` will not join the two; call `alias` with `KM.i()` and the new ID first, then `identify`.

## One site or two

Tracking both domains under one API key gives one journey from marketing site to checkout, but the automatic `Visited Site` and `Ad Campaign Hit` events then mix both domains. Separate sites are simpler to read but cannot be compared person by person.

A `kmi` link identifies everyone who opens it as the same person. Never put one in an email that may be forwarded, or on a public page.
