---
title: Matomo
summary: Open-source web analytics, called Piwik until 2018, that you run on your own server for free or rent as Matomo Cloud; it keeps every raw visit and never samples reports.
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/about/
  - https://matomo.org/pricing/
  - https://matomo.org/changelog/matomo-6-0-0/
  - https://matomo.org/faq/new-to-piwik/what-is-the-difference-between-raw-data-and-report-data/
  - https://matomo.org/privacy-policy/
  - https://github.com/matomo-org/matomo
---

Matomo is a web analytics application in the same family as Google Analytics: a JavaScript tag records page views, events, goals and orders, and a dashboard reports on traffic sources, content and conversions. The difference is where it runs. The code is GPL-licensed PHP and MySQL that anyone can install, and the company behind it, InnoCraft in New Zealand, also sells a hosted version, Matomo Cloud. Either way, you hold the raw data. The current release is [[fact:matomo#latest_version]].

## How it works

1. You add a **website** (Matomo calls it a measurable) and get a numeric **site ID**.
2. A tag on every page loads `matomo.js` and sends hits to `matomo.php` on your Matomo server. By default it sets first-party `_pk_` cookies, including a visitor ID kept for [[fact:matomo#visitor_cookie]].
3. Each hit is written to **raw log tables**: one row per visit, one per action, one per conversion. You can see these as they arrive in the Visits Log.
4. A process called **archiving** turns the raw rows into **reports** for each day, week, month and year. Almost every table you look at is report data. If archiving has not run, reports show zero even though raw data exists.

Because reports are built from all raw rows, Matomo does not sample. The cost is that archiving takes server time, and a self-hosted instance needs a scheduled job to do it; see [self-hosting](doc:matomo/setup/self-host).

## Cloud or On-Premise

| | Matomo Cloud | Matomo On-Premise |
|---|---|---|
| Who runs it | InnoCraft, in [[fact:matomo#cloud_data_location]] | You |
| Price | From [[fact:matomo#cloud_entry_price]], rising with traffic | Free; paid plugins and bundles optional |
| Premium features (funnels, heatmaps, custom reports, and so on) | Included | Bought separately or in a bundle |
| Raw data kept | [[fact:matomo#cloud_raw_retention]] on standard plans | As long as you choose |
| Server settings in `config.ini.php` | Not available | Full control |

Prices and plan limits are on [Plans and pricing](doc:matomo/admin/plans). You can move data from one to the other in either direction, according to Matomo's pricing FAQ.

## Who it suits

- Organizations that must keep analytics data on their own servers or in the EU, such as public bodies, health and finance.
- Sites that want full visit-level data, a visitor log and exports without sampling or a data warehouse.
- Teams that want to replace Google Analytics with something that has the same breadth: goals, ecommerce, segments, campaigns, a tag manager, and an API.
- Sites in France that want to rely on the CNIL exemption for consent-free audience measurement; Matomo has a [compliance mode](doc:matomo/setup/consent) for it.

## When to use something else

- **You want a dashboard with five numbers and no setup.** Matomo has dozens of reports and many settings. A small counter such as Plausible or Fathom is quicker to read.
- **You do not want to run a server, and the Cloud price is too high for your traffic.** Self-hosting is free in license terms but not in time: updates, backups, database growth and archiving jobs are yours.
- **You need product analytics.** Retention by cohort, feature usage per account and long event funnels are easier in tools built for them.
- **Your traffic is very large and you self-host.** Matomo stores raw logs in MySQL or MariaDB. At tens of millions of hits a month you need tuned databases, queued tracking and careful archiving.
- **You buy Google Ads and rely on its bidding.** Matomo does not feed audiences or conversions back into ad platforms the way Google Analytics does.

## Words you will meet

| Word | Meaning |
|---|---|
| Website or measurable | One site or app, with its own site ID |
| Action | A page view, download, outlink, site search or event |
| Visit | Actions by one visitor with no gap longer than [[fact:matomo#session_timeout]] |
| Goal | A conversion you define, by URL match or by code |
| Segment | A filter applied to reports; new segments are processed by archiving |
| Archiving | Turning raw data into reports |
| Super User | The account that can change everything, including plugins and other users |

Start with [installing the tracking code](doc:matomo/setup/install).
