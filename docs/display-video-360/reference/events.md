---
title: Floodlight tag parameters
summary: Every field a Floodlight event snippet can send through the Google tag, and how each maps to the older iframe and image tags.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/campaignmanager/answer/7554821
  - https://support.google.com/displayvideo/answer/7562276
  - https://support.google.com/displayvideo/answer/2697097
  - https://support.google.com/campaignmanager/answer/14217426
order: 1
---

Floodlight has no fixed list of event names. Each activity is identified by its configuration ID, activity group and activity tag strings, and a counting method. All of them travel in `send_to`.

## Event snippet

A Floodlight event through the Google tag looks like this. The values are placeholders and the sample has not been run against a live configuration; copy the real snippet from the activity's **Code** tab. The suffix after `+` is the counting method: `+standard`, `+unique` or `+per_session` for counters, and `+transactions` for a sales activity that counts orders.

```html
<script>
  gtag('event', 'conversion', {
    allow_custom_scripts: true,
    send_to: 'DC-1234567/sales0/purch0+transactions',
    value: 49.90,
    transaction_id: 'ORDER-10023',
    quantity: 1,
    u1: 'premium'
  });
</script>
```

Each snippet also comes with a `<noscript>` image tag for browsers without JavaScript. Keep its values in step with the script.

## Parameters

| Parameter | Image or iframe tag | Value |
|---|---|---|
| `allow_custom_scripts` | — | Always `true`. Enables dynamic tags |
| `send_to` | `src`, `type`, `cat` | `DC-[configuration ID]/[group tag]/[activity tag]+[counting method]` |
| `value` | `cost` | Sales only. Revenue as a plain number, usually without tax and shipping |
| `transaction_id` | `ord` | Sales only. A unique order ID |
| `quantity` | `qty` | Sales only. `1` to count the order once, or the number of items. Must be a whole number above 0, or nothing is counted |
| `u1`, `u2` … | `u1=`, `u2=` … | Custom variables you define, for reporting and audiences. Never personal data |
| `user_data` | — | Customer data for enhanced conversions, when turned on |
| `dc_custom_params` | various | Optional extras such as `match_id` (up to 100 letters, digits, `_`, `-` or `.`), `npa` and `tag_for_child_directed_treatment` |

The `cost` and `qty` names for image tags are Floodlight's long-standing ones; Google's Google tag page names only `src`, `type`, `cat` and `ord` as the matches.

## Base tag settings

| Setting | Effect |
|---|---|
| `conversion_linker: false` | Stops first-party click cookies. Google advises against it |
| `allow_ad_personalization_signals: false` | Stops remarketing data being collected for personalized ads |

Under Google's 2026 change these belong in the tag settings or `gtag('set', ...)` rather than a `config` line; see [Google Tag Manager: the Google tag](doc:google-tag-manager/setup/google-tag#what-the-2026-merge-means).
