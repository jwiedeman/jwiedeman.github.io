---
title: Events not firing
summary: Find out whether a Volusion tag is in the wrong place for the theme, missing from checkout, or failing with a hidden error.
status: imported
order: 2
---

Start with the theme type, because it decides where code has to go. See [Add scripts and tags](doc:volusion/setup/add-scripts).

## No events at all

1. Open the live store in a private window and search the page source for the tool's ID.
2. If it is missing on a classic theme, check that you edited the template in use. The File Editor lists others.
3. If it is missing on a Site Designer theme, click **Publish**. Saved blocks are not live until then.
4. If it is present, look for red errors in the browser console, then check for a consent tool or an ad blocker.

A missing Meta Pixel often has a known cause: the sample in Volusion's help article contains an error. See [Meta Ads](doc:volusion/with/meta-ads).

## Page views work, store events do not

The tag is installed but the second piece is not. Google Analytics needs the extra script or block described under [Google Analytics](doc:volusion/with/google-analytics). On Site Designer, out-of-date blocks also leave events out.

## Purchases are missing

Order scripts belong in article 130, and read the `Order` and `OrderDetails` arrays. On the confirmation page, type this in the browser console:

```js
console.log(window.Order, window.OrderDetails);
```

| Result | Meaning |
|---|---|
| Both show data | The script in article 130 is wrong or blocked |
| Both are `undefined` | This page does not supply them. Check whether the store uses Premium Checkout |

Guides that tell you to edit `order_success.html`, or to use placeholders such as `%order_total%`, do not match Volusion's documentation.

## Tracking stops at checkout

Premium Checkout has its own Tag Manager setting. See [Google Tag Manager](doc:volusion/with/google-tag-manager).

For faults that are not specific to Volusion, see [events not firing](doc:concepts/tracking/events-not-firing).
