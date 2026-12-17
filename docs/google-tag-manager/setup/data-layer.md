---
title: "Data layer"
summary: "How to pass events and values from your site to GTM, in which order they are processed, and how values persist, merge and go stale."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/tag-platform/tag-manager/datalayer
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
  - https://www.simoahava.com/gtm-tips/hitcallback-eventcallback/
  - https://support.google.com/tagmanager/answer/7683362
order: 3
---

`window.dataLayer` is an array on the page. Your code pushes objects into it, and GTM reads them in order. Anything with an `event` key can fire a trigger. Anything else only sets values.

## Set it up

Create it above the GTM snippet, and put there whatever tags need from the first moment:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    page_type: 'product',
    logged_in: true
  });
</script>
<!-- Google Tag Manager snippet goes here -->
```

Later, push an event when something happens:

```javascript
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: 'newsletter_signup',
  form_location: 'footer'
});
```

In GTM, create a **Custom Event** trigger for `newsletter_signup`, and a **Data Layer Variable** for `form_location`.

Pushes made before GTM has loaded are not lost. They wait in the array and are processed in order, so your code never needs to wait for GTM.

## How GTM processes it

- **One message at a time, first in, first out.** All tags for one event are started before the next message is read.
- **Values are frozen during a message.** A push made by a tag, or by page code while tags are firing, joins the end of the queue. The current event cannot see it.
- **Values must arrive with the event or before it.** Otherwise the variable is `undefined`:

```javascript
// Wrong: the trigger fires before plan exists
dataLayer.push({ event: 'signup' });
dataLayer.push({ plan: 'pro' });

// Right
dataLayer.push({ event: 'signup', plan: 'pro' });
```

## Values persist, merge and go stale

GTM copies every push into an internal model that lasts until the page unloads. A later push with the same key replaces a plain value but **merges** objects and arrays. We confirmed this in a live container in December 2026:

```javascript
dataLayer.push({ event: 'a', cart: { coupon: 'SAVE', items: [{ id: 1 }, { id: 2 }] } });
dataLayer.push({ event: 'b', cart: { items: [{ id: 9 }] } });
// During event b, GTM sees:
// cart = { coupon: 'SAVE', items: [{ id: 9 }, { id: 2 }] }
```

The old coupon and the second item are still there. Clear an object before reusing it, which is why [ecommerce](doc:google-tag-manager/setup/ecommerce) code always starts with `dataLayer.push({ ecommerce: null })`.

A Data Layer Variable set to **Version 2** merges and reads paths such as `cart.items.0.id` (dots, not brackets). **Version 1** returns only the latest push, without merging, and cannot read nested keys.

Nothing survives a page load. Values needed on every page must be pushed on every page.

## Rules

- Never write `dataLayer = [...]` after the snippet. It replaces the array GTM is listening to, and every later push goes nowhere.
- Names are case-sensitive, including `dataLayer` itself.
- Put `event` at the top level, as a string.
- Use one data layer per page. All containers on the page share it.
- Push numbers as numbers: `49.99`, not `"$49.99"`.
- Do not push names, email addresses or phone numbers unless a tag needs them and you have a legal basis. Every script on the page can read the data layer.
- Do not use names that start with `gtm.`; GTM uses them for [its own events](doc:google-tag-manager/reference/data-layer-events).

## Wait until tags have fired

`eventCallback` runs when the tags for that event have finished. Google does not document it. Simo Ahava does, and it ran in our December 2026 test. `eventTimeout` is meant to cap the wait in milliseconds; we have not confirmed that it does, so the code below has its own timer. Never let navigation depend on GTM alone, because a blocked container will not run the callback:

```javascript
function trackThenGo(url) {
  var done = false;
  function go() { if (!done) { done = true; location.href = url; } }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'outbound_offer', eventCallback: go, eventTimeout: 1000 });
  setTimeout(go, 1200);
}
```

The `done` check matters because both the callback and the timer call `go`.

## Read, set and reset directly

Push a function to reach the internal model:

```javascript
window.dataLayer.push(function () {
  console.log(this.get('page_type'));
  this.set('page_type', 'category');
  // this.reset(); clears everything
});
```

`reset()` helps on pages that stay open for hours, where the data keeps growing. It also removes values that other tags may rely on.

## Use another name

If something else on the page already uses `dataLayer`, change the name in the snippet: the fourth argument of the older snippet, or `&l=myLayer` on the script URL of the new one. Then use that name everywhere.

The idea itself, and how to design names that work for more than one tool, is covered in [data layers](doc:concepts/tracking/data-layers).
