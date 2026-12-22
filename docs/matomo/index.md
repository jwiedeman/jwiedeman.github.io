---
title: Matomo
summary: Open-source web analytics, called Piwik until 2018, that you run on your own server for free or rent as Matomo Cloud. You hold the raw visit data and reports are not sampled.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/README.md
    quotes:
      - 'Matomo is released under the GPL v3 (or later) license'
      - 'Upload Matomo to your webserver'
  - url: https://matomo.org/privacy-policy/
    quotes:
      - 'a New Zealand registered company (NZBN 6106769), established by the creators of Matomo Analytics'
  - url: https://matomo.org/changelog/matomo-6-0-1/
    quotes:
      - 'Matomo 6.0.1'
      - 'December 16, 2026'
  - url: https://matomo.org/faq/general/faq_146/
    quotes:
      - 'the default Matomo tracking JavaScript code creates first-party cookies with a default expiration'
      - '_pk_id Stores a unique visitor ID. Cookie First-party website analytics 13 months'
  - url: https://matomo.org/faq/new-to-piwik/what-is-the-difference-between-raw-data-and-report-data/
    quotes:
      - 'Raw data arrives constantly and is available immediately.'
      - 'The action of turning raw data into the other kind of data (report data) is called archiving.'
      - 'It does not exist until archiving runs.'
      - 'the tables prefixed by **matomo_log_ **are raw data'
  - url: https://matomo.org/pricing/
    quotes:
      - 'No data sampling'
      - 'the data is stored in Frankfurt, Germany'
      - 'Matomo Cloud plans already include access to Matomo features as part of the hosted subscription'
      - 'Premium plugins can still be purchased separately for Matomo On-Premise.'
      - 'Raw data retention 24 months'
      - 'Can I move between Cloud-hosted and On-Premise at any time? Yes!'
      - 'or give you an export from your data on the Cloud so you can use it On-Premise'
      - 'Cloud pricing increases with traffic tiers.'
      - 'Unlimited users and hits'
  - url: https://matomo.org/docs/setup-auto-archiving/
    quotes:
      - 'you should set up a script that will execute every hour'
      - 'If you are on the Matomo Cloud, this is automatically taken care of for you as well.'
      - 'Your Matomo database size will grow over time, this is normal.'
  - url: https://matomo.org/faq/general/configure-data-retention/
    quotes:
      - 'you can choose to keep both types of data indefinitely'
  - url: https://matomo.org/faq/cloud/default-row-limits-for-matomo-cloud-reports/
    quotes:
      - 'Matomo Cloud applies a managed configuration with enforced default limits that cannot be changed directly by users.'
  - url: https://matomo.org/blog/2026/04/gpdr-cnil-compliance-single-click-feature-new/
    quotes:
      - 'apply supported settings in one click, and see clearly what still needs your attention'
  - url: https://plugins.matomo.org/AdvertisingConversionExport
    quotes:
      - 'Supporting exports for Google Ads, Microsoft Advertising, Yandex Ads'
      - 'The plugin doesn''t support export of click ids for Facebook'
  - url: https://developer.matomo.org/api-reference/tracking-api
    quotes:
      - 'Queued Tracking can scale your large traffic Matomo service by queuing tracking requests in Redis or Mysql'
      - 'The ID of the website we''re tracking a visit/action for.'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/SitesManager/lang/en.json
    quotes:
      - 'A measurable is any website, app, or online system you want to track and analyse.'
  - url: https://developer.matomo.org/api-reference/api
    quotes:
      - 'Number of Visits (30 min of inactivity considered a new visit)'
      - 'Number of actions (page views, internal site searches, outlinks and downloads)'
  - url: https://matomo.org/faq/general/faq_35/
    quotes:
      - 'Superusers are the only users that can perform all administrative tasks'
  - url: https://matomo.org/matomo-cloud-terms-of-service/
    quotes:
      - 'By using the Matomo Analytics Cloud (“Service”) provided by InnoCraft Limited, a New Zealand company'
  - url: https://matomo.org/blog/2018/01/piwik-is-now-matomo/
    quotes:
      - 'January 9, 2018'
      - 'Piwik, the community project, will now become Matomo'
  - url: https://matomo.org/faq/how-to/faq_54/
    quotes:
      - 'You can add or update the relevant settings under the [General] section of config/config.ini.php'
---

Matomo is a web analytics application in the same family as Google Analytics. A JavaScript tag records page views, events, goals and orders, and a dashboard reports on them. The difference is where it runs: the code is GPL-licensed and you can put it on your own web server.[^1] InnoCraft, the New Zealand company set up by Matomo's creators,[^2] also sells a hosted version, Matomo Cloud.[^16] It was called Piwik until January 2018.[^17] The current release is [[fact:matomo#latest_version]].[^3]

## How it works

1. You add a **website** and get a numeric **site ID**. Matomo's general word for a site, app or other tracked system is a *measurable*.[^13]
2. A tag on every page sends hits to `matomo.php` on your Matomo server, each carrying the site ID.[^12] By default it sets first-party `_pk_` cookies, including a visitor ID kept for [[fact:matomo#visitor_cookie]].[^4]
3. Each hit is written to **raw data** tables, whose names start with `matomo_log_`. You can see it at once in the Visits Log.[^5]
4. A process called **archiving** turns raw data into **reports**. Almost every table you look at is report data, and it does not exist until archiving has run, so a report can show zero while raw data is waiting.[^5]

Matomo does not sample.[^6] The cost is server time: a self-hosted instance with real traffic needs an hourly job to build its reports, which Cloud runs for you.[^7] See [self-hosting](doc:matomo/setup/self-host). Large reports are still [cut off after a number of rows](doc:matomo/reference/limits).

## Cloud or On-Premise

| | Matomo Cloud | Matomo On-Premise |
|---|---|---|
| Who runs it | InnoCraft,[^16] in [[fact:matomo#cloud_data_location]][^6] | You |
| Price | By monthly hits[^6] | Free; paid plugins optional[^6] |
| Premium features (funnels, heatmaps, custom reports and so on) | Included[^6] | Bought one by one or in a bundle[^6] |
| Raw data kept | [[fact:matomo#cloud_raw_retention]] on the Business plan[^6] | As long as you choose[^8] |
| Report row limits | Managed by Matomo; ask support to change them[^9] | Yours to set in `config.ini.php`[^18] |

Prices and plan limits are on [Plans and pricing](doc:matomo/admin/plans). You can switch later: Matomo imports On-Premise data into Cloud, or gives you an export of your Cloud data.[^6]

## Who it suits

- Organizations that must keep analytics data on their own servers or in the EU.
- Sites that want full visit-level data and exports without sampling or a data warehouse.
- Sites in France that want to rely on the CNIL exemption for audience measurement without consent. Matomo has a [compliance mode](doc:matomo/setup/consent) that applies the settings it can and lists what is left.[^10]

## When to use something else

- **You want five numbers and no setup.** Matomo has dozens of reports and many settings. A small counter such as Plausible or Fathom is quicker to read.
- **You do not want to run a server, and Cloud costs too much for your traffic.** Self-hosting is free in license terms but not in time: updates, backups, a database that keeps growing[^7] and archiving jobs are yours.
- **Your traffic is very large and you self-host.** Expect to tune the database and archiving. Matomo's Queued Tracking plugin puts hits in Redis or MySQL first, to survive peaks.[^12]
- **You depend on ad platform bidding.** Sending conversions to Google Ads, Microsoft Advertising or Yandex takes a paid plugin on On-Premise, Advertising Conversion Export, which Cloud includes.[^6] It works from click IDs and does not support Facebook's.[^11]

## Words you will meet

| Word | Meaning |
|---|---|
| Action | A page view, internal search, outlink or download[^14] |
| Visit | Actions by one visitor, ended by [[fact:matomo#session_timeout]] of inactivity[^14] |
| Goal | A conversion you define |
| Segment | A filter applied to reports |
| Archiving | Turning raw data into reports[^5] |
| Super User | The only role that can do everything, including adding websites, users and plugins[^15] |

Start with [installing the tracking code](doc:matomo/setup/install).
