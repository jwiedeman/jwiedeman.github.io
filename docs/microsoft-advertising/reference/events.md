---
title: UET event parameters
summary: Every parameter a UET event can carry from the browser, the suggested event action names, and the dynamic remarketing page types.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2customevent
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2revenuevariables
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_setup_master
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
  - https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
order: 1
---

Every UET call has the form `window.uetq.push('event', action, {parameters})`. The `'event'` command is always required; the action may be an empty string.

## Parameters

| Parameter | Sent as | Use |
|---|---|---|
| Action (second argument) | `ea` | The event name that event goals and lists match. Any string |
| `event_category` | `ec` | Optional grouping, matched by goals |
| `event_label` | `el` | Optional detail, matched by goals |
| `event_value` | `ev` | A number from 0 to 9,999,999 with up to three decimals, matched by goals. Not revenue |
| `revenue_value` | `gv` | Revenue for a goal with variable value. Period as the decimal separator |
| `currency` | `gc` | ISO currency code in capitals, such as `USD`. Leave out if the goal has no currency |
| `event_id` | — | Shared with the Conversions API `eventId` to [stop duplicates](doc:microsoft-advertising/setup/track-events#stop-duplicate-conversions) |
| `page_path` | — | For manual single-page app page views (`page_view`). Must start with `/` |
| `page_title` | — | Optional with `page_path` |
| `ecomm_prodid` | — | Product ID, or an array of IDs, matching your Microsoft Merchant Center feed. For dynamic remarketing |
| `ecomm_pagetype` | — | Page type for dynamic remarketing (below) |
| `pid` | — | Email and phone for [enhanced conversions](doc:microsoft-advertising/setup/enhanced-conversions) |

The "sent as" column is the name in the request to `bat.bing.com`, from Microsoft's list of data UET collects. You see these names in UET Tag Helper and browser network tools.

## Suggested actions

Microsoft lists these action names as helpful labels. They have no built-in meaning; a goal counts them only if it is set to match them.

`add_payment_info`, `add_to_cart`, `add_to_wishlist`, `begin_checkout`, `checkout_progress`, `exception`, `generate_lead`, `login`, `page_view`, `purchase`, `refund`, `remove_from_cart`, `screen_view`, `search`, `select_content`, `set_checkout_option`, `share`, `sign_up`, `timing_complete`, `view_item`, `view_item_list`, `view_promotion`, `view_search_results`

`page_view` is reserved in practice: if you send SPA page views, no goal or list may use `page_view` as its action.

## Dynamic remarketing page types

| `ecomm_pagetype` | Fills the list |
|---|---|
| `home`, `category`, `other` | General visitors |
| `searchresults` | Product searchers |
| `product` | Product viewers |
| `cart` | Shopping cart abandoners |
| `purchase` | Past buyers, and removes them from the other lists for that product |

Every page that should update a list must send both `ecomm_prodid` and `ecomm_pagetype`, with an empty action.

## Combining features on one page

Keep each feature in its own push. Revenue for a destination URL goal must go in a push with an empty action and only `revenue_value` and `currency`; it cannot share a push with a custom event.
