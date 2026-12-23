---
title: Event names and fields
summary: The 43 event names The Trade Desk accepts without setup, its suggested GA4 mapping, and the fields a conversion event can carry in the pixel and the Real-Time Conversion Events API.
status: proven
checked: 2026-12-22
sources:
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-track-realtimeconversion
    quotes:
      - 'The Trade Desk provides a list of events that you can map to an event tracker without any additional configuration.'
      - 'There is no functional difference between initiatecheckout and startcheckout.'
      - 'purchase The user completed a purchase'
      - 'levelcomplete The user completed a level in a game or experience.'
      - 'merchant_id Required, only for merchants'
      - 'adv Required, only for non-merchants'
      - 'If this property is provided, pixel_id is ignored.'
      - 'This property has been deprecated.'
      - 'value Required, only for purchase events'
      - 'Required, if you are including a universal pixel ID'
      - 'TDID, IDFA, AAID, DAID, NAID, IDL, EUID, or UID2'
      - 'If this field is empty and adid is not provided, the default value is TDID.'
      - 'serves as the device advertising ID for Android devices. cc9d5044-5837-4bcd-b339-26115f56deb6'
      - 'serves as the device advertising ID for iOS devices. 8887b1e6-82cd-4b44-b36e-1a25655349a1'
      - 'td1 - td10 Optional String(150)'
      - 'Required if country is set to United States'
      - 'Optional The full name of the country where the conversion occurred.'
      - 'item_code Required String The item identifier'
      - 'the product catalog category ID will be used'
      - 'The unique advertising ID for the event.'
      - 'Make sure that it is the client, not server, IP address.'
      - 'the unique ID for the impression to which the event is attributed'
      - 'region Required String The data processing option region'
      - 'Valid ADID types are: TDID, IDFA, AAID, NAID, UID2, EUID.'
      - 'include this property only if you want to use a different currency than the default currency that you set'
  - url: https://open.thetradedesk.com/provider/docsApp/GuidesProvider/retail/doc/TrackingTagsEvents
    quotes:
      - 'If you require event values not listed in the table, you can create them in the Platform UI'
      - 'you must use the event_name values without underscores'
      - 'generate_lead messagebusiness'
      - 'page_view sitevisit'
      - 'begin_checkout startcheckout'
  - url: https://github.com/thetradedesk/conversion-events-sdk-for-googletagmanager
    quotes:
      - 'The below are suggested translations of GA4 events to TTD events.'
      - 'add_to_wishlist wishlistitem'
      - 'search searchitem'
      - 'add_to_cart addtocart'
      - 'view_cart viewcart view_item viewitem'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
    quotes:
      - 'The maximum number of characters stored for the td dynamic parameter values is 64.'
      - 'By default, the pixel automatically extracts the referrer URL from the page where it is triggered'
      - 'merchantId: MERCHANT_ID_PLACEHOLDER, pixelIds:'
      - 'advertiserId: "ADVERTISER_ID_PLACEHOLDER", pixelIds:'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-data-deletion-optout-advertiser
    quotes:
      - 'Use the iOS ID for advertisers (IDFA) or Android advertising ID (AAID).'
order: 1
---

## Predefined event names

These work with an event tracker without extra setup.[^1] Write them in lowercase without underscores.[^2] Any other name must first be created in the platform.[^2]

| Stage | Names[^1] |
|---|---|
| Purchase and money | `purchase`, `donate`, `subscribe`, `reserve`, `starttrial` |
| Applications and leads | `applicationapproval`, `submitapplication`, `lead`, `submitform`, `completeregistration` |
| Checkout | `initiatecheckout` and `startcheckout` (no difference), `addpaymentinfo`, `addbilling` |
| Cart and wish list | `addtocart`, `addtowishlist`, `wishlistitem`, `customizeproduct`, `viewcart` |
| Browsing | `viewitem`, `viewcontent`, `viewcategory`, `listview`, `pageview`, `sitevisit` |
| Search | `searchitem`, `searchcategory`, `search` |
| Account and contact | `login`, `contact`, `messagebusiness`, `direction`, `findlocation`, `schedule` |
| Engagement | `share`, `save`, `rate`, `invite`, `watchvideo`, `download`, `levelcomplete` |
| Ads | `adclick`, `adview` |

Several names mean nearly the same thing. Pick one per action and keep to it, or your conversions are split between two events.

## GA4 to The Trade Desk

The Trade Desk suggests this mapping for Google Tag Manager.[^3]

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

`generate_lead` becomes `messagebusiness` even though a `lead` event exists. Either works, so choose before launch.

## Event fields

These are the API's names.[^1] The browser tag writes `advertiserId`, `merchantId` and `pixelIds` for the first three.[^4]

| Field | Notes |
|---|---|
| `adv` | Advertiser ID. Required unless you are a merchant |
| `merchant_id` | Merchant ID. Required for merchants |
| `pixel_id`, `pixel_ids` | Event tracker or universal pixel ID, or a list of both. If the list is present, `pixel_id` is ignored. `tracker_id` and `upixel_id` are deprecated |
| `event_name` | A name from the list above |
| `order_id` | Your order number |
| `value` | Revenue. Required for purchases |
| `currency` | ISO 4217 code. Merchants send it only when it differs from their default. [It does not convert anything](doc:the-trade-desk/setup/track-events#add-order-values-to-the-universal-pixel) |
| `items` | A list; see below |
| `td1` to `td10` | Your own values. The API accepts 150 characters,[^1] but the pixel guide says only 64 are stored for reports[^4] |
| `referrer_url` | Page address. Required with a universal pixel ID. The browser tag fills it in[^4] |
| `client_ip` | The visitor's address, not your server's |
| `country`, `region`, `city`, `zip`, `NielsenDMA` | Optional place of the conversion. `region` is required if the country is United States |
| `imp` | The impression to credit. See [your own attribution](doc:the-trade-desk/use/attribution#use-your-own-attribution) |
| `privacy_settings`, `data_processing_option` | See [consent](doc:the-trade-desk/setup/consent) |

Inside `items`, only `item_code` is required. `name`, `qty`, `price`, `cat` and `item_brand` are optional.[^1] If the item is in your product catalog under another category, the catalog's category wins.[^1]

## User ID fields

Send the ID in `adid` with its type in `adid_type`: `TDID`, `IDFA`, `AAID`, `DAID`, `NAID`, `IDL`, `EUID` or `UID2`.[^1] Or use the separate fields `tdid`, `idfa`, `aaid`, `daid`, `naid`, `idl`, `uid2_token` and `euid_token`.[^1] The API's error message for a bad type leaves `DAID` and `IDL` out of its list of valid types,[^1] so send a test event before you rely on either.

**The API reference has two descriptions the wrong way round.** It calls `idfa` the Android ID and `aaid` the iOS one.[^1] IDFA is Apple's and AAID is Android's, as The Trade Desk's own deletion guide says.[^5] Follow the names, not the descriptions.
