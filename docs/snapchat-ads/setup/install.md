---
title: Install the pixel
summary: Create a Snap Pixel in Ads Manager, add its base code to every page once, and pass hashed email or phone in the init call to improve matching.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Ads-API/snap-pixel
  - https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
  - https://docs.tealium.com/client-side-tags/snap-pixel-tag/
  - https://c15t.com/docs/integrations/snapchat-pixel
order: 1
---

Snap's step-by-step pixel guide is in its Business Help Center, which we could not read because it needs a browser to render. This page uses Snap's developer documentation and two integration guides that wrap the pixel; check the code Ads Manager gives you against it.

## 1. Create the pixel

Create the Snap Pixel in Ads Manager for your ad account. Each pixel belongs to an Organization and is linked to ad accounts; the Marketing API lists the pixels for an ad account or an Organization. Copy the pixel ID.

## 2. Add the base code

Use exactly one method:

- **Your shop or site platform has a Snapchat setting or app.** Use it, and do not add code as well.
- **A tag manager.** Most have a Snap Pixel template. Load it on all pages.
- **Code on the page.** Copy the base code from Ads Manager and paste it into the `<head>` of every page.

The base code loads `https://sc-static.net/scevent.min.js`, defines a queue named `snaptr`, then calls:

```js
snaptr('init', 'PIXEL_ID', {
  user_email: 'person@example.com'   // optional; hashed by the pixel before sending
});
snaptr('track', 'PAGE_VIEW');
```

This shows the two calls only, not the full snippet, and was not run against a live pixel. Leave the `PAGE_VIEW` line in; it is one of the events dynamic ads rely on.

## Pass customer details

The third argument to `init` improves matching. Send only what the visitor gave you and agreed to share.

| Key | Value |
|---|---|
| `user_email` | Plain email; the pixel hashes it with SHA-256 |
| `user_phone_number` | Digits with country code, such as `12125551212` |
| `user_hashed_email` | SHA-256 of the trimmed, lowercased email |
| `user_hashed_phone_number` | SHA-256 of the normalized phone number |

These names come from the Tealium integration guide, which cites Snap's help article.

## 3. Check it

Visit your site with ad blockers off, then open the pixel in Ads Manager's Events Manager and look for the page view. It can take some minutes to appear. Browser developer tools should show a request to Snap after the page loads.

## The cookie

The pixel stores a first-party cookie named `_scid` on your domain. Send its value with server events as `sc_cookie1`; see [click IDs and cookies](doc:snapchat-ads/setup/click-ids).

## Next

[Add events](doc:snapchat-ads/setup/track-events), then the [Conversions API](doc:snapchat-ads/setup/server-side).
