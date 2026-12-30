---
title: Urchin
summary: Web analytics software that turned a web server's log files into reports. Google bought the company in 2005 and built Google Analytics from its hosted version.
status: proven
checked: 2026-12-30
sources:
  - url: https://en.wikipedia.org/wiki/Urchin_(software)
    quotes:
      - "Urchin analyzed web server log file content and displayed the traffic information on that website based upon the log data. Sales of Urchin products ended on March 28, 2012."
  - url: https://support.google.com/urchin/
    quotes:
      - "Urchin WebAnalytics Software is discontinued and is no longer supported."
  - url: https://support.google.com/urchin/answer/148341
    quotes:
      - "In 2004, when Urchin On Demand (UOD) was released"
      - "This hosted service (UOD) was the predecessor to Google Analytics."
  - url: https://support.google.com/urchin/answer/28666
    quotes:
      - "The UTM variables provide a way of tracking your referrals along the five dimensions of campaign tracking by attaching campaign data to your links."
  - url: https://groups.google.com/g/urchin-help-6/c/Eft6fV9DCHo
    quotes:
      - "It comes bundled with an Apache webserver binary for configuration and report delivery"
      - "system administrators will need to monitor log files, backup data and perform product updates"
      - "Site license for hosting companies costs: US $5000 per month per physical datacenter."
      - "Google Analytics, which is a hosted service by Google"
      - "your analytics data is housed internally and locally"
      - "It also allows tracking firewall-protected content such as a corporate intranet"
  - url: https://support.google.com/urchin/answer/2628213
    quotes:
      - "Certain circumstances may warrant re-processing of log data"
      - "incorrectly applied filters"
  - url: https://support.google.com/urchin/answer/28710
    quotes:
      - "The patent-pending Urchin Traffic Monitor (UTM), originally available in Urchin 4"
      - "The UTM Sensor sets unique identifiers and sends an additional request back to the same web server. This additional request is logged into the normal log file"
      - "uniquely identifies each visitor by using client-side \"1st party\" cookies"
  - url: https://ithistory.org/node/3757
    quotes:
      - "which had become fairly popular for its speed and efficiency at processing large web server log files"
  - url: https://rustybrick.com/seo_articles_8.php
    quotes:
      - "Another important report is your \"Status and Errors\" report."
      - "It summarizes which \"robots\" or \"spiders\" visit your site."
      - "ability to view a hits graph, bytes graph"
  - url: https://analytics.googleblog.com/2010/09/urchin-7-64-bit-released.html
    quotes:
      - "In other cases, company or agency policy may prohibit the use of hosted analytics."
  - url: https://support.google.com/urchin/answer/28325
    quotes:
      - "The default method, which requires no additional configuration, uses the IP address and user-agent (browser) information to determine unique visitors."
      - "Proxying hides the actual IP address of the visitor and can use one IP address to represent more than one web user."
  - url: https://support.google.com/urchin/answer/2624317
    quotes:
      - "the records beyond this limit are grouped into the last record"
  - url: https://analytics.googleblog.com/2012/01/end-of-era-for-urchin-software.html
    quotes:
      - "We are encouraging Urchin users to migrate to Google Analytics"
      - "In early 2005, we were acquired by Google"
  - url: https://support.google.com/urchin/answer/2628220
    quotes:
      - "You can schedule the execution of the Profile, or click the Run Now button for immediate processing."
  - url: https://support.google.com/urchin/answer/2591281
    quotes:
      - "Profile databases now default to 100,000 records/month"
---

Urchin was a program you installed on a server. It read the log files that a web server writes for every request, and turned them into reports. Sales ended on [[fact:urchin#sales_end]][^1] and Google no longer supports it.[^2]

It still matters for two reasons. [Google Analytics](doc:universal-analytics) grew out of Urchin's hosted service,[^3] and the `utm_` campaign parameters that Urchin had its customers add to links[^4] are [still in use](doc:urchin/history/what-survives).

## How it worked

1. The web server recorded each request in a log file.
2. Urchin read the log when you told it to, or on a schedule,[^14] and kept the processed data in a database for each profile.[^15]
3. You opened the reports in a browser. Urchin came with its own copy of the Apache web server to show them.[^5]

From version 4 you could also add a small script to your pages, the [UTM](doc:urchin/setup/tracking-module). It set first-party cookies and sent one extra request to your own server, so the visitor's ID landed in the same log file. Urchin combined both sources.[^7]

In 2004 the company released **Urchin On Demand**, a hosted service. That was the predecessor of Google Analytics.[^3] Google bought the company in early 2005.[^13]

## Why people used it

- **Speed.** It became popular for how fast it got through large log files.[^8] Co-founder Scott Crosby tells a [story about Honda](doc:urchin/history/company) to show it.
- **Price for hosts.** A hosting company could cover a whole data center for [one flat fee](doc:urchin/reference/licensing).[^5]
- **It saw what page scripts do not.** Error codes, robots and bytes sent were all in the log.[^9]
- **Data stayed in-house.** That suited intranets[^5] and organizations whose policy ruled out hosted analytics.[^10]
- **History could be rebuilt.** You could correct a filter and process old logs again.[^6]

## What it cost you

- Someone had to look after the server, the logs, backups and updates.[^5]
- Without the page script, visitors were guessed from IP address and browser, which miscounts people behind shared or changing addresses.[^11]
- Reports were only as fresh as the last run.
- Each monthly table had a row limit. Past it, rows were merged into [Other](doc:urchin/setup/log-processing#table-limits).[^12]

## Where its users went

Google told them to move to Google Analytics.[^13] That was a service hosted by Google,[^5] so the data left the building, and a page script does not see everything a server log records. Anyone who needed logs read in-house had to find another log analyzer.
