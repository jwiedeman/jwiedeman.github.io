---
title: Conversion categories and parameters
summary: The complete list of conversion action categories in Google Ads and the parameters a conversion event accepts from the Google tag.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/google-ads/api/reference/rpc/v25/ConversionActionCategoryEnum.ConversionActionCategory
  - https://support.google.com/google-ads/answer/10995103
  - https://support.google.com/google-ads/answer/7548399
  - https://support.google.com/google-ads/answer/6386790
  - https://support.google.com/google-ads/answer/13258081
order: 1
---

Google Ads does not have a fixed list of event names like an analytics tool. Every website conversion is sent as the same `conversion` event, and the **conversion action** it is sent to carries the meaning. Each action has a **category**, and actions with the same category form a **goal**, such as "Purchases", that campaigns can bid toward.

## Categories

The list below is the Google Ads API's, version 25. The interface shows the same categories with plain names ("Submit lead form" for `SUBMIT_LEAD_FORM`).

| Category | Meaning | Usual source |
|---|---|---|
| `PURCHASE` | A completed sale or order | Website, app, import |
| `ADD_TO_CART` | Product added to the cart | Website |
| `BEGIN_CHECKOUT` | Checkout started | Website |
| `SUBSCRIBE_PAID` | Paid subscription started | Website, app |
| `SIGNUP` | Account or service registration | Website, app |
| `SUBMIT_LEAD_FORM` | A form expressing interest in the business | Website |
| `BOOK_APPOINTMENT` | Appointment scheduled | Website |
| `REQUEST_QUOTE` | Request for a price or estimate | Website |
| `CONTACT` | Call, text, email or chat to the business | Website, calls |
| `PHONE_CALL_LEAD` | A call that shows interest | Calls |
| `GET_DIRECTIONS` | Looked up the location to visit | Website, Maps |
| `OUTBOUND_CLICK` | Clicked through to a partner site | Website |
| `PAGE_VIEW` | Viewed a page | Website |
| `DOWNLOAD` | Downloaded software or an app | Website, app |
| `ENGAGEMENT` | Engagement such as a long visit; used for imports from Analytics and Firebase | Import |
| `IMPORTED_LEAD` | A lead imported from another system | Import |
| `QUALIFIED_LEAD` | An imported lead your sales team judged likely to buy | Import |
| `CONVERTED_LEAD` | An imported lead that reached the stage you define as won | Import |
| `STORE_VISIT` | Visit to a physical store | Google's modeling |
| `STORE_SALE` | Sale in a physical store | Import |
| `IN_APP_AD_REVENUE` | Revenue from ads shown in your app | App |
| `YOUTUBE_FOLLOW_ON_VIEWS` | Watched more of a channel after seeing its ad | YouTube |
| `DEFAULT` | Anything else ("Other") | Any |

The API also returns `UNSPECIFIED` and `UNKNOWN`, which are not categories you choose. The "Usual source" column is our summary, not Google's.

Choose categories honestly. Bidding toward the Purchases goal uses every primary action in that category; a page view filed under Purchase will be bid on as a sale.

## Parameters of the conversion event

Sent with `gtag('event', 'conversion', {...})` or the matching fields of Tag Manager's Google Ads Conversion Tracking tag. See [track conversions](doc:google-ads/setup/track-events).

| Parameter | Required | Value |
|---|---|---|
| `send_to` | Yes | `AW-XXXXXXXXX/LABEL`: the conversion ID and the action's label |
| `value` | No | Number, such as `49.90`. Overrides the action's default value |
| `currency` | Send it with `value` | Three-letter code such as `USD`. Google's snippet always includes it |
| `transaction_id` | No, but advised for sales | Unique order ID, up to [[fact:google-ads#transaction_id_length]]. [Deduplicates](doc:google-ads/setup/track-events#stop-duplicate-conversions) repeats |
| `new_customer` | No | `true` or `false`, for new customer reporting and bidding |

Customer data for [enhanced conversions](doc:google-ads/setup/enhanced-conversions) is not a parameter of this event. It is set separately with `gtag('set', 'user_data', {...})` before the event.

Shopping and retail campaigns can also take cart data (the items in the order) for reporting by product. Google documents that separately, and we have not covered it here.
