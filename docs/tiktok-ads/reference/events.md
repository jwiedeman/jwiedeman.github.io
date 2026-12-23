---
title: Standard events
summary: Every standard web event TikTok lists, the objective each supports, the old names that were renamed or are being retired, and the rules for custom events.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.tiktok.com/help/article/standard-events-parameters
    quotes:
      - 'Below are the predefined standard events that TikTok currently supports:'
      - '''AddPaymentInfo'' Sales'
      - '''AddToWishlist'' Sales, Lead'
      - '''ApplicationApproval'' Lead'
      - '''CompleteRegistration'' Lead'
      - '''Contact'' Lead'
      - '''CustomizeProduct'' Lead'
      - '''Download'' Sales'
      - '''FindLocation'' Lead'
      - '''InitiateCheckout'' Sales'
      - '''Purchase'' Sales'
      - '''Schedule'' Lead'
      - '''Search'' Sales, Lead'
      - '''StartTrial'' Lead'
      - '''SubmitApplication'' Lead'
      - '''SubmitForm'' Lead'
      - '''Subscribe'' Sales, Lead'
      - 'content_type, quantity, description, content_ids, currency, value ''AddToCart'' Sales'
      - 'content_type, quantity, description, content_ids, currency, value ''ViewContent'' Sales, Lead'
      - 'content_ids, currency, value ''StartTrial'''
  - url: https://www.rudderstack.com/docs/destinations/streaming-destinations/tiktok-ads/cloud-mode/
    quotes:
      - 'Renamed by TikTok. TikTok still accepts it and converts it to Purchase.'
      - 'Renamed by TikTok. TikTok still accepts it and converts it to Lead.'
      - 'Deprecated. TikTok will retire it in 2027.'
      - 'TikTok does not carry historical data for a legacy event over to its replacement event.'
  - url: https://ads.tiktok.com/help/article/custom-events
    quotes:
      - 'Custom event name should not exceed 50 characters.'
      - 'Only alphabetic letters, Arabic numerals, underscores, and dashes are accepted.'
      - 'Custom event name must start with an alphabetic letter and cannot end with a space.'
      - 'Reserved Events are specific event names that TikTok automatically maps to an existing Standard Event.'
      - 'they are not applicable for campaign optimization'
order: 1
---

Write the names exactly as shown. The objectives are the ones TikTok lists for web campaigns.[^1]

| Event | When | Objectives |
|---|---|---|
| `AddPaymentInfo` | Payment details added at checkout | Sales |
| `AddToCart` | Item added to the cart | Sales |
| `AddToWishlist` | Item added to a wishlist | Sales, Lead |
| `ApplicationApproval` | You approved an application, such as a loan or a job | Lead |
| `CompleteRegistration` | Account sign-up | Lead |
| `Contact` | Visitor contacted you | Lead |
| `CustomizeProduct` | Visitor customized a product | Lead |
| `Download` | Visitor downloaded something | Sales |
| `FindLocation` | Visitor looked for a location | Lead |
| `InitiateCheckout` | Checkout started | Sales |
| `Lead`, listed as `SubmitForm` | Form submitted | Lead |
| `Purchase` | Purchase made | Sales |
| `Schedule` | Appointment booked | Lead |
| `Search` | Site search | Sales, Lead |
| `StartTrial` | Free trial started | Lead |
| `SubmitApplication` | Application submitted | Lead |
| `Subscribe` | Subscription, free or paid | Sales, Lead |
| `ViewContent` | An important page or product viewed | Sales, Lead |

TikTok's list still shows the old name `SubmitForm`, although the event was renamed `Lead`. Both work.

## Recommended parameters

`AddToCart`, `Purchase` and `ViewContent` should carry `content_type`, `quantity`, `description`, `content_ids`, `currency` and `value`. `StartTrial` should carry `content_ids`, `currency` and `value`. `Search` should carry `search_string`.[^1] How to send them is on [track events](doc:tiktok-ads/setup/track-events).

## Renamed and retired names

This follows RudderStack's documentation of TikTok's change.[^2]

| Old name | Status | Use instead |
|---|---|---|
| `CompletePayment` | Renamed. Still accepted and turned into `Purchase` | `Purchase` |
| `SubmitForm` | Renamed. Still accepted and turned into `Lead` | `Lead` |
| `ClickButton` | Deprecated. To be retired in 2027 | `Lead`, `Purchase` or `ViewContent` |
| `PlaceAnOrder` | Deprecated. To be retired in 2027 | `Lead`, `Purchase` or `ViewContent` |

Working code that sends a renamed event can stay. Code that sends `ClickButton` or `PlaceAnOrder` needs a new event before 2027. Start sending the replacement early and run both for a while, because TikTok does not carry the old event's history over to the new one.[^2]

## Custom events

A custom name can have up to 50 characters: letters, digits, underscores and dashes, starting with a letter. Avoid TikTok's reserved names, which it turns into a standard event automatically, so your own name never appears in reports.[^3]

Custom events show up in reports and can build audiences. Campaigns cannot optimize for them,[^3] so send a standard event for anything you want ads to aim at.
