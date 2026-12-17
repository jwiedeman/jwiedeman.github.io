---
title: Cross-domain tracking
summary: Set cookie_domain to share a visitor across subdomains, list other domains in cross_domain so links carry the cookie, and identify logged-in users on every site.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/docs/cross-domain-tracking
  - https://docs.woopra.com/docs/methods
  - https://docs.woopra.com/docs/3rd-party-cookie-method-pro-plan-only
  - https://docs.woopra.com/reference/woopraconfig
order: 4
---

Woopra recommends one project for all your domains, so a person has one journey. Without setup, each domain sets its own cookie and the same visitor becomes two profiles.

## Users who log in everywhere

If people are identified with the same `id` or email on each domain, profiles merge by themselves. You need nothing else.

## Subdomains

By default the cookie belongs to the exact website domain. Set it on the parent domain on every subdomain:

```js
woopra.config({
  domain: 'mybusiness.com',
  cookie_domain: '.mybusiness.com'
});
```

## Separate domains

List the other domains, and the tracker adds the visitor's cookie value to links pointing there. The receiving site reads it and keeps the same visitor:

```js
woopra.config({
  domain: 'mybusiness.com',
  cross_domain: ['mybusiness-shop.com', 'mybusiness.io']
});
```

Put the same project name and setting on both sides. Woopra calls this URL decoration. It works only when people move by clicking links, not by typing an address. Samples follow Woopra's documentation; we have not run them.

Woopra once offered a third-party cookie method for Enterprise customers. Its own documentation now calls it deprecated, because most browsers block third-party cookies.
