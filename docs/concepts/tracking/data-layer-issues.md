---
title: "Data layer problems"
group: "When data is missing or wrong"
order: 7
summary: "Find out why a tag reads an empty, old or doubled value from the data layer, starting from the symptom."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/datalayer
    quotes:
      - "it will overwrite any existing values in the dataLayer"
      - "The dataLayer object name is case-sensitive"
      - "Each message is processed one at a time, in the order it was received."
      - "Only one dataLayer object is supported per page."
      - "pushed to an instance of dataLayer that Google Tag Manager or the Google tag is not actively monitoring"
      - "must be declared in the data layer on each page of your website"
      - "This means that any updated data layer values are not guaranteed to be available for the next event."
  - url: https://github.com/google/data-layer-helper/blob/master/README.md
    quotes:
      - "Array | Array | Recursively merge"
      - "Plain Object | Other | Overwrite existing value"
  - url: https://github.com/google/data-layer-helper/blob/master/src/helper/data-layer-helper.js
    quotes:
      - "const oldPush = this.dataLayer_.push;"
      - "this.dataLayer_.push = function() {"
  - url: https://github.com/adobe/adobe-client-data-layer/wiki
    quotes:
      - "event and eventInfo are neither persisted in the data layer array nor in its state"
      - "Sets up a function that will be called whenever the specified event is triggered."
      - "it will wrap the push() method of the data layer array"
      - "only the push() method can be relied on to exist"
      - "should only be accessed through a callback that ensures the data layer has properly initialized"
      - "Deleting a data layer entry can be done by pushing a null or undefined value to that key"
      - "it will overwrite the data of the inner array"
  - url: https://docs.tealium.com/platforms/javascript/universal-data-object/
    quotes:
      - "UDO variables set after loading utag.js are ignored."
      - "All product array variables must have the same number of elements to ensure data alignment."
  - url: https://developer.mozilla.org/en-US/docs/Glossary/SPA
    quotes:
      - "loads only a single web document, and then updates the body content of that single document via JavaScript APIs"
---

Look at the data layer at the moment of the event, not at how it ends up. A value can be correct in the console ten seconds later and still have been missing when the tag read it. Your tag manager's preview mode shows the state event by event.

| Symptom | Likely cause |
|---|---|
| Value is `undefined` in the tag, correct in the console | [It arrived after the event](#the-value-arrives-too-late) |
| No event appears at all | [Nobody is listening to that array](#nobody-is-listening), or the name has different capitals |
| Products from an earlier page or action | [Old values were merged in](#old-values-come-back) |
| Right on the first page, empty on the second | [Values do not survive a page load](#values-vanish-or-linger-between-pages) |
| Revenue is zero or absurd | [The price is text](#the-type-is-wrong) |
| Every event appears twice | Two pieces of code push it. See [duplicate events](doc:concepts/tracking/duplicate-events) |

## See what was pushed

For Google's layer, paste this into the console. It lists the entries in order:

```javascript
window.dataLayer.forEach(function (entry, i) {
  console.log(i, entry.event || entry[0] || '(no event)', entry);
});
```

This does not work for Adobe's layer, which does not keep events in its array.[^4] Listen for them with `addEventListener()` instead.

If the event is missing here, the fault is in the site's code. If it is present, with its values in the same entry, look in the tag manager.

## The value arrives too late

Google Tag Manager handles one message at a time, in the order received.[^1] An event followed by a second push with its data fires the tag before the data exists. Put both in one push. The same applies to a tag that adds a value while other tags are firing: Google does not guarantee it for the next event.[^1]

Tealium is stricter. It ignores anything added to `utag_data` after `utag.js` has loaded.[^5]

## Nobody is listening

Tag managers listen by replacing the array's `push` method; Google's helper library[^3] and Adobe's[^4] both do. Code that later runs `dataLayer = [...]` creates a new array without that replacement. Google says tags may not fire for events pushed to an array it is not monitoring.[^1] To test for it:

```javascript
// true: this array has the browser's plain push, so nothing is listening to it
window.dataLayer.push === Array.prototype.push
```

`true` means either that the container has not loaded or that the array was replaced afterwards. Search the site's code for `dataLayer = [` and change it to `window.dataLayer = window.dataLayer || []`, followed by a `push` of the values. The name is case-sensitive,[^1] so check for `datalayer` as well.

With Adobe's layer, a different mistake gives a similar result. Until its script has loaded only `push()` is certain to exist, so code that calls `getState()` directly can fail. Adobe says to call it from inside a pushed function.[^4]

## Old values come back

By Google's merge rules, a new array is laid over the old one position by position instead of replacing it.[^2] After a list of ten products, a push with one product leaves nine old ones behind it. Push `null` for the object first; that replaces it.[^2]

Adobe's layer replaces arrays but merges objects, so an old coupon can outlive its cart there too. Push `null` or `undefined` for that key to delete it.[^4]

## Values vanish or linger between pages

After a normal page load the layer starts empty, so shared values have to be pushed on every page.[^1] A [single-page app](doc:concepts/tracking/spa-tracking) has the opposite problem: it loads one document and swaps the content,[^6] so the previous page's values stay until you overwrite them. Reset the page-level keys on each route change.

## The type is wrong

`"1,299.00"` is text, and JavaScript's `parseFloat` turns it into 1, because it stops at the comma. Correct it where the value is created, not with a formula in each tag. In Tealium also check the lengths: the product arrays must all have the same number of elements, or a price is matched to the wrong product.[^5]

## Stop it coming back

Add one [automated check](doc:concepts/tracking/tag-validation#automate-the-purchase) that places a test order and compares the `purchase` push with the order. For Google Tag Manager's own quirks, see [its data layer page](doc:google-tag-manager/setup/data-layer).
