---
title: "Missing data"
group: "When data is missing or wrong"
order: 3
summary: "The tag works when you test it, but totals are too low. How to size the gap, find which visitors are absent, and decide what can be recovered."
status: proven
checked: 2026-12-22
sources:
  - url: https://ppc.land/fewer-yeses-no-more-noes-eu-cookie-consent-falls-to-65-2/
    quotes:
      - "Built on 17.4 billion Google Analytics 4 events from visitors in the 27 member states"
      - "falling from 71.3% in January to 65.2% in September"
      - "refusals fell to 12.6% while unrecorded choices rose to 9.7%"
      - "The last two often come down to how the cookie banner and the tags are set up"
      - "They come from the traffic of websites that use TAGGRS"
      - "it can happen when a visitor ignores or closes the banner, leaves before making a choice, or when the banner does not load at all"
      - "not set, up 1.6 points from 3.6% to 5.2%"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference
    quotes:
      - "Events can be backdated up to 72 hours."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events
    quotes:
      - "accepts the event or user property but overrides its timestamp to 72 hours ago"
---

This page is for tracking that works in your own browser while the totals stay too low. If the event fails for you too, start with [events not firing](doc:concepts/tracking/events-not-firing).

Some loss is normal and permanent. The job is to learn its usual size, then find the part that is a fault.

## Size the gap

Compare against something that does not depend on the browser: orders in the shop, leads in the CRM, new accounts in the database. Do not use the server log's page views, which are full of [bots](doc:concepts/tracking/bot-traffic).

Match individual records, not totals. Export a month of order numbers from both sides and list the ones that analytics lacks. Totals can hide a loss behind [duplicates](doc:concepts/tracking/duplicate-events): 10% missing and 10% doubled looks perfect.

Then ask what the missing orders have in common. Split them by payment method, browser, device, country, page template and day.

| The missing records share | Look at |
|---|---|
| One payment method | Buyers who pay on another site and never return to the confirmation page |
| One start date | A release, a container version or a new banner. See [common tracking problems](doc:concepts/tracking/common-issues#compare-the-date-with-what-changed) |
| One country or region | A banner shown only there |
| Firefox, or technical audiences | [Ad blockers](doc:concepts/tracking/ad-blocker-impact) |
| One template, subdomain or language | A page without the tag |
| Phones and slow connections | A tag that loads late, after some people have left |
| Nothing | Refused consent, spread over everyone |

## Consent: a choice or a fault

In the EU this is often a large part. TAGGRS, which hosts server-side tagging, looked at 17.4 billion GA4 events from EU visitors on its customers' sites. The share with full consent fell from 71.3% in January 2026 to 65.2% in September, according to PPC Land.[^1] These are shares of events, not of visitors.

The detail is more useful than the headline. In September, 12.6% of events came from people who refused. Another 9.7% were denied by default with no choice recorded, and 5.2% carried no consent signal at all. TAGGRS says those last two groups often come from the way the banner and tags are set up.[^1]

A refusal is an answer, and nothing here should be used to get around it. The other two also include people who ignored the banner or left before choosing,[^1] but they are worth checking: does the banner appear on every template, does it pass the answer on, and is the answer remembered on the next page? See [cookie consent](doc:concepts/consent-and-privacy/cookie-consent) and [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2).

## Pages without the tag

Crawl the site with a tool that runs JavaScript and list the pages that never request the tag. Include what a crawler misses: checkout, account pages, error pages, landing pages from another builder, the help center on its own subdomain. If someone lands on a page without a tag, the visit seems to start on the second page, and the campaign that brought them is lost.

## Hidden, not lost

Sometimes the data arrived and the report leaves it out or estimates it. Look for sampling, privacy thresholds, a forgotten report filter and processing delay. For GA4, see [why the numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ).

## What you can get back

Very little. A tag cannot collect yesterday's visits, so fix the leak before you analyze it.

Conversions are the exception, because your own systems recorded them. Many tools accept them from a server, within a time limit. GA4 takes events [backdated up to 72 hours](doc:google-analytics/setup/measurement-protocol#time-limits).[^2] By default it accepts older ones too, but stamps them as 72 hours old,[^3] which puts last month's orders on the wrong day.

Sending every order from the server is a lasting cure for unfinished payment returns. If the browser keeps sending as well, give both copies [the same ID](doc:concepts/tracking/duplicate-events#which-tools-remove-repeats). Apply the visitor's consent choice on that route too.

Mark the gap in your reports with its dates and cause, or someone will read it as a bad month.
