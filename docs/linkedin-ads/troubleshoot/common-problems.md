---
title: Common problems
summary: The LinkedIn Insight Tag and conversion faults people meet most, from a tag stuck on Unverified to conversions counted twice, with cause and fix.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.linkedin.com/help/lms/answer/a418880
  - https://www.linkedin.com/help/lms/answer/a425606
  - https://www.linkedin.com/help/lms/answer/a423304
  - https://www.linkedin.com/help/lms/answer/a426359
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/deduplication
  - https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api
  - https://www.linkedin.com/help/lms/answer/5751
order: 1
---

## The tag or conversion stays Unverified

| Cause | Fix |
|---|---|
| Nobody has visited a tagged page yet | Visit it yourself and wait; verification takes minutes to 24 hours |
| Curly quotes from copying through a document | Copy the code again from Signals manager straight into the page |
| A consent tool blocks the tag | Accept cookies, then visit again |
| Ad blocker in your test browser | Test in a clean profile |
| Event-specific conversion never fires | Check that `lintrk('track', { conversion_id: ... })` runs, with the right ID |

## Conversions are low

- **Enhanced conversion tracking is off**, so the tag relies on blocked third-party cookies. Turn it on under **Manage Insight Tag → Settings**.
- **The rule is not associated with the ad set.** Only associated ad sets get credit. Edit the rule and add them.
- **Image pixel conversions.** They cannot use first-party cookies. Move to an Insight Tag conversion.
- **Redirects drop `li_fat_id`.** Click your own ad and check the landing URL.
- **Insight Tag counts once per member** for most types. Ten downloads by one person are one conversion.

## Conversions are counted twice

- The same conversion is sent by tag and server with no shared `eventId`, or with one rule for both sources. Use two rules and one ID; see [deduplication](doc:linkedin-ads/setup/server-side#deduplication).
- Adding up rows under "Last touch, each ad set" counts a conversion once per ad set. Compare totals instead.

## Conversions API errors

| Error | Fix |
|---|---|
| Conversion time should be within 90 days | `conversionHappenedAt` is in milliseconds and recent. Seconds instead of milliseconds gives a date in 1970 |
| Request must contain one of these fields | Add a supported ID, or name and surname. Send `userIds: []` if you only have a lead URN or external ID |
| Conversion enabled should be true | The rule was deleted; create a new one |
| 403 USER_NOT_AUTHORIZED | The authorizing user lacks a qualifying role on the ad account |
| 365 is not an available window | Long windows are allowed only for certain types |

## Someone cannot create ads

They need Campaign manager or higher on the ad account **and** a paid-media role on the company Page. See [roles](doc:linkedin-ads/admin/roles#page-roles-needed-for-ads).
