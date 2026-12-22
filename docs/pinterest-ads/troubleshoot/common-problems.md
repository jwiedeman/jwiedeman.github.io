---
title: Common problems
summary: "Pinterest Tag and Conversions API faults with cause and fix: tag not verified, events counted twice, rejected server events, wrong event data and empty reports."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
    quotes:
      - 'Your tag should be verified within 3 hours of its first use.'
      - 'Keep in mind your base code must run first before the event code runs.'
      - 'It is not recommended to copy and paste the tag code from this guide.'
      - 'Adding whitespace in the src attribute will break the code.'
  - url: https://help.pinterest.com/en/business/article/install-the-pinterest-tag
    quotes:
      - 'it can take up to 24 hours to be reflected in Ads Manager'
  - url: https://help.pinterest.com/en/business/article/verify-the-pinterest-tag
    quotes:
      - 'If we detect a null, zero or unrecognized value, then the data being sent back to Pinterest cannot be used to measure your ad performance'
      - 'We''ll warn you if we see a value associated with a Checkout event greater than $150,000.'
      - 'we cannot properly store the value of your conversions'
      - 'it’s likely that a static email address was input'
      - 'check to make sure the tag will not fire again when a user reloads the checkout confirmation page'
      - 'the number of tag events registered by the Tag Helper accumulates'
  - url: https://developers.pinterest.com/docs/api-features/conversion-overview/
    quotes:
      - 'Invalid event_name: subscription. Use a supported conversion event_name (for example subscribe, checkout).'
      - 'You can name it with any upper- or lower-case letters (treated as case insensitive)'
      - 'which must include at least one of the following: em hashed_maids Pairing of client_ip_address and client_user_agent'
      - 'making sure that the event_id is identical for each redundant event'
  - url: https://raw.githubusercontent.com/pinterest/api-description/main/v5/openapi.yaml
    quotes:
      - 'Authentication is required and has either failed or not been provided.'
      - 'The user might not have the necessary permissions for a resource.'
      - 'The events will not be recorded but the API will still return the same response messages.'
      - 'Admin, Analyst, Audience, Campaign. (Note that the token can be used across multiple ad accounts under an user ID.)'
  - url: https://help.pinterest.com/en/business/article/conversion-insights
    quotes:
      - 'It takes us a few days to build this report.'
      - 'You can only get data starting from the date your tag is working properly.'
      - 'it might take up to seven days for tag errors to update when they’re fixed'
      - 'All tags have to be functioning on all advertiser accounts linked to your business account.'
  - url: https://help.pinterest.com/en/business/article/ads-manager-entity-limits
    quotes:
      - 'This advertiser has exceeded the limit for active ads'
      - 'you can pause or archive existing entities and then create more'
  - url: https://help.pinterest.com/en/business/article/pinterest-tag-parameters-and-cookies
    quotes:
      - 'Click the Network tab, then filter for ''ct.pinterest'''
      - 'It should match your unique Pinterest tag ID in Ads Manager.'
order: 1
---

## Tag not verified

| Cause | Check |
|---|---|
| Too soon | Pinterest gives three hours from first use in one place[^1] and up to 24 in another[^2] |
| Base code missing or blocked | With ad blockers off, open the browser's **Network** tab and filter for `ct.pinterest`. The request's `tid` should be your tag ID[^8] |
| Event code runs before the base code | The base code must come first on every page[^1] |
| Code copied from a guide | Use your own code from Ads Manager, with your tag ID[^1] |
| Space inside the image tag's address | It breaks the request[^1] |

[Test events and the Tag Helper](doc:pinterest-ads/setup/install#3-check-it) show what Pinterest receives. On sites that change page without reloading, the Tag Helper's count keeps growing as you move around. Pinterest lists this as a known concern; it is not double counting.[^3]

## Events counted twice

1. Two installs, such as a shop integration plus pasted code. Remove one.
2. Tag and server copies with different `event_id` values, or none.[^4] See [deduplication](doc:pinterest-ads/setup/deduplication).
3. A confirmation page that is reloaded or visited again. Send `checkout` once per order.[^3]

## Event data wrong or missing

| Symptom | Cause |
|---|---|
| No revenue in reports | `value` is empty, zero or not a number, so Pinterest cannot use it[^3] |
| Warning about values over $150,000 | Usually a missing decimal point: `249900` sent for `2499.00`[^3] |
| Value dropped | Currency code not on Pinterest's list[^3] |
| Same email on every event | A fixed address was put in `em` where a variable belongs[^3] |

## Server events rejected

| Error | Fix |
|---|---|
| `Invalid event_name` | Use the exact API names. Pinterest's own example rejects `subscription` and suggests `subscribe`,[^4] although the same guide says you may choose custom names.[^4] Send a test event for any custom name before relying on it |
| 401 | The token is missing or wrong[^5] |
| 403 | The token's user lacks access. They need to own the ad account or have Admin, Analyst, Audience or Campaign on it[^5] |
| Missing user data | Send hashed `em`, or `hashed_maids`, or both IP address and user agent[^4] |
| Accepted, but nothing in reports | `?test=true` was left on. The replies look the same, but nothing is recorded[^5] |

## Event Quality is Fair or Needs improvement

The [Event Quality section](doc:pinterest-ads/setup/server-side#event-quality) lists what each grade needs and how to see the effect of a fix without waiting 14 days.

## Conversion insights empty or low

- The report takes a few days to build, and starts only from the date your tag worked.[^6]
- Every ad account linked to the business must have a working tag. One broken tag affects the report.[^6]
- A fixed tag error can take up to seven days to clear.[^6]

## Cannot create or edit a campaign

"This advertiser has exceeded the limit for active ads" means you have reached an [account limit](doc:pinterest-ads/reference/events#limits). Pause or archive old items to make room.[^7]
