---
title: Common problems
summary: Chartbeat faults by symptom, with cause and fix, from an empty dashboard and duplicate pages to missing sections and authors, sudden drops, and numbers that disagree with GA4.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/configuration-variables
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/single-page-apps
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/qa-web-integration
  - https://help.chartbeat.com/hc/en-us/articles/360020527453-Troubleshoot-Pageview-uniques-discrepancies
  - https://help.chartbeat.com/hc/en-us/articles/360018177873-Troubleshoot-Duplicate-articles-or-landing-pages-appearing-in-Top-Pages
  - https://help.chartbeat.com/hc/en-us/articles/1260801576430
  - https://help.chartbeat.com/hc/en-us/articles/210258697-Understanding-the-difference-between-concurrents-and-pageviews
---

## No data in the dashboard

| Cause | Fix |
|---|---|
| `domain` does not match a site in your account | Use the site ID exactly as Chartbeat lists it, usually without `www.` |
| Wrong or missing `uid` | Ask Chartbeat for your organization's account ID |
| The site has not been added to your account | Only Chartbeat can add sites; ask support |
| Old script from Chartbeat's Akamai host | That host was retired in February 2021. Load `chartbeat.js` from `static.chartbeat.com` |
| Blocked by a consent tool or Content Security Policy | Allow `static.chartbeat.com` and `ping.chartbeat.net` (and `pong.chartbeat.net` if you use the EU proxy) |

## The same article appears several times

Different URLs for one page: tracking parameters, `m.` and `www.` hosts, AMP. Set `useCanonical` and `useCanonicalDomain` to `true` and make sure every version of the page has the same canonical link. If you have no canonical links, send a fixed `path`.

## Sections or authors are missing or wrong

The variables are empty, contain the `|` character, or exceed 10 values or 63 characters each. In single-page apps, a `virtualPage` call without `sections` or `authors` copies the previous page's values; pass `""` explicitly.

## Pageviews too high or too low in a single-page app

Too high: `virtualPage` is also called on the first page. Too low: it is never called. See [single-page apps](doc:chartbeat/setup/single-page-apps).

## Chartbeat and GA4 disagree

Some difference is normal; Chartbeat calls 5 to 10% expected and investigates above about 15%. Reasons:

- Chartbeat counts a pageview at its first ping and uniques by its `_cb` cookie; GA4 counts its own events and users.
- Loading Chartbeat late in the page misses short visits.
- Cookieless visitors count as pageviews but cannot be counted as unique.
- Bot filtering differs between tools.
- **Concurrents are not pageviews.** Concurrents are people on the page now; one long read is one concurrent across many minutes.

## Unique visitors dropped after a subdomain change

Since June 2022 cookies cover the root domain, so a reader on two subdomains is one visitor. Use `cookieDomain` if your subdomains are separate brands.

## Headline tests never start

The headline-testing part of the snippet must load in the page head, and readers need cookies. Without consent and in cookieless mode, testing does not run for those readers.
