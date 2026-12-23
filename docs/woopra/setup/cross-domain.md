---
title: Cross-domain tracking
summary: Set cookie_domain on your subdomains, list your other domains in cross_domain so that links carry the visitor's cookie, and set hide_xdm_data so that the ID is not copied and shared.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.woopra.com/docs/cross-domain-tracking
    quotes:
      - "You can send all of your customer data to a single project."
      - "The second option is the Woopra preferred method for customer tracking"
      - "the cookies associated with that user are inaccessible, which causes split profiles in your Woopra project"
  - url: https://docs.woopra.com/docs/methods
    quotes:
      - "If your users are being identified on each of your domains, then there is no need for you to over-complicate your configuration with cross-domain tracking."
      - "it will transfer the cookie value to the end of the query string of the new domain"
      - "Woopra will then automatically grab this cookie value from the URL and store it in the new domain."
  - url: https://docs.woopra.com/reference/woopraconfig
    quotes:
      - "Use .domain.com to share the cookie across subdomains."
      - "Woopra will inject the user cookie automatically to links pointing to any domain listed in this configuration."
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/tracker.js
    quotes:
      - "[KEY_COOKIE_DOMAIN]: `.${Woopra.getHostnameNoWww()}`"
      - "// overwrite saved cookie if id is in url if (url_id) { this.cookie = url_id; }"
      - "// Safe to remove cross domain url parameter after setupCookie is called"
      - "[KEY_HIDE_XDM_DATA]: false"
      - "elem.hostname.indexOf(domains[i]) !== -1"
      - "Decorates a given URL with a __woopraid query param with value of"
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/lib/global-events.js
    quotes:
      - "fire(KEY_AUTO_DECORATE, elem);"
      - "addEventListener(document, EVENT_MOUSEDOWN, onMouseDown, CAPTURE);"
  - url: https://docs.woopra.com/docs/3rd-party-cookie-method-pro-plan-only
    quotes:
      - "Most new browsers will block 3rd party cookies so this method is deprecated."
order: 4
---

Woopra recommends one project for all your domains. Each domain has its own cookie, so without setup the same visitor becomes two profiles.[^1] If people are identified with the same ID or email on every domain, their profiles merge and you can stop here.[^2]

## Subdomains

The cookie belongs to the current host, without `www`.[^4] A cookie set on `www.mybusiness.com` is therefore already readable on `app.mybusiness.com`, but one set on `app` is not readable on the main site. Visitors who start on a subdomain are the ones who split. Set the parent domain everywhere:[^3]

```js
woopra.config({
  domain: 'mybusiness.com',
  cookie_domain: '.mybusiness.com'
});
```

## Separate domains

List the other domains. Links to them then carry the visitor's cookie value, and the tracker on the other side stores it:[^2]

```js
woopra.config({
  domain: 'mybusiness.com',
  cross_domain: ['mybusiness-shop.com', 'mybusiness.io'],
  hide_xdm_data: true
});
```

Use the same project name on every site. A site can read an incoming ID without `cross_domain`. It needs the setting to pass the ID onward.

`hide_xdm_data` is in the tracker's source but not in Woopra's help. The value travels as `__woopraid` in the address, and by default it stays there. A visitor who copies that address into a chat hands over their identity, because the tracker lets the ID in the address replace the reader's own cookie.[^4] With the setting on, the ID is removed once it is read. We confirmed both in the live tracker, run in a simulated page on December 22, 2026.

## What it misses

- **Links opened without a mouse press.** The ID is added when the mouse button goes down on a link.[^5] A visitor who presses Enter on a focused link arrives without it.
- **Forms and redirects.** Only links are decorated.[^5] For anything else, build the address yourself with `woopra.decorate(url)`, another method found only in the source.[^4] It is available after the tracker has loaded.
- **Similar names.** Domains match on any part of the host name,[^4] so `shop.com` also matches `myshop.com`, and that site then receives your visitors' IDs. List full names.
- **Typed addresses and bookmarks.** There is no link to decorate, so only identification can join these visits.

Woopra's old third-party cookie method is deprecated, because browsers block those cookies.[^6]
