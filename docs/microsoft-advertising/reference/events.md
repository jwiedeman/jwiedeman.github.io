---
title: UET event parameters
summary: The parameters a UET event can carry from the browser, their names in the network request, the suggested action names, and the dynamic remarketing page types.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2customevent
    quotes:
      - "The command 'event' is always required, even if you're not reporting any Event action."
      - "The event value can be any value from 0 to 9999999 to 3 decimal places."
      - "You can use any string value for"
      - "One of the following actions that might help you identify the event action in the future:"
      - "add_payment_info, add_to_cart, add_to_wishlist, begin_checkout, checkout_progress, exception, generate_lead, login, page_view, purchase, refund"
      - "remove_from_cart, screen_view, search, select_content, set_checkout_option, share, sign_up, timing_complete, view_item, view_item_list, view_promotion, view_search_results"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
    quotes:
      - "Event action (custom value passed by advertiser)"
      - "Variable revenue currency (custom value passed by advertiser)"
      - "Variable revenue (custom value passed by advertiser)"
      - "Used to relate page load and any custom events passed with each other."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2revenuevariables
    quotes:
      - "it must use a period for decimals (as in 12.34), not a comma (as in 12,34)"
      - "You must pass the currency value in capital letters."
      - "You can remove the 'currency' parameter if no currency is set in the conversion goal."
      - "If not, the value is treated as being in the account currency, which can lead to inflated or incorrect revenue reporting."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_setup_master
    quotes:
      - "The parameter 'page_path' must start with a '/'."
      - "('page_title' is optional)"
      - "you need to make sure you don't have any custom event conversion goals or remarketing lists that have their"
      - "Both product ID and pagetype must be included on every page you want to update a dynamic remarketing list for."
      - "You can track multiple products in the same UET tag by including an array of product IDs"
      - "are removed from other lists (for that particular product)"
      - "you need to leave Event action empty (as in, 'event', '') and can only have revenue_value and currency parameters in the event"
      - "We recommend keeping each feature's JavaScript snippet separate in your webpage's code"
      - "Any user not included in the page type for searchresults, product, cart, or purchase will be included in the general visitors audience."
      - "Product searchers 'ecomm_pagetype': 'searchresults'"
      - "Shopping cart abandoners 'ecomm_pagetype': 'cart'"
  - url: https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
    quotes:
      - "event_id: '1234567-54422'"
      - "use the same UET tagId, eventId, and eventName to support deduplication"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_enhancedconversions
    quotes:
      - "window.uetq.push('set', { 'pid': { 'em': 'example@contoso.com', 'ph': '+142555512345' } });"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_remarketing
    quotes:
      - "The category ID for the category browse page."
      - "The total value of all the items in a transaction."
      - "The product IDs must match either the ID or item_group_id attribute in the Microsoft Merchant Center feed."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2howctworks
    quotes:
      - "Restate/retract for online conversions requires you to enter the transaction_id parameter in the excel sheet."
      - "The transaction_id parameter is usually sent by the customer in the UET event object."
      - "Revenue can be any value from 0 to 9999999 with 3 decimal fields"
      - "it isn't case sensitive"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_uet_tms_gtm
    quotes:
      - "'ecomm_totalvalue': 55.55,"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2syntaxupdate
    quotes:
      - "Automatically URL-encodes (percent encoding) your parameter values"
      - "Old syntax New syntax ea event ec event_category el event_label ev event_value gv revenue_value gc currency"
order: 1
---

Every UET call has the form `window.uetq.push('event', action, {parameters})`. The word `'event'` is always required; the action may be an empty string.[^1]

## Parameters for conversions

"Sent as" is the short name you see in the request to `bat.bing.com` and in UET Tag Helper.[^2]

| Parameter | Sent as | Use |
|---|---|---|
| Action (second argument) | `ea` | The event name that goals and lists match. Any text[^1] |
| `event_category` | `ec` | Optional text for goals to match[^1] |
| `event_label` | `el` | Optional text for goals to match[^1] |
| `event_value` | `ev` | A number from 0 to 9,999,999 with up to three decimals, for goals to match.[^1] Not revenue |
| `revenue_value` | `gv` | Revenue, for a goal whose value may vary. Same range as `event_value`,[^8] with a period for decimals[^3] |
| `currency` | `gc` | A code in capitals, such as `USD`. If it is missing, the amount is read as the account's currency[^3] |
| `event_id` | | The same value as `eventId` in the Conversions API, to [stop duplicates](doc:microsoft-advertising/setup/track-events#stop-duplicate-conversions)[^5] |
| `transaction_id` | | Your order number. Needed if you want to correct or withdraw the conversion later[^8] |
| `pid` | | Email and phone, for [enhanced conversions](doc:microsoft-advertising/setup/enhanced-conversions)[^6] |

Goals match without regard to upper and lower case.[^8]

## Parameters for page views and remarketing

| Parameter | Use |
|---|---|
| `page_path` | The page, when you send single-page app views yourself with the action `page_view`. Starts with `/`[^4] |
| `page_title` | Optional, with `page_path`[^4] |
| `ecomm_prodid` | A product ID, or an array of them.[^4] Must match the ID or `item_group_id` in your Microsoft Merchant Center feed[^7] |
| `ecomm_pagetype` | The page type (below)[^4] |
| `ecomm_category` | Category ID of a category page[^7] |
| `ecomm_totalvalue`[^9] | Total value of the items in the transaction[^7] |

## Dynamic remarketing page types

| `ecomm_pagetype` | Fills the list[^4] |
|---|---|
| `home`, `category`, `other` | General visitors |
| `searchresults` | Product searchers |
| `product` | Product viewers |
| `cart` | Shopping cart abandoners |
| `purchase` | Past buyers. Also takes the buyer off the other lists for that product |

A page updates a list only if it sends both `ecomm_prodid` and `ecomm_pagetype`. If your home page has no product ID to send, use an ordinary remarketing list for it.[^4]

## Suggested actions

Microsoft lists these names only as helpful labels.[^1] A goal counts one of them when you set the goal to match it, not before.

`add_payment_info`, `add_to_cart`, `add_to_wishlist`, `begin_checkout`, `checkout_progress`, `exception`, `generate_lead`, `login`, `page_view`, `purchase`, `refund`, `remove_from_cart`, `screen_view`, `search`, `select_content`, `set_checkout_option`, `share`, `sign_up`, `timing_complete`, `view_item`, `view_item_list`, `view_promotion`, `view_search_results`

Avoid `page_view` for your own events. If you send single-page app views, no goal or list may use it as its action.[^4]

## Several features on one page

Give each feature its own push. One combination is not allowed: revenue for a destination URL goal must go alone, with an empty action and only `revenue_value` and `currency`.[^4]

## The old syntax

Sites tagged long ago may push the short names directly: `uetq.push({'ec': ..., 'ea': ..., 'gv': ...})`. Microsoft recommends moving to the form above, which also encodes special characters for you.[^10]
