---
title: Common problems
summary: Outbrain pixel, conversion and billing faults by symptom, with cause and fix, including Pixel Tracker errors, zero EU conversions, conversions stuck on Pending and missing postbacks.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.outbrain.com/help/advertisers/troubleshoot-pixel-installation/
    quotes:
      - "This error means that a pixel does not exist on the page."
      - "Check your source code to make sure you have removed any duplications of the same pixel."
      - "If you alter the code to recognize a different command, the \"Command Not Recognized\" error will appear."
      - "This error will appear if you did not assign a currency to your order value."
      - "Currency Not Recognized"
      - "search for \"tr.outbrain\""
  - url: https://www.outbrain.com/help/advertisers/onboarding-an-iab-compliant-cmp-for-advertisers/
    quotes:
      - "the Outbrain pixel will not collect conversion data or set cookies on devices of users who have denied or not explicitly provided consent"
      - "Outbrain must receive consent for all eleven data collection purposes"
      - "the Outbrain pixel does not currently fire during the checkout flow on Shopify websites"
  - url: https://www.outbrain.com/help/advertisers/create-conversions-using-the-outbrain-pixel/
    quotes:
      - "make sure the name of the conversion precisely matches"
      - "It is recommended to not include https or HTTP"
      - "the conversion status will change to \"Pending\" until a conversion matching the new name/URL is triggered"
      - "the dynamic value will be the one that will be reported"
      - "Testing the pixel will not register a conversion in the dashboard."
  - url: https://www.outbrain.com/help/advertisers/outbrain-pixel-gtm/
    quotes:
      - "Creating and implementing Event-based conversions will require setting up a corresponding tag and trigger"
  - url: https://www.outbrain.com/help/advertisers/dynamic-values/
    quotes:
      - "always need to send the actual value as eg. '4.99' and not '4,99'"
  - url: https://www.outbrain.com/help/advertisers/server2server-integrations/
    quotes:
      - "Make sure to leave the key \"ob_click_id\" and \"name\" as is"
      - "The request for the pixel should be a GET request."
      - "Event names are case-sensitive."
  - url: https://www.outbrain.com/help/advertisers/what-are-outbrains-best-practices-for-naming-conversion-events/
    quotes:
      - "you cannot name the event AccountCreated within the Amplify dashboard"
  - url: https://www.outbrain.com/help/advertisers/offline-conversions/
    quotes:
      - "Subject of the email should be your Amplify Marketer ID"
      - "make sure to add a 0 in front of the time value (e.g. 09:00, as opposed to 9:00)"
      - "needs to appear as a full value in your report"
  - url: https://www.outbrain.com/help/advertisers/common-finance-errors/
    quotes:
      - "Hover over the Finance Error message under the Delivery column on your dashboard to see the disable reason."
      - "The credit card on file is expired."
      - "There is a problem with the credit card on file."
      - "The tax registration number provided isn't valid."
  - url: https://www.outbrain.com/help/advertisers/pricing-billing-model/
    quotes:
      - "you may be charged up to 20% more than your budget"
---

## Pixel Tracker errors

Outbrain's Pixel Tracker browser extension shows these messages:[^1]

| Message | Cause | Fix |
|---|---|---|
| Pixel Not Found | No pixel on the page | [Install it](doc:outbrain/setup/install) in the shared head |
| Multiple Pixels Found | The same pixel twice, for example a plugin and a tag manager | Remove one |
| Command Not Recognized | The first argument of `obApi` is not `'track'` | Put it back |
| Order Value Without a Currency | `orderValue` sent alone | Add `currency` |
| Currency Not Recognized | The code is not on Outbrain's list | Use one of the [supported codes](doc:outbrain/setup/track-events#send-an-event) |

## No conversions from the EU or UK

The pixel found no consent signal it supports, or the visitor did not agree to all eleven purposes.[^2] Your banner may work for every other tag and still fail here, for example because Outbrain (vendor 164) is missing from its vendor list. See [consent](doc:outbrain/setup/consent).

## Pixel is active but a conversion stays on Pending

- The name in Amplify and the name in the code differ.[^3]
- The URL setting includes `https://`, or text that the page's address does not contain.[^3]
- Someone edited the URL or name. That puts the status back to Pending until the new version fires.[^3]
- Amplify installed the pixel in Google Tag Manager for you. That covers URL-based conversions, so an event-based one still needs its own tag and trigger.[^4]

## The test worked but the dashboard shows nothing

Tests never appear as conversions. Only someone who arrived from an Outbrain ad and then converted is counted.[^3]

## Shopify shows no purchases

Outbrain's consent article says the pixel does not fire in Shopify's checkout.[^2] Use the [Shopify app](doc:outbrain/setup/install#shopify) instead of code in the theme.

## Wrong order values

A comma as the decimal sign (`4,99`) is the wrong format.[^5] If the report ignores the fixed value you typed into Amplify, the page is sending its own, which wins.[^3]

## Postbacks or imports missing

- The keys must be exactly `ob_click_id` and `name`, sent as a GET request, and the name's capitals must match.[^6]
- An underscore in an incoming name is read as a space. `Account_Created` does not match a conversion called `AccountCreated`.[^7]
- A redirect removed the click ID before your server stored it.
- In an imported file, the full `dicbo` value is needed, hours need two digits (`09:00`), and the email's subject must be your marketer ID.[^8]

## Account disabled or spend above budget

Hover over **Finance Error** in the **Delivery** column to see why an account was disabled.[^9] Common causes are an expired or failing card and an invalid tax number. Spend up to 20% over a budget is normal and is charged.[^10] [Pricing and billing](doc:outbrain/admin/plans) covers both.
