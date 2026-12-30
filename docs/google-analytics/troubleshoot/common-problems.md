---
title: Common problems
summary: The GA4 faults people meet most, with the cause and the fix for each. Covers missing data, double counting, (not set), Unassigned, missing sales and unwanted referrals.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/13504892
    quotes:
      - "(not set) is a placeholder name that Analytics uses when it hasn't received any information for a dimension."
      - "you may notice (not set) as a parameter value during the first 24 hours after you register a custom parameter"
      - "Session source / medium will report (not set) for sessions where the automatically collected event session_start is missing."
      - "isn't set to use the \"Initialization\" trigger type"
      - "To update the consent status, you should use the update command."
      - "These additional events with denied consent are treated as a separate session, which won't have a session_start event."
      - "(not set) can appear for the landing page dimension when a session doesn't have a page_view event."
      - "Google Ads account and Analytics property are not linked"
      - "Auto-tagging is not enabled"
      - "(not set) can appear for URLs with incomplete or incorrect parameters"
  - url: https://support.google.com/analytics/answer/9756891
    quotes:
      - "Google Analytics categorizes the traffic under the \"Unassigned\" channel when there are no other channel rules that match the event data."
      - "which are unattributable non-tag/SDK events imported to Google Analytics via data import or server-to-server"
  - url: https://support.google.com/analytics/answer/10327750
    quotes:
      - "Click List unwanted referrals."
      - "users return to your site after checking out on the third-party domain"
      - "You can configure a maximum of 50 unwanted referrals per data stream."
      - "this second session is also attributed to Domain B"
      - "The referring website matched the same domain of the current page or any of its subdomains"
      - "The referring website is a result of a cross-domain measurement setup"
  - url: https://support.google.com/analytics/answer/10071301
    quotes:
      - "No associated session_id or session_start event."
  - url: https://support.google.com/analytics/answer/12313109
    quotes:
      - "to deduplicate transactions from the same user"
      - "Google Analytics will deduplicate all purchase events that have transaction_id=\"\"."
  - url: https://support.google.com/analytics/answer/11161109
    quotes:
      - "Behavioral modeling is automatically enabled when a given property becomes eligible."
      - "To see modeled data in your reports, choose the Blended reporting identity"
      - "higher user counts in reports that include modeled data"
      - "In the very rare event that a property no longer meets the prerequisites for behavioral modeling after previously meeting them, estimated data will no longer be available."
  - url: https://support.google.com/analytics/answer/9305465
    quotes:
      - "You need the Editor role to view Change history for an Analytics account or property."
      - "Change history provides a record of changes made to an account over the last 2 years."
      - "click Account change history or Property change history"
      - "Changed by: Which Analytics user performed the activity."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views
    quotes:
      - "If you send manual pageviews without disabling pageview measurement, you may end up with duplicate pageviews."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce
    quotes:
      - "make sure you use the Google tag (gtag.js) or Google Tag Manager, but not both. Using both options will double count certain events"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot
    quotes:
      - "Typos in the Measurement ID are one of the most common and easy-to-make setup mistakes"
      - "The Google tag snippet must be present within the <head> section of every page you want to track."
      - "Some browser extensions can block Google Analytics scripts from running."
      - "Most data in standard reports takes 24-48 hours to be fully processed and available."
      - "It shows you which tags are firing and the data being passed."
  - url: https://support.google.com/analytics/answer/9304153
    quotes:
      - "Data collection may take up to 30 minutes to begin."
  - url: https://support.google.com/analytics/answer/14847402
    quotes:
      - "Avoid firing custom events before the config command"
      - "Users cannot be tied across sessions,and events cannot be included in sessions."
      - "an unexpectedly large portion of traffic categorized as direct"
  - url: https://support.google.com/analytics/answer/13051316
    quotes:
      - "Custom channel groups can be applied to your reports retroactively."
  - url: https://support.google.com/analytics/answer/11198161
    quotes:
      - "Temporary gaps in some event-scoped traffic source dimensions, such as source, medium, campaign, and default channel group."
  - url: https://www.analyticsmania.com/post/how-to-reduce-direct-traffic-in-google-analytics/
    quotes:
      - "Direct traffic in Google Analytics 4 essentially means the traffic source is unknown."
      - "like missing UTMs, missing tracking code, or problematic redirects"
      - "messaging apps, links in non-web documents (PDFs), poorly tagged email campaigns, or even technical issues like missing tracking code on landing pages"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "If you set value then currency is required for revenue metrics to be computed accurately."
  - url: https://support.google.com/analytics/answer/10108813
    quotes:
      - "if you apply an exclude data filter, the excluded data is never processed and will never be available"
      - "Web hostname traffic: Filter excluded domains where your property's event data comes from."
  - url: https://developers.google.com/tag-platform/security/guides/consent-debugging
    quotes:
      - "In the Summary, select the most recent Consent event."
order: 2
---

## No data at all

| Cause | Check |
|---|---|
| New property | Collection can take 30 minutes to start,[^11] and full reports a day or two[^10] |
| Wrong measurement ID, or wrong property open | Compare the ID in the page source with the stream. Typos are common[^10] |
| Tag missing or blocked | Follow [Debugging](doc:google-analytics/troubleshoot/debugging) |
| Consent tool never grants | Accept the banner, then look for a new **Consent** event in Tag Assistant[^18] |
| A data filter drops the traffic | Check the [filters](doc:google-analytics/setup/filter-traffic), including the hostname one. What they drop is gone for good[^17] |

## Everything is counted twice

Views per visit have jumped and engagement looks too good.

1. **Two copies of the tag.** A plugin and Tag Manager, or a theme setting and pasted code. Using both the Google tag and Tag Manager double counts some events.[^9] Tag Assistant shows which tags fire.[^10] Remove one.
2. **Automatic and manual page views together**, mostly in single-page apps.[^8] See [Single-page apps](doc:google-analytics/setup/single-page-apps).
3. **A listener attached twice**, so one click sends two events.

For orders, also see [Stop duplicate orders](doc:google-analytics/setup/ecommerce#stop-duplicate-orders).

## (not set)

GA4 received nothing for that field. These are the causes Google lists:[^1]

| Where | Usual cause | Fix |
|---|---|---|
| Custom dimension | Registered less than a day ago, or the event does not send it | [Register it](doc:google-analytics/setup/custom-dimensions); wait a day |
| Session source or medium | The session has no `session_start`. The tag fired late, or consent was changed with `default` instead of `update` | In Tag Manager, use the **Initialization** trigger. Correct the [consent code](doc:google-analytics/setup/consent) |
| Landing page | The session has no `page_view` | Make sure every page sends one |
| Google Ads campaign | Accounts not linked, or auto-tagging off | [Link Ads](doc:google-analytics/admin/link-products) |
| Campaign | UTM parameters incomplete | Send source, medium and campaign [together](doc:google-analytics/use/campaign-links) |

Two more causes are easy to miss. Custom events sent before the `config` command can lose their session, and so can events on pages that use a different cookie prefix.[^12] Events sent with consent denied, after the visitor has granted it, form a second session with no source.[^1]

## Traffic is "Unassigned"

The source and medium match none of the [channel rules](doc:google-analytics/reference/channels).[^2] Open Traffic acquisition, filter to Unassigned and add **Session source / medium**.

- An invented medium such as `newsletter-blast`: correct the links. Past visits can be regrouped with a custom channel group, which works on old data.[^13]
- `(not set)`: see above.
- `(unassigned imported)`: events from a server or a file[^2] without a matching visit, for example with no session ID.[^4] Send the real [session ID](doc:google-analytics/setup/measurement-protocol).
- Only the latest day, in the **Source** or **Default channel group** columns: wait, as those have temporary gaps until the daily data is ready.[^14]

## Too much direct traffic

**Direct** alone cannot tell you whether someone typed the address or a campaign lost its source. Analytics Mania, a third-party guide, lists chat apps, PDF links, poorly tagged emails, redirects and untagged landing pages as possible causes.[^15] Google also points to events that fire before the tag is ready.[^12]

Start with the landing pages where Direct grew. If the increase is concentrated on a promotion, open the link from the actual email or PDF and compare its [campaign parameters](doc:google-analytics/use/campaign-links#why-are-my-utm-tags-missing) with the final address. If many unrelated landing pages changed on the same day, check tag deployment dates first.

## Your own site or a payment provider appears as a referrer

- **A payment provider.** Buyers come back from it, so it looks like a source. Add it under **Configure tag settings → Show all → List unwanted referrals**, up to 50 per stream.[^3]
- **Your own second domain.** Set up [cross-domain measurement](doc:google-analytics/setup/cross-domain). Visits that arrive through it are not counted as referrals.[^3]
- **Your own main domain or a subdomain.** GA4 ignores these by itself.[^3] If one still shows up, look for a link tagged with your own domain as `utm_source`.

The old source does not vanish at once. Someone who first came through the payment provider and later returns directly is still credited to it.[^3]

## Fewer sales than the shop shows

A small, steady gap is normal, because some buyers block scripts, refuse consent or close the tab before the confirmation page. Investigate when it grows.

Separate missing orders from incorrect amounts. Compare distinct transaction IDs over the same completed period before comparing revenue. A matching count can hide a missing order if an unexpected order takes its place.

| Shop orders | Tracked orders | What to investigate |
|---|---|---|
| A, B, C | A, B | Follow C's payment route and confirmation page |
| A, B, C | A, B, D | Find out why C is missing and whether D belongs to another day or a test checkout |
| A, B, C | A, B, C with different totals | Compare currency, discounts, tax, shipping and refunds on each order |

If you have a [BigQuery export](doc:google-analytics/use/query-bigquery#orders-without-duplicates), check repeated IDs there too. Then work through these questions.

1. Does the event fire for every payment method? Test the ones that leave your site.
2. Is `transaction_id` ever empty or repeated? GA4 drops repeats from the same user, and treats all empty IDs as one order.[^5]
3. Is `currency` always sent? Revenue is not calculated properly without it.[^16]
4. Are you comparing the same dates, time zone, and treatment of tax, shipping and refunds?

Track the gap separately for each payment method. A new redirect can break one checkout path while the overall totals look steady. For recovery options and import deadlines, see [Orders the tag missed](doc:google-analytics/setup/ecommerce#orders-the-tag-missed).

## Users suddenly rise or fall

- Someone changed the [reporting identity](doc:google-analytics/setup/user-id#choose-how-people-are-counted) or consent banner.
- Modeled visitors were added. With the **Blended** reporting identity this switches on by itself when the property qualifies, and raises user counts. On rare occasions it switches off again.[^6]
- A bot. Look for one city, one screen size and no engagement, then see [Bots](doc:google-analytics/setup/filter-traffic#bots).

**Admin → Property change history** lists two years of changes and who made them. You need the Editor role.[^7]
