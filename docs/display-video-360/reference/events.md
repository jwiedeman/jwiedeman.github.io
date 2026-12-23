---
title: Floodlight tag parameters
summary: Every field a Floodlight event snippet can send through the Google tag, and how each maps to the older iframe and image tags.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/campaignmanager/answer/7554821
    quotes:
      - "gtag('event', 'conversion', { 'allow_custom_scripts': true, 'send_to': 'DC-[floodlightConfigID]/[activityGroupTagString]/[activityTagString]+standard'"
      - "Use this field to insert a unique numerical identifier for each transaction"
      - "Maps routing identifiers for the Floodlight configuration, conversion group, conversion tag, and counting method"
      - "'send_to': 'DC-[floodlightConfigID]/[activityGroupTagString]/[activityTagString]+per_session'"
      - "'send_to': 'DC-[floodlightConfigID]/[activityGroupTagString]/[activityTagString]+standard'"
      - "'send_to': 'DC-[floodlightConfigID]/[activityGroupTagString]/[activityTagString]+unique'"
      - "gtag('event', 'purchase', { 'allow_custom_scripts': true, 'value': '[Revenue]', 'transaction_id': '[OrderID]', 'send_to': 'DC-[floodlightConfigID]/[activityGroupTagString]/[activityTagString]+transactions'"
      - "[activityTagString]+items_sold'"
      - "Use this field to insert a unique session ID if you're using counter tags with a per session counting methodology"
      - "If you don't want your event snippet to support dynamic tags, set this field to false or remove it entirely"
      - "It corresponds to the src= parameter in iframe and image tags"
      - "This corresponds to the type= parameter in iframe and image tags"
      - "This corresponds to the cat= parameter in iframe and image tags"
      - "This corresponds to the ord= parameter in iframe and image tags"
      - "This corresponds to the cost= parameter in iframe and image tags"
      - "The value is case sensitive"
      - "The user_data variable is unique to event snippets with enhanced conversions"
      - "You can add the following fields to the event snippet of your sales tag to send cart data"
      - "Contains the number of items sold during a transaction"
      - "qty=[Quantity];cost=[Revenue]"
  - url: https://support.google.com/displayvideo/answer/7562276
    quotes:
      - "This field must be set to true"
      - "In most cases, the value is the revenue generated, not the total purchase price, which might include sales tax, VAT, or shipping costs"
      - "The field accepts numbers without commas or currency symbols"
      - "The value must be an integer greater than zero"
      - "If the value is zero, or the field contains a non-numeric value, no conversions will be counted"
      - "If you're counting each transaction as a single conversion, the value is 1"
      - "You must not pass any data that Google Marketing Platform could use or recognize as personally-identifiable information"
      - "The Google tag will automatically handle cache busting for you"
      - "A value of 1 means that the user has enabled the \"Limit Ad Tracking\" option"
      - "this particular request may come from a user under the age of 13, under COPPA compliance"
      - "this particular request may come from a user under the age of 16 (may differ by country)"
      - "In the EEA countries, if this value is missing or unpopulated, this field will default to 1"
      - "this particular request may come from a user who wishes to opt-out of remarketing"
      - "Match ID has a limit of 100 characters and is case sensitive"
      - "Match ID can only contain letters, numbers, underscores, hyphens and periods"
      - "The values in these parameters should match the values for the equivalent parameters in the <script> section of the tag"
      - "{'conversion_linker': false}"
      - "We don't recommend doing this as it will lead to less accurate conversion measurement"
      - "When you set the parameter's value to false, it will disable the usage of the data for personalized ads"
      - "gtag('set', 'allow_ad_personalization_signals', false);"
  - url: https://support.google.com/displayvideo/answer/2697097
    quotes:
      - "you can see a preview for the tag by clicking the Code tab from within the Floodlight activity"
  - url: https://developers.google.com/display-video/api/reference/rest/v5/floodlightGroups
    quotes:
      - "Acceptable values for keys are \"U1\" through \"U100\", inclusive"
  - url: https://developers.google.com/tag-platform/gtagjs/reference
    quotes:
      - "The gtag('config') command is deprecated. Use the Google Tag Manager UI to configure tag settings and destinations, or use gtag('set') for setting in-page parameters"
order: 1
---

Floodlight has no fixed list of event names. An activity is identified by its configuration ID, group tag string and activity tag string, plus a counting method, and all four travel in `send_to`.[^1]

## Event snippet

This follows Google's sample for a sales activity that counts orders.[^1] The values are placeholders and we have not run it against a live configuration. Copy the real snippet from the activity's **Code** tab.[^3] In Google's samples, counter activities use the event name `conversion` instead of `purchase`.[^1]

```html
<script>
  gtag('event', 'purchase', {
    allow_custom_scripts: true,
    send_to: 'DC-1234567/sales0/purch0+transactions',
    value: 49.90,
    transaction_id: '10023',
    u1: 'premium'
  });
</script>
```

| Counting method | Ending of `send_to`[^1] |
|---|---|
| Counter, standard | `+standard` |
| Counter, unique | `+unique` |
| Counter, per session | `+per_session` |
| Sales, transactions | `+transactions` |
| Sales, items sold | `+items_sold` |

The tag strings are case sensitive.[^1] Each snippet comes with a `<noscript>` image tag for browsers without JavaScript. Fill in its values too, so that they match the script.[^2]

## Parameters

| Parameter | Image or iframe tag[^1] | Value |
|---|---|---|
| `send_to` | `src`, `type`, `cat` | `DC-[configuration ID]/[group tag]/[activity tag]+[counting method]`[^1] |
| `allow_custom_scripts` | — | `true` in every DV360 snippet.[^2] Campaign Manager 360 allows `false` to switch off dynamic tags for the snippet[^1] |
| `session_id` | `ord` | Per session counters only. Your own ID for the session[^1] |
| `value` | `cost` | Sales only. Revenue as a plain number without commas or a currency symbol, usually without tax and shipping[^2] |
| `transaction_id` | `ord` | Sales only. A unique order ID, which Google describes as a number[^1] |
| `quantity` | `qty` | Items sold activities.[^1] A whole number above 0. With 0 or text, nothing is counted. Use `1` to count the order once[^2] |
| `u1` to `u100` | `u1=` to `u100=` | Custom variables you define.[^4] Never personal data[^2] |
| `user_data` | — | Customer data for [enhanced conversions](doc:display-video-360/setup/track-events#enhanced-conversions), when turned on[^1] |
| Cart data | — | Item `id`, `price`, `quantity` and optional Merchant Center fields, on sales tags[^1] |
| `dc_custom_params` | — | An object holding the optional fields below[^2] |

### Inside `dc_custom_params`

| Field | Value[^2] |
|---|---|
| `match_id` | Your own ID for joining offline conversions. Up to 100 letters, digits, `_`, `-` or `.`, case sensitive |
| `npa` | `1` if the person may want no remarketing. Left out, it counts as `0`, but as `1` in EEA countries |
| `tfua` | `1` if the person may be under 16 (the age varies by country) |
| `tag_for_child_directed_treatment` | `1` if the person may be under 13 (COPPA). For mobile devices |
| `dc_lat` | `1` if the person has turned on Limit Ad Tracking. For mobile devices |
| `ord`, `num` | Manual cache busting. The Google tag does this itself, so leave them out |

## Base tag settings

| Setting | Effect[^2] |
|---|---|
| `conversion_linker: false` | Stops first-party click cookies. Google advises against it |
| `allow_ad_personalization_signals: false` | Stops the data being used for personalized ads |

DV360's help shows `conversion_linker` in a `gtag('config', ...)` line.[^2] Google has since deprecated `config`. Existing lines still work, but new settings belong in Tag Manager or in `gtag('set', ...)`.[^5]
