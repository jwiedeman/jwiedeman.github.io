---
title: Install the tag
summary: Get the Pinterest Tag base code from Ads Manager's Conversions page, put it in the head of every page once, and expect it to show as verified within about three hours.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.pinterest.com/en/business/article/install-the-pinterest-tag
  - https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
  - https://help.pinterest.com/en/business/article/enhanced-match
order: 1
---

You need a Pinterest business account and an advertiser account first.

## 1. Get the base code

1. Log in to the business account and open [[fact:pinterest-ads#conversions_path]].
2. If your domain is claimed and your platform has a Pinterest integration, the partners are listed there. Use one if it fits, and do not paste code as well.
3. Otherwise click **Get started**, then **Skip** for manual set-up, or **Email instructions** to send it to a developer.

Pinterest's help shows the set-up steps on desktop only.

## 2. Add it to every page

Paste the base code between `<head>` and `</head>` on every page, once per page. Pinterest's developer guide shows this shape, and asks you to copy your own code from Ads Manager rather than from the guide:

```html
<script type="text/javascript">
!function(e){if(!window.pintrk){window.pintrk=function(){
window.pintrk.queue.push(Array.prototype.slice.call(arguments))};
var n=window.pintrk;n.queue=[],n.version="3.0";
var t=document.createElement("script");t.async=!0,t.src=e;
var r=document.getElementsByTagName("script")[0];
r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");
pintrk('load', 'YOUR_TAG_ID');
pintrk('page');
</script>
<noscript>
<img height="1" width="1" style="display:none;" alt=""
src="https://ct.pinterest.com/v3/?tid=YOUR_TAG_ID&noscript=1" />
</noscript>
```

We have not run this against a live tag. The base code must run before any [event code](doc:pinterest-ads/setup/track-events) on the page. Every tag manager can load it as a custom tag.

## Options on load

The third argument to `load` takes settings:

```js
pintrk('load', 'YOUR_TAG_ID', {
  em: 'person@example.com',   // enhanced match; hashed by the tag before sending
  external_id: 'CUST-42',
  fp_cookie: true             // false stops first-party cookies
});
```

| Option | Effect |
|---|---|
| `em` | Enhanced match. Plain or SHA-256 hashed email; the tag hashes plain addresses in the browser. Helps where no Pinterest cookie exists, and with cross-device checkouts |
| `external_id` | Your own customer or visitor ID |
| `fp_cookie: false` | Stops the tag creating first-party cookies such as `_epik` on your domain |
| `fp_localStorage: false` | Stops it using local storage on your domain |

Enhanced match also has a switch in Ads Manager under **Conversions → Event quality**. In the `<noscript>` image, you must hash the email yourself and add it as `&pd[em]=`.

## 3. Check it

The tag should show as **verified** in Ads Manager within about three hours of its first use; Pinterest's help says changes can take up to 24 hours to appear. Click the tag to see **Tag event history**: each event, when it was last seen and how many fired in the past 24 hours. Fixed tag errors can take up to seven days to clear in some reports.

## Next

[Add event code](doc:pinterest-ads/setup/track-events), then the [Conversions API](doc:pinterest-ads/setup/server-side).
