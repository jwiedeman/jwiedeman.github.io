---
title: Conversion categories and parameters
summary: The complete list of conversion action categories in Google Ads and the parameters a conversion event accepts from the Google tag.
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/google-ads/api/reference/rpc/v26/ConversionActionCategoryEnum.ConversionActionCategory
    quotes:
      - "The category of conversions that are associated with a ConversionAction."
      - "ADD_TO_CART The addition of items to a shopping cart or bag on an advertiser site."
      - "BEGIN_CHECKOUT When someone enters the checkout flow on an advertiser site."
      - "BOOK_APPOINTMENT A booking of an appointment with an advertiser's business."
      - "CONTACT A call, SMS, email, chat or other type of contact to an advertiser."
      - "that has further completed a chosen stage as defined by the lead gen advertiser"
      - "DOWNLOAD Software download action (as for an app)."
      - "Intended to be used for GA, Firebase, GA Gold goal imports."
      - "GET_DIRECTIONS A search for an advertiser's business location with intention to visit."
      - "IMPORTED_LEAD A lead conversion imported from an external source into Google Ads."
      - "MESSAGE_LEAD A message or chat interaction to indicate interest in an advertiser's offering."
      - "OUTBOUND_CLICK A click to an advertiser's partner's site."
      - "PHONE_CALL_LEAD A call to indicate interest in an advertiser's offering."
      - "that has been further qualified by the advertiser (marketing/sales team)"
      - "SUBMIT_LEAD_FORM A submission of a form on an advertiser site indicating business interest."
      - "SUBSCRIBE_PAID The start of a paid subscription for a product or service."
      - "later watches either the same video or a video from the same channel as the ad"
      - "REQUEST_QUOTE A quote or price estimate request."
      - "SIGNUP Signup user action."
      - "PAGE_VIEW User visiting a page."
      - 'PURCHASE Purchase, sales, or "order placed" event.'
      - "STORE_SALE A sale occurring in a physical store. STORE_VISIT A visit to a physical store location."
      - "IN_APP_AD_REVENUE An in-app ad revenue conversion."
      - "DEFAULT Default category."
      - "UNKNOWN Used for return value only."
  - url: https://support.google.com/google-ads/answer/10995103
    quotes:
      - "Conversion actions that you add are automatically grouped into conversion goals based on their conversion category type"
      - "Only the primary conversion actions your campaign optimizes toward will appear in the “Conversions” and “Conversion value” columns"
  - url: https://support.google.com/google-ads/answer/7548399
    quotes:
      - "gtag('event', 'conversion', { 'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL', 'value': 0.0, 'currency': 'USD'"
      - "The new_customer parameter is optional and helps improve the accuracy of new customer acquisition reporting"
      - "calculate dynamically, populate with true/false"
      - "Ensure the correct conversion ID and label are used in the event snippet"
  - url: https://support.google.com/google-ads/answer/6386790
    quotes:
      - "The transaction IDs can include numbers, letters, and special characters like dashes or spaces, with a character limit of 64 characters."
      - "Adding a transaction ID is the recommended option for purchases."
      - "If there are 2 conversions for the same conversion action with the same transaction ID, Google Ads will know the second conversion is a duplicate."
  - url: https://support.google.com/google-ads/answer/13258081
    quotes:
      - "gtag('set', 'user_data', {"
  - url: https://developers.google.com/tag-platform/gtagjs/reference/parameters
    quotes:
      - "JavaScript callback function called when processing of an event command has completed."
      - "Timeout used for event_callback in milliseconds."
  - url: https://support.google.com/google-ads/answer/9028254
    quotes:
      - "you can provide the details of products sold for each transaction"
      - "Only sales of items from a Google Merchant Center ID that is linked to the Google Ads account are processed"
      - "Item IDs passed in the items array of your conversion tag must exactly match the id attribute in your Merchant Center feed."
      - "The conversions are biddable purchase conversions."
      - "download the list of flagged item IDs from the Google Ads diagnostics section for your conversion action"
order: 1
---

Google Ads has no list of event names like an analytics tool. Google's event snippet has the same event name, `conversion`, whatever is being counted.[^3] The **conversion action** it is sent to carries the meaning. Each action has a **category**, and actions in the same category form a **goal**, such as "Purchases", that campaigns can bid toward.[^2]

## Categories

These are the names in version 26 of the Google Ads API.[^1] The interface uses plain names, such as "Submit lead forms".[^2]

| Category | Meaning |
|---|---|
| `PURCHASE` | A sale or placed order |
| `ADD_TO_CART` | Items added to the cart |
| `BEGIN_CHECKOUT` | Checkout started |
| `SUBSCRIBE_PAID` | Paid subscription started |
| `SIGNUP` | A sign-up |
| `SUBMIT_LEAD_FORM` | A form that shows interest in the business |
| `BOOK_APPOINTMENT` | Appointment booked |
| `REQUEST_QUOTE` | Request for a price or estimate |
| `CONTACT` | Call, text, email, chat or other contact |
| `PHONE_CALL_LEAD` | A call that shows interest |
| `MESSAGE_LEAD` | A message or chat that shows interest |
| `GET_DIRECTIONS` | Searched for your location, intending to visit |
| `OUTBOUND_CLICK` | Click to a partner's site |
| `PAGE_VIEW` | Viewed a page |
| `DOWNLOAD` | Downloaded software, such as an app |
| `ENGAGEMENT` | Engagement such as a long visit. Meant for imports from Analytics and Firebase |
| `IMPORTED_LEAD` | A lead imported from another system |
| `QUALIFIED_LEAD` | An imported lead that your marketing or sales team has qualified |
| `CONVERTED_LEAD` | An imported lead that reached a further stage you define |
| `STORE_VISIT` | Visit to a physical store |
| `STORE_SALE` | Sale in a physical store |
| `IN_APP_AD_REVENUE` | Revenue from ads in your app |
| `YOUTUBE_FOLLOW_ON_VIEWS` | Watched the video, or another from the same channel, after seeing its ad |
| `DEFAULT` | The default category |

The API can also return `UNSPECIFIED` and `UNKNOWN`, which are not categories you choose.[^1]

Choose categories honestly. A campaign that uses the Purchases goal counts every primary action in it,[^2] so a page view filed under Purchase will be bid on as a sale.

## Parameters of the conversion event

Sent with `gtag('event', 'conversion', {...})`, or in the matching fields of Tag Manager's Google Ads Conversion Tracking tag. For a working example see [track conversions](doc:google-ads/setup/track-events).

| Parameter | Send it | Value |
|---|---|---|
| `send_to` | Always | `AW-XXXXXXXXX/LABEL`: the conversion ID and the action's label[^3] |
| `value` | For sales, and leads you put a price on | A number, such as `49.90`[^3] |
| `currency` | With `value` | Three-letter code, such as `USD`[^3] |
| `transaction_id` | For sales | Unique order ID, up to [[fact:google-ads#transaction_id_length]].[^4] [Removes repeats](doc:google-ads/setup/track-events#stop-duplicate-conversions) |
| `new_customer` | Optional | `true` or `false`, for new customer reporting[^3] |
| `event_callback` | Optional | A function to run once the event has been processed[^6] |
| `event_timeout` | Optional | How long to wait for that function, in milliseconds[^6] |

Customer details for [enhanced conversions](doc:google-ads/setup/enhanced-conversions) are not part of this event in Google's example. They are set separately with `gtag('set', 'user_data', {...})`.[^5]

## Cart data

A purchase can also carry the products sold, in an `items` array, which adds reports on items, basket size and, with your costs, profit. It works only for purchase actions used for bidding, and only for products in a Merchant Center account linked to Google Ads. Each item ID must match the `id` in the Merchant Center feed exactly.[^7]

### Which ID is wrong?

An order with two products carries three kinds of ID, and each is checked against a different list.

| Identifier | Example | Compare with |
|---|---|---|
| `send_to` | `AW-XXXXXXXXX/LABEL` | Conversion ID and label from the intended action[^3] |
| `transaction_id` | `ORDER-10023` | The shop's order record. Reuse it if the same order is sent again.[^4] |
| Item IDs | `shirt-navy-m`, `cap-black` | The two corresponding Merchant Center feed IDs[^7] |

If the order appears but a product is missing, its item ID is the likely fault: a parent ID of `shirt` does not match a variant ID of `shirt-navy-m`. The conversion action's diagnostics offer a list of mismatched item IDs to download.[^7]
