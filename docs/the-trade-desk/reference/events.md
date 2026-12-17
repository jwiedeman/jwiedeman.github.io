---
title: Event names and parameters
summary: The predefined event names The Trade Desk accepts without setup, and the fields a conversion event can carry in the pixel and the Real-Time Conversion Events API.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/provider/docsApp/GuidesProvider/retail/doc/TrackingTagsEvents
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-track-realtimeconversion
  - https://github.com/thetradedesk/conversion-events-sdk-for-googletagmanager
order: 1
---

## Predefined event names

These map to an event tracker with no extra configuration. Names are lowercase with no separators. Others must be defined in the platform first.

| Stage | Names |
|---|---|
| Purchase and money | `purchase`, `donate`, `subscribe`, `reserve`, `starttrial` |
| Applications and leads | `applicationapproval`, `submitapplication`, `lead`, `submitform`, `completeregistration` |
| Checkout | `initiatecheckout`, `startcheckout` (the same thing), `addpaymentinfo`, `addbilling` |
| Cart and wish list | `addtocart`, `addtowishlist`, `wishlistitem`, `customizeproduct`, `viewcart` |
| Browsing | `viewitem`, `viewcontent`, `viewcategory`, `listview`, `pageview`, `sitevisit` |
| Search | `searchitem`, `searchcategory`, `search` |
| Account and contact | `login`, `contact`, `messagebusiness`, `direction`, `findlocation`, `schedule` |
| Engagement | `share`, `save`, `rate`, `invite`, `watchvideo`, `download`, `levelcomplete` |
| Ads | `adclick`, `adview` |

## GA4 to The Trade Desk

The Trade Desk's own GTM template suggests this mapping.

| GA4 | The Trade Desk |
|---|---|
| `page_view` | `sitevisit` |
| `view_item` | `viewitem` |
| `add_to_cart` | `addtocart` |
| `add_to_wishlist` | `wishlistitem` |
| `view_cart` | `viewcart` |
| `begin_checkout` | `startcheckout` |
| `purchase` | `purchase` |
| `search` | `searchitem` |
| `generate_lead` | `messagebusiness` |
| `login` | `login` |

## Event fields

| Field | Notes |
|---|---|
| `adv` / `advertiserId` | Advertiser ID. Not for merchants |
| `merchant_id` / `merchantId` | Merchant ID. Merchants only |
| `pixel_id` or `pixel_ids` | Universal pixel ID or event tracker ID. `tracker_id` and `upixel_id` are deprecated |
| `event_name` | One of the names above |
| `order_id` | Your order number |
| `value`, `currency` | Revenue and ISO 4217 code. `value` is required on purchases sent to the API |
| `items` | `item_code`, `name`, `qty`, `price`, `cat`, `item_brand` |
| `td1` to `td10` | Your own values |
| `referrer_url` | Page address. Required with a universal pixel ID in the API |
| `client_ip` | The visitor's IP, not your server's |
| `adid`, `adid_type` | A user ID and its type: `TDID`, `IDFA`, `AAID`, `DAID`, `NAID`, `IDL`, `EUID` or `UID2`. Type defaults to `TDID` |
| `tdid`, `uid2_token`, `idfa`, `aaid`, `daid`, `naid`, `idl` | Individual ID fields |
| `imp` | Impression ID, when your own attribution model credits a specific Trade Desk impression |
| `privacy_settings` | `privacy_type` (`GDPR` or `GPP`), `is_applicable`, `consent_string` |
| `data_processing_option` | `policies: ["LDU"]` and `region` such as `US-CO` |

`idl` must be a LiveRamp RampID mapped for The Trade Desk.
