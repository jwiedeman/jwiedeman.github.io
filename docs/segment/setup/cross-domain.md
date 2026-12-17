---
title: "Cross-domain tracking"
summary: "Subdomains work without setup. For separate domains, put the anonymous ID in the link as ajs_aid, because Segment no longer sells its cross-domain product."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/sources/cross-domain
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/querystring
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/troubleshooting
order: 5
---

## Subdomains

`www.example.com` and `app.example.com` share the same visitor automatically, because the cookie is set on `example.com`. Put the snippet on both. They can use one source or two.

One catch: traits are kept in local storage, which subdomains do not share. After a logout, `reset()` on one subdomain leaves the traits on the other.

Sharing does not work on hosting domains such as `*.github.io`, `*.herokuapp.com` and `*.appspot.com`. Browsers treat each address there as a separate site. Use your own domain.

## Separate domains

`example.com` and `example-shop.com` cannot share a cookie, so a visitor who crosses gets a new anonymous ID and counts as a second person. Segment used to sell a product called Cross-Domain Analytics. It is closed to new customers.

Pass the ID in the link instead. When Analytics.js sees `ajs_aid` in the address, it uses that value:

```js
analytics.ready(() => {
  const id = analytics.user().anonymousId();
  document.querySelectorAll('a[href^="https://example-shop.com"]').forEach((a) => {
    const url = new URL(a.href);
    url.searchParams.set('ajs_aid', id);
    a.href = url.toString();
  });
});
```

We wrote this sample from the documented parameter and have not tested it on a live site. Note that `ready` does not run if any browser-side destination fails to start.

If both sites have logins, calling `identify` with the same user ID on each joins them without any of this.

## The risk in these parameters

Anyone can make a link containing `ajs_aid`, `ajs_uid` or `ajs_event`, and your site will act on it. A shared link also gives everyone who opens it the same identity. Limit what is accepted:

```js
analytics.load('YOUR_WRITE_KEY', {
  useQueryString: {
    aid: /^[0-9a-f-]{36}$/,
    uid: /^$/
  }
});
```

If you do not use the feature, set `useQueryString: false`.
