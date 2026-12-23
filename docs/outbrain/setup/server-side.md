---
title: Server-to-server conversions
summary: Add OutbrainClickId={{ob_click_id}} to the campaign's tracking settings, store the click ID, and send a GET to tr.outbrain.com/unifiedPixel with ob_click_id and the conversion name when the person converts.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.outbrain.com/help/advertisers/server2server-integrations/
    quotes:
      - "Select \"Event-Based Conversion\" (not \"URL-Based Conversion\")"
      - "you are not required to install this code on your site"
      - "OutbrainClickId={{ob_click_id}}"
      - "Your server needs to store this unique ID"
      - "https://tr.outbrain.com/unifiedPixel?ob_click_id=UNIQUE_CLICK_ID_VALUE&name=EVENT_BASED_CONVERSION_NAME"
      - "Make sure to leave the key \"ob_click_id\" and \"name\" as is, since those are the reserved names."
      - "The request for the pixel should be a GET request."
      - "&orderId=ORDER_ID &orderValue=ORDER_VALUE &currency=CURRENCY &timestamp="
      - "It will only include conversions that came from Outbrain."
      - "we are unable to troubleshoot issues that may arise from their implementation or investigate any conversion discrepancies"
      - "Event names are case-sensitive."
      - "yyyy-MM-dd HH:mm:ss"
  - url: https://www.outbrain.com/help/advertisers/what-are-outbrains-best-practices-for-naming-conversion-events/
    quotes:
      - "Outbrain does not support _ symbols in conversion event creation"
      - "replace with %20 when sending the postback"
      - "we treat clients' _ or %20 symbols as a space"
  - url: https://www.outbrain.com/help/advertisers/how-do-i-set-up-mobile-app-tracking/
    quotes:
      - "Outbrain is integrated with AppsFlyer, Kochava, Branch, Adjust, and Singular"
      - "the name \"OutbrainClickID\" can be altered"
      - "It is recommended to target Android or iOS devices separately per campaign."
  - url: https://www.outbrain.com/help/advertisers/offline-conversions/
    quotes:
      - "service-account-offline-conversions@teads.com"
      - "Make sure the subject of the email is your marketer ID."
      - "Outbrain Click ID (required)"
      - "only conversions that happened within a 72h window after the click occurred, will be taken into account for optimization purposes"
      - "Conversions should appear in the dashboard within 1-2 hours delay."
      - "In case there is a duplication of conversions, the system will deduplicate them."
      - "We recommend sending it each day, including data for the past 24 hours."
      - "do not alter any of the column names"
  - url: https://www.outbrain.com/help/advertisers/dynamic-values/
    quotes:
      - "always need to send the actual value as eg. '4.99' and not '4,99'"
  - url: https://www.outbrain.com/help/advertisers/import-conversion-data-from-adobe-analytics-to-outbrain/
    quotes:
      - "offline_conversions@outbrain.com"
order: 3
---

Server-to-server tracking reports conversions without the pixel. Outbrain puts a unique ID on each ad click, your server keeps it, and you send it back when that person converts. For mobile apps, AppsFlyer, Adjust, Branch, Kochava and Singular have ready-made integrations.[^3] This page covers a custom setup.

## 1. Create an event-based conversion

In Amplify's **Conversions** tab, create a conversion of the type **Event-Based Conversion**. Set its name, window and value, and save. Ignore the code Amplify shows.[^1]

Do not use underscores in the name, because Amplify does not support them. It reads an underscore or `%20` in an incoming name as a space, so `Account_Created` from your server matches a conversion called `Account Created`, not `AccountCreated`.[^2] Names are case-sensitive.[^1]

## 2. Pass the click ID to your landing page

In the campaign's settings, add this to the **Track** box:[^1]

```text
OutbrainClickId={{ob_click_id}}
```

Leave `{{ob_click_id}}` exactly as written. You can rename the left side.[^3]

## 3. Store it

Save the value with the visitor's session, lead or order. The conversion may come days later, from a system that never saw the URL.

## 4. Send the postback

Make a GET request:[^1]

```text
https://tr.outbrain.com/unifiedPixel?ob_click_id=CLICK_ID&name=Lead%20Generation&orderValue=49.90&currency=USD&orderId=ORDER-12345
```

| Parameter | Required | Notes |
|---|---|---|
| `ob_click_id` | Yes | The stored click ID |
| `name` | Yes | The conversion's name in Amplify, with `%20` for each space[^2] |
| `orderValue` | No | Use a dot for decimals, not a comma[^5] |
| `currency` | No | One of [[fact:outbrain#currencies]] |
| `orderId` | No | Your order ID |
| `timestamp` | No | For example `2026-12-16 14:30:00`, URL-encoded |

The format is Outbrain's. We have not sent one.

## Limits

- Only conversions that came from Outbrain count.[^1] A sale without a stored click ID has nothing to match.
- Outbrain does not troubleshoot these setups or look into differences in the numbers.[^1] Log every postback and its response.
- For apps, Outbrain advises separate campaigns for Android and iOS.[^3]

## Import a file instead

If you cannot send requests, email a CSV file to `service-account-offline-conversions@teads.com` with your marketer ID as the subject. Each row needs the click ID, the conversion name and the time. Take the column names from the template in Outbrain's article and do not change them.[^4] Here the click ID is the full `dicbo` value from [the landing URL](doc:outbrain/reference/click-id-and-cookies).

Send it daily. Data shows up within one to two hours, but only conversions within 72 hours of the click help automatic bidding. You can run imports alongside the pixel or postbacks, and Outbrain says it removes the duplicates.[^4]

Outbrain's article on Adobe Analytics gives a different address, `offline_conversions@outbrain.com`.[^6] Ask support which one to use if an import from Adobe does not show up.
