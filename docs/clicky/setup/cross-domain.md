---
title: Subdomains and multiple sites
summary: Clicky covers subdomains of a registered domain automatically and can share its cookie across them with cookie_domain; it has no method for carrying a visitor between separate domains.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/custom
  - https://clicky.com/help/faq/tracking/no-visitors
  - https://clicky.com/help/faq/tracking/uniques
order: 4
---

## Subdomains

Traffic from subdomains of the registered domain is accepted without setup. What differs is the cookie, and only when visitor privacy is off (with the default privacy on, there is no tracking cookie at all):

- A visitor arriving at `example.com` or `www.example.com` gets a cookie for `.example.com`, which covers every subdomain.
- A visitor arriving first at `shop.example.com` gets a cookie for `.shop.example.com`, and becomes a new visitor if they then reach the root domain.

To avoid the second case, set the cookie domain before the tracking code on every subdomain:

```js
var clicky_custom = clicky_custom || {};
clicky_custom.cookie_domain = '.example.com';
```

Clicky marks this as an option for advanced users: a cookie domain must contain two dots, so if `www.example.com` redirects to `example.com` you must keep the default. Sample follows Clicky's documentation; we have not run it.

## Separate domains

Each domain is normally its own site in Clicky, with its own site ID and reports. Alternatively add the other domain as a **mirror domain** of one site so its traffic is accepted, but Clicky documents no way to carry a visitor's identity from one domain to the other. For logged-in users, attaching the same `username` as [custom data](doc:clicky/setup/identify-users) on both lets you find them in each.
