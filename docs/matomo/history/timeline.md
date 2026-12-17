---
title: Timeline
summary: Matomo began as Piwik in 2007, was renamed Matomo in January 2018, gained a tag manager in 2018, and reached version 6 in November 2026; InnoCraft, founded by its creators, sells Cloud and premium plugins.
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/about/
  - https://matomo.org/blog/2018/01/piwik-is-now-matomo/
  - https://matomo.org/blog/2014/10/cnil-recommends-piwik-analytics-tool-no-cookie-consent
  - https://matomo.org/blog/2018/12/matomo-tag-manager-out-of-beta-now-available/
  - https://matomo.org/blog/2021/10/matomo-exempt-from-tracking-consent-in-france/
  - https://matomo.org/blog/2026/04/gpdr-cnil-compliance-single-click-feature-new/
  - https://matomo.org/changelog/matomo-6-0-0/
  - https://matomo.org/privacy-policy/
  - https://github.com/matomo-org/matomo/releases
order: 1
---

| Date | Event |
|---|---|
| 2007 | Matthieu Aubry and friends start Piwik, an open-source alternative to Google Analytics |
| October 2014 | France's CNIL names Piwik as an analytics tool that can be set up without cookie consent |
| December 2016 | Piwik 3.0 |
| January 9, 2018 | Piwik is renamed Matomo. piwik.org redirects to matomo.org. InnoCraft remains the company offering professional services |
| June 2018 | Matomo Tag Manager released as a beta |
| December 2018 | Tag Manager leaves beta and ships inside Matomo 3.7.0 |
| November 23, 2020 | Matomo 4.0 |
| October 2021 | Matomo publishes its configuration for the CNIL consent exemption |
| December 19, 2023 | Matomo 5.0 |
| April 2026 | One-click CNIL compliance mode under Privacy → Compliance |
| November 23, 2026 | Matomo 6.0: PHP 8.1 and MySQL 8.0 or MariaDB 10.6 required, spam and bot filtering built in and on by default, read-only API tokens, new per-page time-on-page table |
| December 16, 2026 | Matomo 6.0.1, the current release at the time of writing; 5.14.4 released the day before for those still on 5 |

## The name change

Matomo's announcement gave two reasons: ten years in, the team wanted a refreshed brand, and the name Piwik was shared with other businesses. The name is said to mean "honesty" or "decent" in Japanese. Nothing technical changed. The files kept working under both names, and current releases still ship `piwik.js` and `piwik.php` alongside `matomo.js` and `matomo.php`, so tracking code written in the Piwik years keeps working. Code and settings still contain the old name in places, such as `piwik.js` in the source tree and the `_pk_` cookie prefix.

## Who owns it

The software is a community project under the GPL v3, with its code at github.com/matomo-org. InnoCraft Limited, a New Zealand company in Wellington established by Matomo's creators, sells Matomo Cloud, premium plugins and support, and is the business named in matomo.org's privacy policy.
