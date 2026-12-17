---
title: Urchin
summary: Web analytics software that turned a web server's log files into reports. Google bought the company in 2005 and built Google Analytics from its hosted version.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/urchin/
  - https://analytics.googleblog.com/2012/01/end-of-era-for-urchin-software.html
  - https://analytics.googleblog.com/2008/04/graduation-day-for-website-optimizer.html
  - https://web.archive.org/web/20111005172132/http://www.google.com/urchin/faq.html
  - https://web.archive.org/web/20201108112338/https://urchin.biz/urchin-software-corp-89a1f5292999
  - https://googlepress.blogspot.com/2005/03/google-agrees-to-acquire-urchin_28.html
---

Urchin was a program you installed on a server. It read the log files that a web server writes for every request, and produced reports on visitors, pages, referrers and errors. Sales ended on [[fact:urchin#sales_end]] and Google no longer supports it.

It still matters for two reasons. [Google Analytics](doc:universal-analytics) began as Urchin's hosted service, and names that Urchin invented, above all the `utm_` campaign parameters, are [still in use](doc:urchin/history/what-survives).

## How it worked

1. The web server recorded each request in a log file.
2. Urchin read the log on a schedule and stored monthly totals in its own database.
3. You opened the reports in a browser. Urchin came with its own small web server to show them.

From version 4 (2002) you could also add a small script to your pages, the [UTM](doc:urchin/setup/tracking-module). It set a first-party cookie and requested a tiny image from your own server, so the visitor's ID landed in the same log file. Urchin combined both sources.

In 2004 the company added **Urchin On Demand**, which dropped the log files and collected data on Urchin's servers. That service became Google Analytics.

## Why people used it

- **Speed.** Founder Scott Crosby credits the Honda account to it: the previous tool could not finish a day's log within a day, and Urchin took about half an hour.
- **Price for hosts.** A hosting company could cover every customer for [one flat fee](doc:urchin/reference/licensing).
- **It saw what page scripts cannot.** Robots, downloads, images, bandwidth and 404 or 500 errors are all in the log.
- **Data stayed in-house.** That suited intranets and organizations that could not send data to a third party.
- **History could be rebuilt.** Old logs could be read for the first time, or again with different filters.

## What it cost you

- Someone had to look after the server, the log settings, the schedule, storage and upgrades.
- Without the page script, visitors were guessed from IP address and browser, which miscounts people behind shared or changing addresses.
- Reports were only as fresh as the last scheduled run.
- Each monthly table had a row limit. Past it, rows were merged into [Other](doc:urchin/setup/log-processing#table-limits).

## Where its users went

Google told them to move to Google Analytics. That replaced the marketing reports but not the log reports, and it sent the data to Google. Anyone who needed logs read in-house had to find another log analyser.
