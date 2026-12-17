---
title: Common problems
summary: "Pinterest Tag and Conversions API faults with cause and fix: tag not verified, events counted twice, rejected server events, poor Event Quality and empty reports."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
  - https://developers.pinterest.com/docs/api-features/conversion-overview/
  - https://help.pinterest.com/en/business/article/conversion-insights
  - https://help.pinterest.com/en/business/article/eqs
  - https://help.pinterest.com/en/business/article/validating-your-set-up-with-event-testing
order: 1
---

## Tag not verified

| Cause | Check |
|---|---|
| Too soon | Allow about three hours after the first page load; Pinterest's help allows up to 24 |
| Base code missing or blocked | Look for `core.js` from `s.pinimg.com` with ad blockers off |
| Event code runs before the base code | Base code must come first on every page |
| Code copied from the developer guide | Use your own code from Ads Manager, with your tag ID |
| Spaces inside the image tag address | They break the request |

**Tag event history** on the tag in Ads Manager shows each event and how many fired in the past 24 hours.

## Events counted twice

1. Two installs, such as a shop integration plus pasted code.
2. Tag and server copies with different `event_id` values, or none. See [deduplication](doc:pinterest-ads/setup/deduplication).
3. A confirmation page reloaded. Send `checkout` once per order.

## Server events rejected

The response lists a status for each event. Common errors:

| Error | Fix |
|---|---|
| Invalid `event_name` | Use the API names, such as `subscribe` or `checkout`, not tag names or your own spelling |
| Unauthorized | Token deleted, or for another ad account. Generate a new one |
| Missing user data | Send hashed `em`, or both IP and user agent |

Use `?test=true` and **Conversions → Test events** while developing.

## Event Quality is Fair or Needs improvement

Send three kinds of customer information (IP, email, external ID), product details (product ID, value, currency), and get tag and server overlap above 90 percent. Scores average the previous 14 days, so a fix shows slowly.

## Reports empty or low

- Conversion insights take a few days to build and start only from the date the tag worked.
- Fixed tag errors can take up to seven days to clear.
- Only `value` and `order_quantity` appear in conversion reporting; other fields do not.
- Events with names Pinterest does not recognize are custom events and must be mapped to a standard event.
