---
title: Track conversions
summary: Create a conversion action, send it with a value and transaction ID, choose how it is counted, and decide whether it is primary and used for bidding.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/12216424
    quotes:
      - "Select + Create conversion action."
      - "Select Edit data sources for \"Conversions on a website\"."
      - "Select the event type to define your trigger. For example, landing on a page or form submission."
      - "Repeat steps 2 through 8 of this section for each different value (value transaction ID, and currency)"
      - "Enter your website domain you want to measure conversions on. Select Scan to find the best way to connect."
      - "you can select Accept suggestions to create a new conversion action"
      - "select + Create conversion and choose your data source: the Google tag or your Google Analytics events"
      - "URL is: Enter the exact page load URL."
      - "URL contains: Enter a partial match"
      - "URL starts with: Enter a prefix"
      - "you don't need to collect transaction specific values like transaction IDs"
      - "Required for tracking button clicks, dynamic values, like variable purchase amounts, or transaction IDs."
      - "Select the Set up in Google Tag Manager button."
      - "Codeless conversion actions do not support the Google Tag Manager integration button."
      - "Only events marked as key events in Google Analytics are eligible for import."
      - "it can take 24 to 48 hours for the system to propagate before the import options appear in Google Ads"
  - url: https://support.google.com/google-ads/answer/7548399
    quotes:
      - "the event snippet should be installed on the conversion page itself. It can be placed anywhere in the code, after the Google tag snippet."
      - "gtag('event', 'conversion', { 'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL', 'value': 0.0, 'currency': 'USD'"
  - url: https://support.google.com/google-ads/answer/6386790
    quotes:
      - "If there are 2 conversions for the same conversion action with the same transaction ID, Google Ads will know the second conversion is a duplicate."
      - "with a character limit of 64 characters"
      - "The transaction IDs must not include any information that could be used to identify individual customers."
      - "will lead to significant undercounting of conversions, as Google Ads may only process the first instance of a given Transaction ID"
      - "Google Ads may skip the deduplication process if it finds the same transaction ID used by multiple customers"
      - "Adding a transaction ID to your snippet will not resolve duplicate view-through conversions."
      - "Discrepancies such as different prefixes, suffixes, or extra spaces, will prevent Google Ads from deduplicating events"
      - "You should treat this hit as if the transaction ID is completely blank"
      - "Transaction IDs won't be reported in Google Ads."
      - "find the Transaction ID field"
      - "Look for the transaction ID parameter, which is typically oid."
  - url: https://support.google.com/google-ads/answer/3438531
    quotes:
      - "With this setting, Google Ads counts only one conversion per ad click."
      - "Every conversion is the default for website, in-app actions, Analytics transactions"
      - "the changes will only apply to future conversions for a particular conversion action"
      - "When attribution is set to “Paid and organic channels”, count setting must be managed in Google Analytics."
      - "every sale likely adds value for your business"
  - url: https://support.google.com/google-ads/answer/10995103
    quotes:
      - "The action is excluded from the “Conversions” column used for bidding optimization but is tracked and reported in the “All conversions” column"
      - "If you include a secondary conversion action in a custom goal, it will be used for bidding when you set the custom goal in campaign settings."
      - "The conversion action must be set as Primary. The campaign must use the goal that contains the conversion action for bidding."
      - "When you create a new campaign, all account-default goals in your account are selected for optimization by default."
      - "You're only able to bid toward one custom goal per campaign"
  - url: https://support.google.com/google-ads/answer/3123169
    quotes:
      - "You can set it anywhere from 1 to 30, 60, or 90 days for Search and Display campaigns depending on the conversion source."
      - "windows of at least 7 days are recommended"
      - "If you don't customize the click-through conversion window when you create a new conversion, the default window is 30 days."
      - "This lets you choose how long to track conversions after a video engagement."
      - "the default window is 3 days"
      - "If you don't customize the view-through conversion window when you create a new conversion, the default window is 1 day."
      - "You can add a custom number of days or set it anywhere from 1 to 30 days."
      - "any changes apply to all conversions going forward"
  - url: https://support.google.com/google-ads/answer/6270625
    quotes:
      - "You have to enter a value for your conversion actions to make this metric useful."
      - "If values are missing or defaulting to $1.00, make sure \"Use different values for each conversion\" is selected in settings."
  - url: https://developers.google.com/tag-platform/gtagjs/reference/parameters
    quotes:
      - "JavaScript callback function called when processing of an event command has completed."
  - url: https://support.google.com/google-ads/answer/13258081
    quotes:
      - "Conversions measured by importing Google Analytics goals aren't supported for enhanced conversions."
order: 2
---

A **conversion action** is one thing you count, such as a purchase or a lead form. Code addresses it by the account's conversion ID and the action's own **label**.[^2] The [base tag](doc:google-ads/setup/install) must already be on every page.

## Create one

1. Go to [[fact:google-ads#conversions_path]].
2. Next to **Conversions on a website**, click **Edit data sources**, enter your domain, click **Scan**, then **Done**.
3. Pick a [category](doc:google-ads/reference/events), then click **Accept suggestions** or **+ Create conversion**.
4. Choose the data source: the **Google tag**, or **Google Analytics events** if GA4 already records the action as a key event.
5. For the Google tag, choose how it fires:
   - **Automatically without code**: a page load or form submission on an address that equals, contains or starts with a value. Google recommends it only where you need no transaction ID, though the same page describes reading value, ID and currency off the page with CSS selectors.
   - **Manually using code**: needed for button clicks, order values and transaction IDs. For these actions, the **Set up in Google Tag Manager** button can add the tags to a container workspace for you.
6. Open **Conversion settings**, review them against the table below, and save.[^1]

Importing from GA4 is less work if GA4 is already right. A newly linked property or key event can take 24 to 48 hours to appear.[^1] The price is less control: imported conversions cannot use [enhanced conversions](doc:google-ads/setup/enhanced-conversions),[^9] and with "paid and organic channels" attribution the count setting is managed in Google Analytics.[^4] Do not track the same purchase both ways as primary actions.

## Send it with code

On the confirmation page, after the base tag:[^2]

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

## Settings that matter

| Setting | Choices | Advice |
|---|---|---|
| Value | Same for every conversion, or different each time | Choose **Use different values for each conversion** for sales. With the wrong choice, values go missing or show as $1.00[^7] |
| Count | **Every** or **One** per ad click. Every is the default for website actions[^4] | Every for sales, One for leads |
| Click-through window | 1 day to 30, 60 or 90 days, depending on the source. Default [[fact:google-ads#click_window_default]][^6] | Match your sales cycle. Google recommends at least 7 days[^6] |
| Engaged-view window, after watching a video ad | 1 to 30 days. Default [[fact:google-ads#engaged_view_window_default]][^6] | Leave it unless you run video |
| View-through window, after only seeing an ad | 1 to 30 days. Default [[fact:google-ads#view_window_default]][^6] | Leave it short |
| Attribution | Data-driven or last click | See [attribution](doc:google-ads/use/attribution) |

Changes to the count and the windows apply only to conversions from then on.[^4][^6]

### One click, two orders and a reload

Suppose one ad click leads to orders A and B within the conversion window. The shopper reloads the confirmation page for B. All three events go to the same website purchase action with transaction IDs `A`, `B` and `B`.[^3][^4]

| Setting | Count | Explanation |
|---|---:|---|
| Every | 2 | Both orders qualify. The second copy of B repeats a transaction ID. |
| One | 1 | Only one conversion counts for that action after the click, even though A and B are different orders. |

Use IDs to handle repeats of the same order. Choosing **One** to fix a reload also hides legitimate repeat purchases. For leads, decide whether two valid inquiries after one click should count separately. The [GA4 once-per-session option](doc:google-analytics/setup/key-events#does-one-lead-count-twice) uses a different boundary.

## Stop duplicate conversions

Duplicates make bidding think a campaign works better than it does. Three defenses, each for a different cause:

1. **A transaction ID** stops one order counting twice when someone reloads the thank-you page. Google rejects a second conversion with the same ID for the same action. IDs can be up to [[fact:google-ads#transaction_id_length]] and must not contain anything that identifies a customer.[^3]
2. **Count: One** stops one click producing several leads when a person submits a form twice.[^4]
3. **One primary action per real event.** If a Google tag action and an imported GA4 key event record the same purchase, make one of them secondary, and keep that one out of [custom goals](#primary-or-secondary), where it would be bid on again.[^5]

The ID must be different for every order. If all orders share one, such as a template variable that was never filled in, Google may count only the first, or may give up on removing duplicates altogether.[^3]

Google Ads never shows transaction IDs in its reports, so check them in the browser. In the **Network** tab, open the request to `googleadservices.com/pagead/conversion` and look for `oid`. A value starting with `GG_` was made up by Google and means your page sent none.[^3]

A transaction ID does not remove duplicate view-through conversions. For conversions you also [send from a server](doc:google-ads/setup/server-side), use exactly the same ID; a different prefix, suffix or space stops the match.[^3]

## Primary or secondary

An action drives bidding, and counts in the **Conversions** column, only if it is **primary** and its goal is one the campaign uses. **Secondary** actions are reported under **All conversions** only.[^5] Use secondary for things you want to watch, such as add-to-cart, and primary for what you want to pay for.

There is one trap. A secondary action placed in a **custom goal** is used for bidding by every campaign that uses that goal.[^5]

New campaigns start with all your account-default goals. A campaign can use its own goals instead, but only one custom goal.[^5]

## Track a click instead of a page

In Tag Manager, use a click trigger on the Conversion Tracking tag. In code, send the event from your click handler. If the click leads to another page, the browser may leave before the request is sent, so wait for `event_callback`, which runs when the event has been processed:[^8]

```javascript
function convertThenGo(url) {
  if (typeof gtag !== 'function') {
    window.location.href = url;
    return;
  }
  let left = false;
  const go = () => {
    if (left) return;
    left = true;
    clearTimeout(timer);
    window.location.href = url;
  };
  const timer = setTimeout(go, 1000);
  try {
    gtag('event', 'conversion', {
      send_to: 'AW-XXXXXXXXX/AbCdEfGhIjK',
      event_callback: go
    });
  } catch {
    go();
  }
}
```

For an ordinary same-tab click, cancel the default navigation and call `convertThenGo` with the link's destination. Leave modified clicks, downloads and new-tab links to the browser.

The helper navigates immediately if the tag is missing or throws. If the tag queues the call but never runs the callback, the timer takes over. A callback that arrives after the timeout cannot send the visitor away twice. We tested these paths locally with a mock tag, without sending a conversion to Google Ads.

If GTM handles the link, use the [Tag Manager callback example](doc:google-tag-manager/setup/data-layer#wait-until-tags-have-fired) instead. It uses different parameter names.
