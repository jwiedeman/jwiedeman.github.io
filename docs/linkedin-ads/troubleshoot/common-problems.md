---
title: Common problems
summary: The LinkedIn Insight Tag and conversion faults people meet most, from a tag stuck on Unverified to a landing page that loses li_fat_id, with cause and fix.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.linkedin.com/help/lms/answer/a425696
    quotes:
      - "The source status will show as Unverified until there is traffic on your website."
      - "it may take up to 24 hours to see the status switch to Active"
      - "Check to make sure you've used straight quotation marks instead of curly quotation marks when copying and pasting the tag."
      - "ensure the Partner ID (PID) in the tag you're implementing matches with the PID of the account where you would like the data to appear"
      - "Filter for ads.linkedin.com The status code should be 302."
      - "make sure that you're not blocking these domains"
  - url: https://www.linkedin.com/help/lms/answer/a422796
    quotes:
      - "The URL of the webpage doesn't match the URL parameters set for the conversion action."
      - "Your Insight Tag data source must be active before your conversion can be active."
  - url: https://www.linkedin.com/help/lms/answer/a425606
    quotes:
      - "Conversions will only be tracked when attached to an ad set."
      - "Event-specific image pixel conversions are less accurate, since they only enable third-party cookies"
  - url: https://www.linkedin.com/help/lms/answer/a423304
    quotes:
      - "if first-party cookies aren't enabled, conversion tracking accuracy might be impacted and could cause a conversion count loss"
  - url: https://www.linkedin.com/help/lms/answer/a476761
    quotes:
      - "In rare cases, this may cause issues with loading a page on your website if the application or web server doesn't handle unknown parameters."
      - "Configure your server settings to allow li_fat_id."
      - "check if a client JavaScript is cleaning the URL"
      - "place the Insight Tag as high in the website header as possible"
      - "make sure the Insight Tag call occurs as late as possible after all resources have loaded"
      - "Make sure that this redirect sends the original page URL including the li_fat_id parameter"
      - "If you're using Doubleclick or Google Tag Manager, the li_fat_id parameter may be dropped from the final generated call."
  - url: https://www.linkedin.com/help/lms/answer/a426359
    quotes:
      - "If a member converts multiple times within the conversion window, we'll count it as a single conversion."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/deduplication
    quotes:
      - "you must create a conversion rule for each data source (browser and server)"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-usecase
    quotes:
      - "the same conversion could be attributed to multiple campaigns"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api
    quotes:
      - "Conversion time should be within 90 days."
      - "Please make sure conversion timestamp in milliseconds is from the past 90 days."
      - "include userIds as an empty list ([])"
      - "Please make sure the conversion rule enabled is set as true; otherwise conversion events can't be streamed to a deleted conversion rule."
      - "User should have access to the ad account provided in the request and/or the required permissions."
      - "365 is not an available post-click window selection."
      - "180 days and 365 days are supported values for these conversion types"
      - "The request must contain one of these fields"
  - url: https://www.linkedin.com/help/lms/answer/a489395
    quotes:
      - "it expired one year after creation, which will stop your data from streaming until it's renewed"
      - "If you added an access token to your Google Tag Manager tags before November 2024"
  - url: https://www.linkedin.com/help/lms/answer/a427167
    quotes:
      - "Then you'll need the correct permissions on your ad account and the Page."
  - url: https://www.linkedin.com/help/lms/answer/a6553958
    quotes:
      - "If you select events from both sources, this can result in duplication in reporting and double counting of conversions."
order: 1
---

## The tag stays Unverified

| Cause | Fix[^1] |
|---|---|
| Nobody has visited a tagged page | Visit one yourself, then allow up to 24 hours |
| Curly quotes in the code | Copy it again from Signals manager straight into the page |
| Wrong partner ID, usually from another ad account | Compare the ID in the page with the one in Signals manager |
| A firewall, security policy or ad blocker stops it | Allow `snap.licdn.com`, `px.ads.linkedin.com` and the other domains on LinkedIn's [troubleshooting page](https://www.linkedin.com/help/lms/answer/a425696), and test in a clean browser profile |

A consent tool will also hold the tag back until you accept cookies in your own test. To see whether the tag sends anything, open the browser's Network panel and filter for `ads.linkedin.com`. LinkedIn says the request should return status 302.[^1]

## The tag is Active but a conversion is not

- **Page load rule:** the address does not match the rule.[^2] Complete the action yourself, copy the address you land on, and compare it with the rule, including `www` and anything after `?`.
- **Event-specific rule:** the `lintrk` call never runs, or carries another rule's ID.

## Conversions are low

- **The rule is not attached to the ad set.** Then nothing is tracked for it.[^3]
- **Enhanced conversion tracking is off.** Turn it on in the [tag's settings](doc:linkedin-ads/setup/install#3-keep-enhanced-conversion-tracking-on).[^4]
- **You use an image pixel.** It works only with third-party cookies.[^3] Move to an Insight Tag conversion.
- **You expect every repeat to count.** With the Insight Tag, most types [count once](doc:linkedin-ads/reference/events#counting) per member per window.[^6]
- **The click ID gets lost**, as below.

## The landing page loses li_fat_id

Click your own ad and look at the address bar. LinkedIn describes these causes:[^5]

| Symptom | Fix |
|---|---|
| The ad opens a "page not found" error | The server rejects parameters it does not know. Allow `li_fat_id` |
| The parameter disappears after loading | A script, often in a single-page app, cleans the address. Make it keep `li_fat_id`, or load the Insight Tag before it, high in the `<head>` |
| The app removes the parameter while loading and puts it back later | Load the Insight Tag late, once the address is final |
| It is gone after a redirect | Pass the full original address, with its parameters, through the redirect |
| It is in the address but not in the tag's request | A container tag or tag manager dropped it. Add `li_fat_id` to the address it sends |

## Conversions are counted twice

- **Tag and server both send it.** Use one rule per source[^7] and the same event ID on both sides; see [deduplication](doc:linkedin-ads/setup/server-side#deduplication).
- **A CRM connection and the Conversions API both send qualified leads.** Attach conversions from only one of them to the ad set.[^12]
- **You read a total across ad sets.** With the "Each ad set" model, one conversion can be credited to several ad sets,[^8] and campaign totals include it each time. See [attribution models](doc:linkedin-ads/use/attribution#models).

## Conversions API errors

| Error | Cause and fix[^9] |
|---|---|
| Conversion time should be within 90 days | The event is too old, or the time is in seconds. Seconds read as milliseconds give a date in January 1970; multiply by 1,000 |
| The request must contain one of these fields | No usable identifier. Add one, or first and last name |
| `userIds` field is required | Send `"userIds": []` when you identify the person another way |
| Conversion enabled should be true | The rule was deleted or disabled |
| 403 `USER_NOT_AUTHORIZED` | The person behind the token lacks access to that ad account |
| 365 is not an available post-click window | Long windows work only for [certain types](doc:linkedin-ads/use/attribution#windows) |

If a Google Tag Manager integration stopped by itself, look at the token. Tokens added before November 2024 expired after one year; new ones do not expire.[^10]

## Someone cannot create ads

They need a role on the ad account and on the company Page.[^11] See [roles](doc:linkedin-ads/admin/roles#page-roles-needed-for-ads).
