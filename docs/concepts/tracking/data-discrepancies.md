---
title: "Tools that disagree"
group: "When data is missing or wrong"
order: 5
summary: "Why two analytics tools on the same site report different visitors and visits, and how to tell a difference in rules from a broken tag."
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/target/using/integrate/a4t/understanding-expected-data-variances
    quotes:
      - "What variance is normal when Analytics is not used as the reporting source? 15-20% is normal, even with similar data sets."
      - "35-50% is possible with systems that count differently"
      - "As long as the differences and trends remain consistent, the data remains valuable and useful."
      - "If the differences and trends are inconsistent, it could mean that something is set up incorrectly."
      - "caused by visitors who exit the page before it fully loads"
  - url: https://experienceleague.adobe.com/en/docs/analytics/components/metrics/visits
    quotes:
      - "If more than 30 minutes lapse between hits, a new visit begins."
      - "for more than 12 hours, a new visit automatically starts"
      - "a new visit is counted after 2500 image requests"
      - "more than 100 hits that occur in the first 100 seconds of the visit, the visit automatically ends"
      - "you would see a visit attributed to both Monday and Tuesday. However, the total visit metric is deduplicated"
  - url: https://matomo.org/faq/general/faq_36/
    quotes:
      - "A visitor performs an action more than 30 minutes after their last tracked interaction."
      - "A visitor arrives through a new campaign source, including updated campaign parameters or advertising click IDs."
      - "If a visitor remains active across midnight, Matomo records a new visit for the new day"
  - url: https://plausible.io/docs/metrics-definitions
    quotes:
      - "ends when no action is taken for 30 minutes"
      - "If a person visits from multiple devices or on multiple days, they are counted as separate visitors."
  - url: https://plausible.io/data-policy
    quotes:
      - "hash(daily_salt + website_domain + ip_address + user_agent)"
      - "The salt is rotated and deleted every 24 hours."
  - url: https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
    quotes:
      - "In Universal Analytics, sessions would reset at midnight."
      - "the primary user metric used for reporting in GA4 is Active Users"
      - "At 95% confidence interval, the precision might be ±1.63% for session count."
  - url: https://experienceleague.adobe.com/en/docs/analytics/admin/admin-tools/manage-report-suites/edit-report-suite/report-suite-general/general-acct-settings-admin
    quotes:
      - "Determines the date and time associated with your report data."
      - "Changing the time zone for a live report suite creates either a spike or gap in report data."
---

Two analytics tools on one site will not agree, because each has its own rules for what a visit and a visitor are. The useful question is whether the gap is steady. Comparing two of its own products that count separately, Adobe calls a 15 to 20% difference normal even with similar data, and 35 to 50% possible when the systems count differently. Consistent differences leave the data usable; inconsistent ones can mean something is set up wrong.[^1]

This page is about visits and visitors. For sales and leads that differ between an ad platform and analytics, see [conversion counts that differ](doc:concepts/tracking/conversion-mismatch).

## Compare page views first

Page views have the fewest rules, so they show whether both tags are collecting the same traffic. Pick one page and one full day that is at least three days old, with both tools set to the same time zone.

- **Page views differ a lot.** The problem is collection. One tag may be missing from a template, fire twice, wait for a different consent choice, or be [blocked](doc:concepts/tracking/ad-blocker-impact) more often than the other. Position matters too: a tag that loads late misses visitors who leave before the page finishes loading.[^1]
- **Page views agree but visits or visitors do not.** The tags are fine. The tools define the words differently.

Then repeat the check for one browser at a time. A gap that sits mostly in Safari or Firefox points to [tracking protection](doc:concepts/tracking/cross-browser-testing), not to your setup.

## Rules that split a visit

All three tools below end a visit after 30 minutes without activity by default. The differences are in the other rules.

| | Adobe Analytics[^2] | Matomo[^3] | Plausible[^4] |
|---|---|---|---|
| Inactivity | 30 minutes | 30 minutes | 30 minutes |
| Midnight | Same visit. It shows under both days but once in the total | New visit | Not stated |
| New campaign link during a visit | Not among its rules for ending a visit | New visit | Not stated |
| Other limits | 12 hours of activity, 2,500 hits, or 100 hits in the first 100 seconds | None listed | None listed |

Google Analytics changed sides on midnight: Universal Analytics reset sessions then and GA4 does not. Adding up GA4's daily sessions therefore counts a session that crosses midnight twice.[^6]

A site with much late-evening traffic, or one that puts campaign tags on its own internal links, will see Matomo report more visits than Adobe from identical page views.

## Rules that split a visitor

Tools that store an ID in a cookie can recognize a returning browser. Plausible stores none. Someone who comes back on another day is a new visitor by design,[^4] because the identifier is a hash with a salt that is deleted every 24 hours.[^5] Compare such a tool with a cookie-based one on a single day only. Over a month its visitor count will be far higher, and nothing is broken.

GA4 has two traps of its own. "Users" in its reports usually means active users, not everyone who sent an event, and its user and session counts are estimates. Google says the error on a session count might be ±1.63%, at 95% confidence.[^6] [Why the numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ) covers gaps inside GA4 itself.

## Time zones

A tool assigns each hit to a day using its own report time zone. If the two settings differ, daily figures differ even when the monthly totals nearly match. Check this before anything else that takes effort. Do not fix it casually on a live property: in Adobe Analytics, changing the zone leaves a spike or a gap in the data.[^7]

## Record the normal gap

Once the causes are known, choose one tool as the reference for each number and write the usual ratio down, such as "Matomo shows 1.15 visits for each Adobe visit". Check it weekly. A ratio that jumps on the day of a release is one of the cheapest warnings of a broken tag, and it needs no knowledge of which tool is right.

If you are replacing one tool with another, run both for at least a month to get that ratio. Do not join the old and new series into one line without marking the change.
