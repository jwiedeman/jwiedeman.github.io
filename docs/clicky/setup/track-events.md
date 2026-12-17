---
title: Track events and goals
summary: Log clicks and virtual pages with clicky.log, mark conversions and revenue with goals, and record split tests; events need a paid plan and goals need Pro or higher, with 30 predefined goals per site.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/custom/manual
  - https://clicky.com/help/custom
  - https://clicky.com/help/faq/features/goals
  - https://clicky.com/help/pricing
order: 2
---

Clicky has no named events with properties. An action is a **URL** with a title and a type, and conversions are **goals**.

## Log an action

```js
clicky.log('#menu/pricing', 'Opened pricing menu');          // a click
clicky.log('/virtual/step-2', 'Checkout step 2', 'pageview'); // a page view
clicky.log('https://partner.example', 'Partner', 'outbound');
```

| Argument | Meaning |
|---|---|
| `href` | Required. Start events with `#` or `/`; outbound links with `http` or `https` |
| `title` | Optional label |
| `type` | `click` (the default), `pageview`, `download` or `outbound` |

Any paid plan can use `clicky.log`. Outbound links and file downloads are tracked automatically on paid plans; set `clicky_custom.outbound_pattern` (for example `'/go/'`) if your outbound links go through redirects.

## Goals

Goals mark a visit as successful. Define them in the site's goal setup, where each gets a numeric ID, by URL pattern, or declare them in code:

```js
clicky.goal('10', '49.95');        // goal 10 with revenue, from a click or other event
clicky.goal('Downloaded guide');   // a "dynamic" goal created by name
```

To declare a goal in the page itself, for example on an order confirmation, set it before the tracking code:

```html
<script>
  var clicky_custom = clicky_custom || {};
  clicky_custom.goal = { id: '10', revenue: '49.95' };
</script>
```

Revenue can only be recorded with a goal declared in code. Predefined goals are limited to 30 per site; dynamic goals are unlimited but cannot be renamed, given icons or used in funnels. Goals need a Pro plan or higher. `clicky.goal()` is for JavaScript events only; Clicky warns that other uses behave unpredictably.

## Split tests

```js
clicky_custom.split = { name: 'Landing page', version: 'New landing page' };
```

Goals can then be compared by version.

## Campaigns

Clicky reads UTM tags from landing addresses. With visitor privacy off, campaigns and referrers are kept in a cookie for 30 days so later conversions keep their source; `sticky_data_disable` stops that.

Samples follow Clicky's documentation; we have not run them.
