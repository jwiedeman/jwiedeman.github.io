---
title: Cross-domain tracking
summary: Subdomains share one visitor automatically; for separate domains, add the visitor's ID to the link as kmi, or identify logged-in users on both sides.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/docs/can-i-use-the-javascript-library-on-multiple-domains
    quotes:
      - "by default we will be able to remember it is the same visitor as they browse from one subdomain to the next"
      - "you can specify a cookie domain KM_COOKIE_DOMAIN before the Kissmetrics Javascript is included"
      - "That lets you identify a logged-in customer with the same username/email address/database ID, regardless of which domain they're on."
      - "append the destination URL with our URL API, which lets you pass their KM ID from the first domain to the next"
      - "Be sure that the same Kissmetrics code block is on both domain's webpages."
      - "The URL API treats the transferred ID as a \"known\" ID."
      - "you'll have to alias the anonymized and known id's together, rather than rely on identify to do the job"
      - "it's much harder to compare activity across the domains"
      - "Visited Site and Ad Campaign Hit would include Visits and Ad hits to all of your domains."
  - url: https://support.kissmetrics.io/docs/events-visits-the-url
    quotes:
      - "This lets our Event Manager differentiate events that occur on similar URLs"
      - "This option is enabled by default."
  - url: https://support.kissmetrics.io/docs/url-api
    quotes:
      - "you should have Tagged URLs enabled in your site settings (it's on by default)"
      - "Please note that anyone who clicks on that link (or visits that URL) will be identified as"
      - "we recommend not identifying by a user's email address in this way"
  - url: https://support.kissmetrics.io/docs/kissmetrics-and-iframes
    quotes:
      - "You will just need to make sure that you add a copy of the Kissmetrics snippet to the iframe, as well as the parent site."
      - "if we are not able to add the code to the iframe, there will be no way to track the contents of the iframe"
      - "pass the ID into the iframe"
      - '"KMID:"+KM.i(), "*"'
      - 'function listener(event){ eventsplit = event.data.split(":");'
order: 5
---

## Subdomains

`www.example.com`, `app.example.com` and `help.example.com` share the same visitor if the same snippet is on each.[^1] If you build URL rules in the Event Manager, keep **Include URL Host and Subdomain** on in the JavaScript settings, so rules can tell the subdomains apart. It is on by default.[^2]

To give one subdomain its own visitors, set the cookie domain before the snippet:[^1]

```js
var KM_COOKIE_DOMAIN = 'www.example.com';
```

## Separate domains

`example.com` and `example-checkout.com` cannot share a cookie. Kissmetrics documents two ways round that:[^1]

1. **Identify on both.** If people log in on both sites, call `identify` with the same ID on each. This is the cleaner option.
2. **Carry the ID in the link.** Add `kmi` with the current ID to links that cross over:

```js
_kmq.push(function () {
  document.querySelectorAll('a.cross-domain').forEach(function (a) {
    var url = new URL(a.href);
    url.searchParams.set('kmi', KM.i());
    a.href = url.href;
  });
});
```

Put it after the links in the page, so they exist when it runs. We adapted it from Kissmetrics' sample, which breaks links that contain a `#`, and have not run it against a live account. The receiving site needs the same snippet, with the same API key,[^1] and **Tagged URLs** left on in its settings, which is the default.[^3]

### Alias at signup, not only identify

The second site treats a `kmi` value as a named identity, even when it was anonymous on the first. When that visitor later signs up, `identify` alone will not join the two. Call `alias` first:[^1]

```js
_kmq.push(function () {
  KM.alias(KM.i(), 'user-48213');
  KM.identify('user-48213');
});
```

Do this only at signup, for a visitor who is not yet known. If `KM.i()` already returns another customer's ID, the alias merges two people for good.

### Keep kmi links private

Everyone who opens a `kmi` link is identified as the same person.[^3] Never put one in an email that may be forwarded, or on a public page, and do not use an email address as the value.

## Iframes

A frame is a separate page and needs its own copy of the snippet. If you cannot add code inside it, as with many embedded form tools, Kissmetrics cannot track it. A frame on another domain also has its own visitor ID, so the parent page has to pass its ID in; Kissmetrics publishes [code that does this](https://support.kissmetrics.io/docs/kissmetrics-and-iframes) with `postMessage`.[^4] As published, it sends the ID to any origin and the frame never checks who sent the message.[^4] Name the frame's origin when you send and test `event.origin` when you receive, because a forged message would cause an alias that cannot be undone.

## One site or two

One API key for both domains gives a single journey from marketing site to checkout, but the automatic `Visited Site` and `Ad Campaign Hit` events then mix both. Separate sites are easier to read on their own and much harder to compare.[^1]
