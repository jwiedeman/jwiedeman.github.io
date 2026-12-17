---
title: Track conversions
summary: Create a conversion action, send it with a value and transaction ID, choose how it is counted, and decide whether it is primary and used for bidding.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/12216424
  - https://support.google.com/google-ads/answer/7548399
  - https://support.google.com/google-ads/answer/6386790
  - https://support.google.com/google-ads/answer/3438531
  - https://support.google.com/google-ads/answer/10995103
  - https://support.google.com/google-ads/answer/3123169
order: 2
---

A **conversion action** is one thing you count, such as a purchase or a lead form. Each has a conversion ID (the number in your `AW-` tag) and a **label**. The [base tag](doc:google-ads/setup/install) must already be on every page.

## Create one

1. Go to [[fact:google-ads#conversions_path]].
2. Under **Conversions on a website**, enter your domain and click **Scan**.
3. Pick a [category](doc:google-ads/reference/events), then accept Google's suggestions or click **+ Create conversion**.
4. Choose the data source: the **Google tag**, or **Google Analytics events** if GA4 is linked and already records the action as a key event.
5. Choose how it fires:
   - **Automatically without code**: a page URL that exact-matches, contains or starts with a value. Good for a thank-you page.
   - **Manually using code**: needed for button clicks, order values and transaction IDs.
   - **Set up in Google Tag Manager**: adds the tags to a container workspace for you. Not available for codeless actions.
6. Review the settings below and save.

Importing GA4 key events is simpler if GA4 is already right, but the conversion then inherits GA4's own counting and attribution choices. Do not track the same purchase both ways as primary actions.

## Send it with code

On the confirmation page, after the base tag:

```html
<script>
  gtag('event', 'conversion', {
    send_to: 'AW-XXXXXXXXX/AbCdEfGhIjK',
    value: 49.90,
    currency: 'USD',
    transaction_id: 'ORDER-10023'
  });
</script>
```

This is Google's documented pattern with placeholder values; we have not run it against a live account. Fill `value`, `currency` and `transaction_id` from your order data, never with fixed values. In Tag Manager, use a Google Ads Conversion Tracking tag with the same three fields read from the [data layer](doc:google-tag-manager/setup/data-layer).

The snippet includes `transaction_id` by default only when the action was created with the Purchase category. Add it yourself for anything else you can number.

## Settings that matter

| Setting | Choices | Advice |
|---|---|---|
| Value | Same for every conversion, a different value each time, or none | Send the real order value for sales. Give leads a rough value if you want value-based bidding |
| Count | **Every** or **One** per click | Every for sales, One for leads. Every is the default for website actions |
| Click-through window | 1 day to 30, 60 or 90 days. Default [[fact:google-ads#click_window_default]] | Match your sales cycle. Google suggests at least 7 days |
| View-through window | 1 to 30 days. Default [[fact:google-ads#view_window_default]] | Leave short |
| Engaged-view window | 1 to 30 days. Default [[fact:google-ads#engaged_view_window_default]] | Applies to video |
| Attribution | Data-driven or last click | See [attribution](doc:google-ads/use/attribution) |
| Enhanced conversions | On or off for the account | See [enhanced conversions](doc:google-ads/setup/enhanced-conversions) |

None of these is applied backward. A change counts from the moment you save.

## Stop duplicate conversions

Duplicates make bidding think a campaign works better than it does. Three defenses, each for a different cause:

1. **A transaction ID** stops one order counting twice when someone reloads the thank-you page. Google keeps the first conversion with a given ID for that action and rejects later ones. IDs can be up to [[fact:google-ads#transaction_id_length]] of letters, numbers, dashes and spaces, must be unique per order, and must not contain personal data. A fixed ID shared by every order makes Google throw away almost all of them.
2. **Count: One** stops one click producing several leads when a person submits a form twice.
3. **One primary action per real event.** If both a Google tag action and an imported GA4 key event record the same purchase, make one of them secondary.

A transaction ID does not dedupe view-through conversions. For conversions you also [import from a server](doc:google-ads/setup/server-side), send the exact same ID; a prefix, suffix or space difference stops deduplication.

## Primary or secondary

Only **primary** actions in a goal that the campaign uses count in the **Conversions** column and drive bidding. **Secondary** actions are recorded under **All conversions** only. Use secondary for things you want to watch, such as add-to-cart, and keep primary for what you actually want to pay for.

Goals set as account defaults apply to every new campaign. A campaign can instead use its own goals, but only one custom goal.

## Track a click instead of a page

For a button or outbound link, fire the same event on click rather than on page load. In Tag Manager, use a click trigger on the Conversion Tracking tag. With code, call the snippet in your click handler. If the click opens a new page at once, the request can be lost as the page unloads, so test it.
