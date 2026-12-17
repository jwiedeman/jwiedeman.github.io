---
title: Common problems
summary: The GA4 faults people meet most, with the cause and the fix for each. Covers missing data, double counting, (not set), Unassigned, missing sales and self-referrals.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/13504892
  - https://support.google.com/analytics/answer/9756891
  - https://support.google.com/analytics/answer/10327750
  - https://support.google.com/analytics/answer/10071301
  - https://support.google.com/analytics/answer/12313109
  - https://support.google.com/analytics/answer/11161109
  - https://support.google.com/analytics/answer/9305465
  - https://developers.google.com/analytics/devguides/collection/ga4/views
order: 2
---

## No data at all

| Cause | Check |
|---|---|
| New property | Collection can take 30 minutes to start, and reports a day or two |
| Wrong measurement ID, or wrong property open | Compare the ID in the page source with the stream |
| Tag missing or blocked | Follow [Debugging](doc:google-analytics/troubleshoot/debugging) |
| Consent tool never grants | Accept the banner, then look for an `update` in Tag Assistant |
| Hostname filter leaves out your domain | Check the [filters](doc:google-analytics/setup/filter-traffic) |

## Everything is counted twice

Views per visit have jumped and engagement looks too good.

1. **Two copies of the tag.** A plugin and Tag Manager, or a theme setting and pasted code. Tag Assistant lists them. Remove one.
2. **Automatic and manual page views in a single-page app.** See [Single-page apps](doc:google-analytics/setup/single-page-apps).
3. **A listener attached twice**, so one click sends two events.

For orders, also see [Stop duplicate orders](doc:google-analytics/setup/ecommerce#stop-duplicate-orders).

## (not set)

GA4 received nothing for that field.

| Where | Usual cause | Fix |
|---|---|---|
| Custom dimension | Not registered when the event arrived, or the event does not send it | [Register it](doc:google-analytics/setup/custom-dimensions); wait a day |
| Session source or medium | The session has no `session_start`. The tag fired late, or consent was set with `default` instead of `update` | In Tag Manager, use the **Initialization** trigger. Correct the [consent code](doc:google-analytics/setup/consent) |
| Landing page | The session has no `page_view` | Often server events or visits that resume after a timeout |
| Google Ads campaign | Accounts not linked, or auto-tagging off | [Link Ads](doc:google-analytics/admin/link-products) |
| Campaign | UTM parameters incomplete | Send source, medium and campaign [together](doc:google-analytics/use/campaign-links) |

## Traffic is "Unassigned"

The source and medium match none of the [channel rules](doc:google-analytics/reference/channels). Open Traffic acquisition, filter to Unassigned and add **Session source / medium**.

- An invented medium such as `newsletter-blast`: correct the links. Past visits can be regrouped with a custom channel group.
- `(not set)`: see above.
- `(unassigned imported)`: events sent from a server or a file without a matching visit. Send the real [session ID](doc:google-analytics/setup/measurement-protocol).
- Only today and yesterday: wait, as sources are still being processed.

## Too much direct traffic

Direct means "unknown". Usual causes are untagged emails and app links, redirects that drop the UTM parameters, and pages without the tag. [Tag your links](doc:google-analytics/use/campaign-links) first.

## Your own site or a payment provider appears as a referrer

- Your own second domain: set up [cross-domain measurement](doc:google-analytics/setup/cross-domain).
- A payment provider: add it to **List unwanted referrals**.
- Your own main domain: some pages have no tag, so the visit restarts on the next one.

## Fewer sales than the shop shows

A gap is normal, because some buyers block scripts, refuse consent or close the tab before the confirmation page. What matters is whether it is steady. If it grows, or exceeds roughly a fifth, check in this order:

1. Does the event fire for every payment method? Redirects from wallets often skip the confirmation page.
2. Is `transaction_id` ever empty or repeated? GA4 discards repeats.
3. Is `currency` always sent?
4. Are you comparing the same dates, time zone, and treatment of tax, shipping and refunds?

The one-fifth mark is our rule of thumb, not a Google figure. To recover lost orders, see [Orders the tag missed](doc:google-analytics/setup/ecommerce#orders-the-tag-missed).

## Users suddenly rise or fall

- Someone changed the [reporting identity](doc:google-analytics/setup/user-id#choose-how-people-are-counted) or consent banner.
- Modeled visitors were switched on or off when the site crossed the threshold.
- A bot. Look for one city, one screen size and no engagement.
- Check **Admin → Property change history**, which lists two years of changes and who made them. You need the Editor role.
