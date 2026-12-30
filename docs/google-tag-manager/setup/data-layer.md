---
title: "Data layer"
summary: "How to pass events and values from your site to GTM, in which order they are processed, and how values persist, merge and go stale."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/datalayer
    quotes:
      - "Tag Manager will begin to process all queued data layer push messages."
      - "Each message is processed one at a time, in the order it was received."
      - "any tags with trigger conditions that have been met will fire before Tag Manager moves on to the next message"
      - "the associated message is queued and processed after all other pending messages are evaluated"
      - "will persist only as long as the visitor remains on the current page"
      - "If you try to push a variable or event without the proper casing, the push won't work."
      - "Only one dataLayer object is supported per page."
      - "If you push a function to the data layer, it will be invoked with this set to an abstract data model."
      - "This is most useful with a page that will remain open and the data layer size continues to grow over time."
      - "Add a query parameter named \"l\" to the URL to set the new data layer name"
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "these values need to be pushed before or in the same object as the 'event' that triggers the tag"
      - "Version 2 supports deep structures with dot notation."
      - "products.0.name rather than products[0].name"
      - "Version 1 does not support dot notation, and it only fetches the most recently pushed value"
      - "you also overwrite the custom .push() listener added by the container library"
      - "they all need to use the same dataLayer name"
  - url: https://github.com/google/data-layer-helper/blob/master/README.md
    quotes:
      - "Array          | Array        | Recursively merge"
      - "Plain Object   | Plain Object | Recursively merge"
      - "add a truthy '_clear' attribute to the message with the key/value pair(s) you are targeting"
  - url: https://www.simoahava.com/gtm-tips/hitcallback-eventcallback/
    quotes:
      - "As soon as all tags which fire on the event that you pushed have executed, your callback function will fire."
  - url: https://www.simoahava.com/gtm-tips/use-eventtimeout-eventcallback/
    quotes:
      - "representing the number of milliseconds to wait before calling eventCallback anyway"
      - "now blocks Google Tag Manager, too. So even setting eventTimeout won't help."
  - url: https://www.simoahava.com/analytics/check-container-id-with-eventcallback/
    quotes:
      - "the eventCallback is called once for every single container on the page"
      - "if you are also loading gtag.js, eventCallback will be invoked once per each implementation thereof"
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

Pushes made before GTM has loaded are not lost. They wait in the array and are processed when the container loads,[^1] so your code never needs to wait for GTM.

## How GTM processes it

- **One message at a time, first in, first out.** All tags for one event are started before the next message is read.[^1]
- **Values are frozen during a message.** A push made by a tag, or by page code while tags are firing, joins the end of the queue.[^1] The current event cannot see it.
- **Values must arrive with the event or before it.**[^2] A missing value can read as `undefined` on the first attempt or retain a previous selection later on the same page.[^1][^3]

```javascript
// Wrong: this event cannot see the new plan yet
dataLayer.push({ event: 'signup' });
dataLayer.push({ plan: 'pro' });

// Use this instead of the two pushes above
dataLayer.push({ event: 'signup', plan: 'pro' });
```

For example, a visitor first selects `basic`, then upgrades to `pro` without reloading. If the second signup fires before the new plan arrives, the old `basic` value can look plausible in a report. Inspect the variable on the specific signup event in [Preview](doc:google-tag-manager/use/preview), then repeat the test after changing the plan.

## Values persist, merge and go stale

GTM copies every push into an internal model that lasts until the visitor leaves the page.[^1] A later push with the same key replaces a plain value but **merges** objects and arrays, as in Google's open-source data layer library.[^3] We ran this against a live container's code in December 2026:

```javascript
dataLayer.push({ event: 'a', cart: { coupon: 'SAVE', items: [{ id: 1 }, { id: 2 }] } });
dataLayer.push({ event: 'b', cart: { items: [{ id: 9 }] } });
// During event b, GTM sees:
// cart = { coupon: 'SAVE', items: [{ id: 9 }, { id: 2 }] }
```

The old coupon and the second item are still there. Two ways to prevent it, both of which worked in the same test:

- Push `null` first, as [ecommerce](doc:google-tag-manager/setup/ecommerce) code does: `dataLayer.push({ cart: null })`.
- Add `_clear: true` to the push that replaces the object. Google documents this for the library,[^3] not for GTM.

A Data Layer Variable set to **Version 2** merges and reads paths such as `cart.items.0.id` (dots, not brackets). **Version 1** returns only the latest push, without merging, and cannot read nested keys.[^2]

Nothing survives a page load. Values needed on every page must be pushed on every page.[^1]

## Rules

- Never write `dataLayer = [...]` after the snippet. It replaces the array GTM is listening to,[^2] and every later push goes nowhere.
- Names are case-sensitive, including `dataLayer` itself.[^1]
- Put `event` at the top level, as a string.
- Use one data layer per page.[^1] Several containers on a page must all use the same one.[^2]
- Push numbers as numbers: `49.99`, not `"$49.99"`.
- Do not push names, email addresses or phone numbers unless a tag needs them and you have a legal basis. Every script on the page can read the data layer.
- Do not use names that start with `gtm.`; GTM uses them for [its own events](doc:google-tag-manager/reference/data-layer-events).

## Wait until tags have fired

`eventCallback` runs when the tags for that event have finished.[^4] `eventTimeout` caps the wait: after that many milliseconds the callback runs anyway.[^5] Google's data layer guide mentions neither. The source is Simo Ahava, and the callback ran in our own test.

Never let navigation depend on GTM alone, because a blocked container will not run the callback, timeout or not.[^5] This code has its own timer:

```javascript
function trackThenGo(url) {
  var done = false;
  function go() { if (!done) { done = true; location.href = url; } }
  setTimeout(go, 1200);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'outbound_offer', eventCallback: go, eventTimeout: 1000 });
}
```

The `done` check matters because the timer also calls `go`, and because the callback runs once for every container and Google tag on the page.[^6] Each call passes the container's ID, if you need to tell them apart.

Test with the container loaded and again with it absent. With no container, the event sits in the array and the independent timer handles navigation. With two containers, the first callback wins. This example does not wait for the second container to finish.[^6]

## Read, set and reset directly

Push a function to reach the internal model:[^1]

```javascript
window.dataLayer.push(function () {
  console.log(this.get('page_type'));
  this.set('page_type', 'category');
  // this.reset(); clears everything
});
```

Use `dataLayer.push` for this, not `gtag()`, which ignores functions. `reset()` helps on pages that stay open for hours, where the data keeps growing.[^1] It also removes values that other tags may rely on.

## Use another name

If something else on the page already uses `dataLayer`, change the name in the snippet: the fourth argument of the older snippet, or `&l=myLayer` on the script URL of the new one.[^1] Then use that name everywhere.

The idea itself, and how to design names that work for more than one tool, is covered in [data layers](doc:concepts/tracking/data-layers).
