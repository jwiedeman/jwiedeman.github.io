---
title: Event labels
summary: The fixed event names Quora defines for its pixel and Conversion API, the two events the pixel sends by itself, and how to read a pixel request.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/quora/quora-capi-tag/blob/main/README.md
    quotes:
      - "`Generic`, `ViewContent`, `AppInstall`, `Purchase`, `GenerateLead`, `CompleteRegistration`, `AddPaymentInfo`, `AddToCart`, `AddToWishlist`, `InitiateCheckout`, `Search`"
      - "Inherited events that do not map to one of these fall back to `Generic`"
  - url: https://business.quora.com/resources/quora-pixel-explained
    quotes:
      - "you can choose from 9 pre-set labels (ex. Generic, Purchase, etc.)"
      - "Do not install Event Pixels (ex. \"Generic\") on every page of your website"
  - url: https://a.quora.com/qevents.js
    quotes:
      - 'e.quoraPixelHelper("track","ViewContent")'
      - '"ViewContent"!=t||e!=this.lastViewContentUrl'
      - 'window.addEventListener("pagehide"'
      - 'this._getMetadata("DwellTime"'
      - 'c={j:1,u:e,tag:t,ts:(new Date).getTime()}'
      - 'n!==undefined&&(c.v=n),this.email!==undefined&&(c.em=this.email)'
      - 'a!==undefined&&(c.evid=a);var u=s();return u&&(c[v]=u)'
      - 'return"https://q.quora.com/_/ad/"'
      - 'if("string"!=typeof t)throw new Error("Quora Pixel Error: The second argument passed to qp is invalid.")'
  - url: https://github.com/segmentio/action-destinations/blob/main/packages/destination-actions/src/destinations/quora/trackConversion/constants.ts
    quotes:
      - "The ten standard Quora conversion types"
  - url: https://www.twilio.com/docs/segment/connections/destinations/catalog/quora-actions.md
    quotes:
      - "This destination is maintained by Quora"
order: 1
---

These are the names Quora lists for its own Conversion API tag.[^1] Names are written exactly as shown, with no spaces. Segment's integration, which Quora maintains,[^5] lists ten and leaves out `ViewContent`,[^4] so send a test before you rely on that one through the API.

| Name | Typical use |
|---|---|
| `Generic` | Anything without a closer name |
| `ViewContent` | Page or product view |
| `Search` | Site search |
| `AddToCart` | Item added to cart |
| `AddToWishlist` | Item saved |
| `InitiateCheckout` | Checkout started |
| `AddPaymentInfo` | Payment details entered |
| `Purchase` | Completed order |
| `GenerateLead` | Form submitted |
| `CompleteRegistration` | Account created |
| `AppInstall` | App installed |

Ads Manager offers nine preset labels for Event Pixels;[^2] the public guide does not list them all. The pixel script does not check names; it only requires text.[^3] A typo such as `purchase` or `Lead` is therefore sent without an error in the console.

`Generic` is a conversion label, not a page view. Quora warns against putting an Event Pixel such as `Generic` on every page.[^2]

## Events the pixel sends by itself

The script sends two events you did not write:[^3]

- **`ViewContent`** when the browser's history changes to a different URL. See [single-page sites](doc:quora-ads/setup/install#single-page-sites).
- **`DwellTime`**, the time spent, when the page is hidden, left or loses focus.

They are expected in the network tab and are not a sign of a double install.

## Read a pixel request

Each event is an image request to `https://q.quora.com/_/ad/<pixel ID>/pixel`, with these parameters among others:[^3]

| Parameter | Holds |
|---|---|
| `tag` | Event name |
| `u` | Page URL |
| `ts` | Time, in milliseconds |
| `v` | Conversion value, if you passed one |
| `evid` | Event ID, if you passed one |
| `em` | Hashed email, if [Advanced Match](doc:quora-ads/setup/consent#advanced-match) is on |
| `qclid` | Click ID, if the pixel stored one when the visitor arrived from an ad |
