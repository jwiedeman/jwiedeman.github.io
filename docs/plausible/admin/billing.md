---
title: Billing, invoices and cancellation
summary: Plausible bills through Paddle, by card, PayPal, Apple Pay or Google Pay. Invoices, the payment method, plan changes and cancellation are all in the account menu under Settings → Subscription.
status: proven
checked: 2026-12-30
sources:
  - url: https://plausible.io/procurement
    quotes:
      - "Subscriptions are sold through Paddle, our authorized reseller and merchant of record."
      - "Subscriptions are paid by card, PayPal, Apple Pay or Google Pay at checkout and renew automatically."
      - "Larger annual plans can also be paid by invoice and bank transfer."
      - "you can add a reseller or procurement partner to your team with the Billing role"
  - url: https://plausible.io/docs/trial-to-paid
    quotes:
      - "In the top right, next to X trial days left, click Choose a plan."
      - "Nothing is reset when you upgrade."
  - url: https://plausible.io/docs/download-invoices
    quotes:
      - "Under Team in the settings menu, go to the Subscription section. The Invoices tile lists the paid invoices of your current subscription, newest first."
      - "Open any invoice from Paddle and click Add address & VAT Number."
      - "Open any invoice and click Edit business address to update your address."
      - "contact us with your current Paddle email and the new address you'd like invoices sent to"
      - "the invoices from your earlier subscription aren't listed"
      - "To save a PDF copy, use your browser's Print command and select Save as PDF as the destination."
  - url: https://plausible.io/docs/billing
    quotes:
      - "Under Current plan, click Billing details."
      - "the difference is usually the VAT that Paddle adds based on your billing details"
      - "Once Paddle accepts a valid VAT number, no VAT is charged on future payments."
      - "UK businesses are the exception: Paddle still charges UK VAT, which you can reclaim on your VAT return."
      - "Paddle does not allow editing the VAT number on an existing subscription."
      - "Paddle does not allow changing the country on an existing subscription due to tax regulations."
      - "a day or two before your next renewal, then subscribe again right away from the same Plausible account"
      - "Paddle retries it 3, 5 and 7 days after the first failure."
      - "You keep full access to your stats in the meantime."
      - "If all the retries fail, your subscription is paused and your dashboards are locked until you update your payment details."
      - "the most likely cause is a missing 3DS (3D Secure) authorization"
      - "Paddle does not support prepaid cards for recurring subscriptions."
      - "make sure a valid card is linked to your PayPal account"
      - "This credit is applied automatically to future payments until it's used up."
  - url: https://plausible.io/docs/change-plan
    quotes:
      - "go to the Subscription section and click the Change plan button"
      - "a pro-rated amount reflecting what you've already paid and the time remaining on your current cycle"
      - "You can't choose a plan that includes less than your account uses."
      - "The plan stays unavailable while both of them went over its pageview limit, with some leeway above it."
      - "we look at your last two complete billing cycles"
  - url: https://plausible.io/docs/cancel-subscription
    quotes:
      - "go to the Subscription section and click Cancel plan"
      - "Your stats keep being counted and you have full access to your dashboard."
      - "Your dashboard is locked. You can still log in and access your account, team and site settings, but you cannot view your stats."
      - "You can export your collected data at any time from the site settings of any locked site."
      - "One month after locking, Plausible stops collecting data."
      - "we may delete your sites and stats. We'll email you before that happens"
      - "If you resubscribe before your data is deleted, your historical stats will still be there."
  - url: https://plausible.io/terms
    quotes:
      - "Fees paid hereunder are non-refundable."
      - "An email to cancel your account is not considered cancellation."
order: 6
---

Plausible subscriptions are sold through Paddle, its reseller, so Paddle takes the payment and issues the invoice. You can pay by card, PayPal, Apple Pay or Google Pay, and the subscription renews by itself. Larger yearly plans can be paid by invoice and bank transfer.[^1] For what each plan costs, see [Plans and pricing](doc:plausible/admin/plans).

## Buy a subscription

From a trial, click **Choose a plan** next to the days left, at the top right. Your sites and stats carry over.[^2] If your company can only buy through a reseller, invite the reseller to your team with the [Billing role](doc:plausible/admin/roles). It can then pay while you keep control.[^1]

## Find an invoice or change billing details

Open the account menu at the top right, then the settings, and go to **Subscription** under **Team**.[^3]

| You want to | Do this |
|---|---|
| Get an invoice | Pick it in the **Invoices** tile, then print it to PDF. Invoices from an earlier subscription are not listed; look for Paddle's emails[^3] |
| Change the card | Under **Current plan**, click **Billing details**[^4] |
| Add a VAT number or company address | Open an invoice and click **Add address & VAT Number**[^3] |
| Change the street address | Open an invoice and click **Edit business address**[^3] |
| Change the VAT number or the country | Cancel a day or two before renewal, then subscribe again from the same account. Neither can be edited[^4] |
| Send invoices to another address | Ask Plausible support. Paddle keeps its own email address for you, separate from your login[^3] |

If a renewal costs more than the plan's price, the difference is usually VAT. A valid VAT number removes it from future payments, except for UK businesses, which pay it and reclaim it.[^4]

## A payment fails

You keep access while Paddle retries a failed renewal 3, 5 and 7 days later. If every retry fails, the subscription is paused and the dashboards lock until you update the payment details.[^4]

If the very first payment is declined though the card details are right, the likely cause is a bank approval (3D Secure) that was not completed in time. Prepaid cards do not work, and a PayPal account needs a card linked to it.[^4]

## Change plan

Click **Change plan** in the same section. Upgrades are charged for the time left in the billing cycle.[^5] A downgrade leaves a credit that pays for later renewals.[^4] You cannot pick a plan with fewer sites or team members than you use, or a tier that both of your last two complete billing cycles went well over.[^5]

## Cancel

Click **Cancel plan** in the same section.[^6] An email to Plausible does not count as cancelling, and the terms call fees non-refundable.[^7]

| When[^6] | What happens |
|---|---|
| Until the paid period ends | Everything works as before |
| After it ends | The dashboards lock. You can still log in, reach the settings and export your stats |
| One month after the lock | Collection stops |
| Any time after the paid period, with an email first | Sites and stats may be deleted |

If you subscribe again before the deletion, the old stats are still there.[^6] If you are leaving for good, [export them](doc:plausible/admin/data-retention#export-before-you-leave), then take the snippet off your site.
