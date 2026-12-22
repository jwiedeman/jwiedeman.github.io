---
title: Track events and goals
summary: Send custom events with a CSS class or plausible('Name'), then add a goal with the same name in site settings or nothing shows; pageview goals need no code, and props, revenue and funnels need the Business plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/docs/custom-event-goals
    quotes:
      - "You must also create a matching goal in your site settings under Goals."
      - "Goals count every matching event in the selected date range, including events your site sent before you created the goal."
      - "Click Add [number] events to add all of them as goals in one go"
      - "Plausible will still be able to track clicks on the child element if its parent has the necessary classes"
      - "To represent a space in an event name, use a + sign."
      - "Use a double dash instead of the equals sign: plausible-event-name--Signup. Plausible treats -- and = identically."
      - "a function that is called for every event after it's logged, ignored or errored"
      - "This will exclude the event from bounce rate calculations."
      - "character for character including capitalisation"
      - "then these count towards your billable monthly pageviews"
  - url: https://plausible.io/docs/pageview-goals
    quotes:
      - "you don’t need to change your website’s code to measure pageview goals"
      - "An asterisk stands for any part of the path, slashes included"
  - url: https://plausible.io/docs/goal-conversions
    quotes:
      - "A goal doesn't store data of its own."
      - "Test with a temporary event name."
  - url: https://plausible.io/docs/subscription-plans
    quotes:
      - "Adding a pageview goal does not count towards your usage."
  - url: https://plausible.io/docs/custom-props/introduction
    quotes:
      - "Custom properties is a Business plan feature."
      - "you must ensure that no personally identifiable information (PII) is sent to Plausible"
      - "Specific custom property values can't be deleted on their own once they've been recorded."
  - url: https://plausible.io/docs/custom-props/for-custom-events
    quotes:
      - "add properties using the format plausible-event-<property>=<value> on the same element"
      - "attach up to three property constraints to that goal definition"
  - url: https://plausible.io/docs/ecommerce-revenue-tracking
    quotes:
      - "Revenue tracking is a Business plan feature."
      - "switch on Enable revenue tracking and set the base currency of your choice"
      - "Note that the currency for a specific event cannot be changed later."
      - "we'll convert it to your goal's base currency"
      - "Plausible expects the amount in the main currency unit (49.00, not 4900) and an uppercase ISO 4217 currency code"
      - "An invalid currency code doesn't cause an error: the event is recorded but the revenue is dropped."
      - "Refunds and chargebacks happen days or weeks later"
      - "Every time the purchase event fires again, it adds another conversion and more revenue."
      - "Don't send email addresses, customer IDs or order IDs."
      - "Subscription renewals and later upgrades happen in your billing system, not on your site"
      - "Expect Plausible revenue to be lower than the revenue in Stripe, Paddle or your accounting tool."
      - "Payment provider webhooks can't be linked to the visit that led to the payment."
  - url: https://plausible.io/docs/scroll-depth
    quotes:
      - "Scroll depth tracking is built into Plausible Analytics by default"
      - "Set the scroll depth percentage threshold (from 1% to 100%)"
  - url: https://plausible.io/docs/funnel-analysis
    quotes:
      - "Funnel analysis is a Business plan feature."
      - "You need 2 to 8 steps."
      - "visitors need to complete the steps within 24 hours of the first step and on the same day"
      - "Flexible funnel: Visitors must complete the first step and then the last step"
      - "Strict funnel: Every step must happen in exact consecutive order with no other actions in between."
      - "Sequential funnel (default): Visitors must complete all the steps in order, but they can visit other pages"
order: 2
---

Plausible has two kinds of goal. A **pageview goal** counts visits to a page or pattern of pages and needs no code.[^2] A **custom event goal** counts an event your site sends. Until you create the goal in **Site settings → Goals → Add goal**, the event is received but nothing appears.[^1]

You lose nothing by adding the goal late: it also counts matching events sent before it existed, and the **Add goal** screen offers to add the ones it has already seen.[^1] The other side of that is that test events count too. Test under a temporary name such as `Signup test`, then switch the code to the real one.[^3]

## Pageview goals

Choose **Pageview** and enter a path such as `/thank-you`, or a pattern such as `/checkout/*/done`. The asterisk matches across slashes.[^2] Pageview goals do not add to your bill.[^4]

## Custom events without code

Add a class to the element: `plausible-event-name=Signup`. Use `+` for spaces (`Newsletter+Signup` shows as "Newsletter Signup"). A class on a wrapper element also counts clicks inside it.[^1]

```html
<button class="btn plausible-event-name=Signup">Sign up</button>
```

Webflow and some other builders turn `=` into `-` in class names. Write a double dash instead, `plausible-event-name--Signup`, which Plausible reads the same way.[^1]

## Custom events from JavaScript

```js
plausible('Signup')
plausible('Download', { props: { format: 'pdf' } })
plausible('Video play', { interactive: false })
```

The options object accepts `props`, `revenue`, `callback` (called after the event is sent, ignored or failed) and `interactive`. With `interactive: false` the event is recorded but left out of bounce rate.[^1] Use it for anything that fires without the visitor choosing to act, or your bounce rate drops for no reason.

The goal's name must match the event's exactly, capitals included. Custom events are billed like page views.[^1]

## Custom properties

Properties are key and value pairs attached to an event or page view, used to filter and break down the dashboard. They need the Business plan.[^5] In a class, write `plausible-event-plan=pro`;[^6] in JavaScript:

```js
plausible('Signup', { props: { plan: 'Pro', source: 'pricing-page' } })
```

A goal can require up to three property values, which turns "Purchase" into "Purchase, yearly plan".[^6] Sizes and types are on [limits](doc:plausible/reference/limits#limits-on-what-you-send). Personal data is not allowed, and a value cannot be deleted once recorded.[^5]

## Revenue

On the Business plan, switch on **Enable revenue tracking** when you add the goal and pick its currency. You cannot change that currency later.[^7] Then send an amount with the event, in this form:[^7]

```js
plausible('Purchase', { revenue: { currency: 'USD', amount: 49.90 } })
```

- **Units.** Send the main unit and an uppercase code: `49.90`, not `4990`, and `EUR`, not `eur`. Stripe gives you the wrong form of both. A bad code does not cause an error; the revenue is just missing.[^7]
- **Currency.** Send the currency the buyer paid in, and Plausible converts it to the goal's.[^7]
- **Duplicates.** Each reload of the thank-you page adds another sale. Plausible has no order ID to catch it and asks you not to send one,[^7] so fire the event once per order in your own code.
- **What will be missing.** Renewals, refunds and later upgrades happen outside a visit. Expect less than your payment provider reports.[^7]

Send the event from the visitor's browser, or from your server [while it handles their request](doc:plausible/setup/server-side#when-a-server-event-joins-a-visit). A payment webhook cannot be linked to the visit.[^7]

## Scroll depth

Scroll depth is measured on every page without setup, and you can make any percentage from 1 to 100 a goal.[^8] The automatic click, download and form events are listed under [events](doc:plausible/reference/limits#events-the-script-sends-itself).

## Funnels

Funnels (Business plan) chain two to eight steps, each a page or an event. They come in three types: sequential (the default, with other activity allowed between steps), flexible (only the first and last step required) and strict (nothing in between).[^9]

All steps must happen within 24 hours and on the same day, because the visitor is somebody new tomorrow.[^9] A funnel for anything people sleep on, such as a trial or an expensive purchase, will show a drop-off that is not real.
