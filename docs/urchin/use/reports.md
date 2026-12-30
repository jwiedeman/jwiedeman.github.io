---
title: Reports
summary: What Urchin could tell you, including log-only reports on errors, robots and bandwidth, campaign and order tracking, and the visitor history Google left out of Google Analytics.
status: reviewed
checked: 2026-12-16
sources:
  - https://web.archive.org/web/20030805040953/http://www.urchin.com/products/feature_list_master.html
  - https://web.archive.org/web/19990913041402/http://www.urchin.com/html/about/overview.html
  - https://web.archive.org/web/20040903045101/http://www.urchin.com/products/features.html
  - https://web.archive.org/web/20101004191914/http://www.google.com/urchin/features.html
  - https://web.archive.org/web/20111005172132/http://www.google.com/urchin/faq.html
  - https://web.archive.org/web/20031008170138/http://www.urchin.com/products/modules_ecommerce.html
  - https://rustybrick.com/seo_articles_8.php
  - https://brianclifton.com/blog/2010/01/29/what-is-urchin-6/
  - https://support.google.com/urchin/answer/2633576
  - https://support.google.com/urchin/answer/2635229
  - https://support.google.com/urchin/answer/2591281
  - https://support.google.com/urchin/answer/2591303
  - https://web.archive.org/web/20201108112338/https://urchin.biz/urchin-software-corp-89a1f5292999
  - url: https://analytics.googleblog.com/2010/09/urchin-7-64-bit-released.html
    quotes:
      - "Advanced Segmentation"
      - "Event Tracking"
      - "Permalinks"
      - "API v. 2"
---

## Urchin 2 (1999)

Three reports, usually rebuilt each night:

- **Site report** for each website: hits, page views, visitors, referrers, search keywords, browsers, entry and exit pages.
- **Server report** ranking every site on the machine by traffic and bandwidth, which hosts could use for billing.
- **Email report**, a weekly summary with an up or down arrow.

## Urchin 5 (2003)

| Group | Examples |
|---|---|
| Traffic | Sessions, page views, hits, bytes |
| Visitors and sessions | Unique visitors, loyalty, session frequency |
| Pages and files | Requested pages, downloads, file types, posted forms, status codes and errors |
| Navigation | Entry and exit pages, click paths, time on page, session length |
| Referrals | Referrers, search terms, search engines, referral errors |
| Domains and users | Networks, countries, IP addresses, signed-in usernames |
| Browsers and robots | Browsers, platforms, crawlers |
| Client parameters | Screen size, colors, language, time zone. Needed the [UTM](doc:urchin/setup/tracking-module) |

Many lists could be ranked by sessions, hits or bytes. Hits and bytes come straight from the log.

## Why hits can rise while page views stay flat

Suppose a page adds four images. On 100 views, if each browser requests all four images from the logged server and the report includes those requests, the change adds 400 hits without adding a single page view. A cached image that never reaches the server contributes no log entry.

Compare the file types and paths responsible for the increase before attributing it to a campaign. If the extra requests are for missing images, check the status codes too.

## Campaigns

From Urchin 5.5 a visit could be described by five things: source, medium, term, content and campaign. You set them with [`utm_` parameters](doc:urchin/setup/tracking-module#versions) on links. The source was remembered for [[fact:urchin#campaign_timeout]], so a later purchase could be credited to the original click. Costs from Google and Overture adverts could be imported to show return on spending.

## Orders

The ecommerce module added revenue, transactions, products, and revenue by region, referrer and search term. In version 5 it compared the web log with the shopping cart's own log, a tab-separated file in a format called ELF2. Orders were matched to visits by cookie, or by IP address and browser. From version 6 the page script could also record orders, in the same way as Google Analytics.

## Urchin 6 and 7

- Version 6 added more goals (four per profile), funnel steps, location reports and cross-segmenting.
- It could show the history of one anonymous visitor: sessions, pages, browser and place. Google kept it out of Google Analytics on purpose, for privacy, according to Brian Clifton, who ran web analytics for Google in Europe.
- Version 7 added event tracking, advanced segments, links to a saved report and a second version of the data API.[^14]

## Exporting

Urchin 5 could export to text, Word and Excel. Urchin 6 kept only CSV and XML. A data API arrived in 6.6.
