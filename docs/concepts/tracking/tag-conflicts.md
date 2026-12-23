---
title: "Tag conflicts"
group: "When data is missing or wrong"
order: 8
summary: "What goes wrong when several tags share one page: events that leak into another account, a replaced data layer, and scripts that break each other or the site."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/documentation/meta-pixel/guides/track-multiple-events
    quotes:
      - "Even if there are two base Pixel codes, the `fbevents.js` code only downloads or loads once."
      - "This is why the `Step4` custom event is fired for Pixel A"
      - "These options enable you to selectively fire events for a specific Pixel"
  - url: https://developers.google.com/tag-platform/gtagjs/routing
    quotes:
      - "If a send_to parameter is not set, events are routed to the default target group."
      - "The default group includes all products and accounts from config commands on the page that have executed prior to the event."
      - "is only sent to a Google Analytics property with the destination ID"
  - url: https://developers.google.com/tag-platform/tag-manager/datalayer
    quotes:
      - "rely on a single, global JavaScript array named window.dataLayer"
      - "overwriting it with window.dataLayer = [] after GTM has loaded"
      - "Tags may not fire"
      - "Always instantiate the data layer using window.dataLayer = window.dataLayer || []; once per page"
  - url: https://developers.google.com/tag-platform/security/guides/consent
    quotes:
      - "If your consent code is called out of order, consent defaults won't work."
  - url: https://api.jquery.com/jQuery.noConflict/
    quotes:
      - "from the second version will return the globally scoped jQuery variables to those of the first version"
  - url: https://www.w3.org/TR/CSP3/
    quotes:
      - "adding additional policies to the list of policies to enforce can only further restrict the capabilities of the protected resource"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Event/stopPropagation
    quotes:
      - "prevents further propagation of the current event in the capturing and bubbling phases"
  - url: https://www.simoahava.com/gtm-tips/fix-problems-with-gtm-listeners/
    quotes:
      - "GTM attaches the listener on the top-most document node (the document itself)"
---

Tags on a page are not sealed off from each other. They share global names, the data layer, cookies and the page itself, so a tag can be correct alone and wrong next to another. If the problem is simply the same event counted twice in one account, see [duplicate events](doc:concepts/tracking/duplicate-events).

## Events that land in someone else's account

Two agencies each add their own pixel. Both assume that their events go to their own account. Often they do not.

**Meta.** The pixel's library loads once, however many copies of the base code there are, and `fbq('track', ...)` sends to every pixel that has been set up on the page. Agency B's custom event shows up in agency A's account. Use `trackSingle` or `trackSingleCustom` with a pixel ID to address one.[^1]

**Google's `gtag`.** An event without `send_to` goes to every account configured on the page before that moment.[^2] That makes the result depend on order: a `config` that runs late misses the early events. Name the destination when it matters:

```js
gtag('event', 'sign_up', { send_to: 'G-XXXXXXX' });
```

This is also a privacy question. An event meant for your analytics may be reaching an ad account that your notice does not mention.

## A data layer that was replaced

Google's tags read one global array, `window.dataLayer`. If a plugin or theme runs `window.dataLayer = []` after Tag Manager has loaded, later pushes go into an array nobody is watching, and tags may not fire.[^3]

Search the page source and scripts for `dataLayer =`. The safe form is `window.dataLayer = window.dataLayer || [];`, placed above the tag's own snippet.[^3] More faults of this kind are under [data layer problems](doc:concepts/tracking/data-layer-issues).

## Two sources of consent

A site with a consent tool, a theme setting and a tag manager template can end up with several sets of consent defaults. Order decides: Google warns that defaults do not work if the consent code is called out of order.[^4] Let one tool set the default and send the update, and switch the others off.

Two security policies behave differently. If the CDN and the site each send a Content Security Policy, both apply, and a second one can only forbid more.[^6] Allowing your vendor in one of them is not enough.

## Tags that break the site, or each other

- **A second jQuery.** A tag that loads its own copy takes over `$` and `jQuery`, and the site's plugins may vanish with the old copy. Calling `$.noConflict(true)` from the second copy hands the names back to the first.[^5] Not loading a second copy is better.
- **Swallowed clicks.** A script that calls `stopPropagation()` on a click keeps it from listeners further up the page.[^7] Google Tag Manager's is at the very top, on the document.[^8]
- **Loose variables.** Code in a custom HTML tag shares the page's global names. Wrap it in a function so that its `var data` cannot overwrite the site's.

## Find the culprit

1. List every tag on the page and where it comes from: theme, plugin, platform setting, tag manager, hard-coded. The platform's own integrations are the ones people forget.
2. Block one script's address in the browser's developer tools, reload, and repeat the action. If the fault disappears, you have one half of the conflict.
3. Bring it back and block the others in halves until you have the second.
4. Repeat with the cookie banner accepted and refused, because the order in which tags load changes.

Then decide on one owner for each vendor. A tag belongs either to the platform's integration or to the tag manager, never to both. The integration is usually the better choice where it can reach places you cannot, such as a hosted checkout. The tag manager is better where you need custom fields and one consent rule for everything.
