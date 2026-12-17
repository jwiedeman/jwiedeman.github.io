---
title: Attribution and deduplication
summary: Criteo credits a sale by default if it follows a click within 30 days; custom reports offer click, view and combined windows, last-click via UTM parameters, and client attribution through the deduplication parameter.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.criteo.com/kb/guide/en/about-attribution-models-for-custom-reports-Vt7gYo86wi.md
  - https://help.criteo.com/kb/guide/en/conversion-events-reporting-Gu0uL606gZ.md
  - https://help.criteo.com/kb/guide/en/all-criteo-onetag-events-and-parameters-vZbzbEeY86.md
  - https://help.criteo.com/kb/guide/en/validating-criteo-onetag-for-transactions-KQ5L4jN9Py.md
  - https://help.criteo.com/kb/guide/en/new-third-party-attribution-report-qSFgzWoO92.md
order: 1
---

The default is **[[fact:criteo#default_attribution]]**: a sale counts if the person clicked a Criteo ad in the 30 days before buying. Custom reports in Commerce Growth can show other models.

## Windows

| Model | Counts a sale after |
|---|---|
| 30 days click (default) | A click in the past 30 days |
| 7 days click | A click in the past 7 days |
| 1 day click | A click in the past 24 hours |
| 1, 7, 14 or 30 days view | An ad view in that period, without a click |
| 30 days click + 1 day view | Either |
| 7 days click + 1 day view | Either |
| Last click | Criteo was the last click, judged from UTM parameters and the referrer |
| Client attribution | You told Criteo the sale was its own, in the sales tag |

Conversion Events (leads, add-to-cart and similar) support the click, view and combined windows, but not last click or client attribution.

## Stop counting sales other channels earned

Criteo sees only its own ads, so by default it can credit a sale that your analytics gives to search or email. Two settings close the gap:

- **Last click.** Tag Criteo's ad links with `utm_source`, `utm_medium`, `utm_campaign` and `utm_id`. Criteo then counts a sale only when its ad was the last click. If you connect Google Analytics to Commerce Growth, Criteo uses the UTM data the same way.
- **Client attribution.** Run your own attribution, then pass the result in the sales tag's `deduplication` parameter, saying whether the sale belongs to Criteo. Criteo uses it in reports and as an input to bidding.

In both cases, keep firing the sales tag for **every** order. Criteo uses unattributed sales too, for example to stop showing ads for products the person has just bought.

## Why Criteo and Google Analytics disagree

Google Analytics now uses data-driven attribution by default, as Criteo's guide points out. Criteo's default counts any sale within 30 days of a click, even if another channel was clicked later. Compare like with like: choose last click or client attribution in Criteo, or Criteo's Third Party Attribution report, which sets the two side by side when GA is connected.

## How far off is too far

Criteo's own guidance is that the sales it records should be within 20% of the sales your site records over the same period. Beyond that, test the sales tag on every payment method; providers such as PayPal may not return buyers to the confirmation page.
