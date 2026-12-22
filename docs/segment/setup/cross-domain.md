---
title: "Cross-domain tracking"
summary: "Subdomains work without setup. For separate domains, put the anonymous ID in the link as ajs_aid, because Segment no longer sells its cross-domain product."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
    quotes:
      - 'include the Segment Analytics.js snippet on each subdomain'
      - 'on the top-level domain, so that users are tracked across any subdomain'
      - 'you can either use the same Segment source, or use separate sources for each subdomain'
      - 'you must call analytics.reset() for each subdomain to completely clear out the user session'
      - 'doesn''t offer tracking across top-level domains out of the box'
      - 'Analytics.js reads that value and sets the anonymousId to it, rather than generating a new one'
      - 'The Ready method isn''t invoked if any destination throws an error'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/troubleshooting
    quotes:
      - 'first party cookies cannot be set on them'
      - '*.github.io *.herokuapp.com *.appspot.com'
  - url: https://www.twilio.com/docs/segment/connections/sources/cross-domain
    quotes:
      - 'Cross-domain analytics is no longer being offered as a product for new customers.'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/querystring
    quotes:
      - 'The anonymousId to set for the user.'
      - 'This triggers an Identify call.'
      - 'This triggers a Track call.'
      - 'you can entirely disable query string processing by setting useQueryString to false'
      - 'keep query string processing on, but enforce validation rules'
  - url: https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
    quotes:
      - 'If the user logs in on both the app and website, they would count as one MTU: two different anonymousIds attached to one userId.'
      - 'adds the number of unique anonymousIds that were not associated with a userId'
  - url: https://github.com/segmentio/analytics-next/blob/master/packages/browser/src/core/query-string/index.ts
    quotes:
      - 'const { aid: aidPattern = /.+/, uid: uidPattern = /.+/ }'
      - 'if (uidPattern.test(uid))'
      - 'calls.push(analytics.track(event, props))'
order: 5
---

## Subdomains

`www.example.com` and `app.example.com` share the same visitor automatically, because the anonymous ID is set on `example.com`. Put the snippet on both. They can use one source or two.[^1]

One catch: local storage, where traits are kept, is not shared between subdomains. To clear a session fully at logout, call `reset()` on each subdomain.[^1]

Sharing does not work on hosting domains such as `*.github.io`, `*.herokuapp.com` and `*.appspot.com`, because browsers refuse cookies for the shared part of the address.[^2] Use your own domain.

## Separate domains

`example.com` and `example-shop.com` cannot share a cookie, so a visitor who crosses gets a new anonymous ID and, without a login, counts as a second person.[^5] Segment used to sell a product called Cross-Domain Analytics. It is closed to new customers.[^3]

Pass the ID in the link instead. When Analytics.js finds an anonymous ID in the `ajs_aid` parameter, it uses that value rather than making a new one:[^1][^4]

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

We wrote this sample from the documented parameter and have not tested it on a live site. Note that `ready` does not run if any browser-side destination fails to start.[^1]

If both sites have logins, calling `identify` with the same user ID on each joins them without any of this.[^5]

## The risk in these parameters

Anyone can make a link containing `ajs_aid`, `ajs_uid` or `ajs_event`, and your site will set the ID, identify the visitor or record the event it names.[^4] A shared link also gives everyone who opens it the same identity. Limit what is accepted:

```js
analytics.load('YOUR_WRITE_KEY', {
  useQueryString: {
    aid: /^[0-9a-f-]{36}$/,
    uid: /^$/
  }
});
```

This accepts only IDs shaped like Segment's own and refuses every user ID. The patterns cover `ajs_aid` and `ajs_uid` only: in the library's source code, `ajs_event` is tracked without a check, so a link can still create events.[^6]

If you do not use the feature, set `useQueryString: false`, which turns off all three.[^4]
