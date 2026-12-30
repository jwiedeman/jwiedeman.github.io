---
title: Versions
summary: Every major Urchin release from the 1997 in-house log counter to 7.2 in 2012, with what changed and how well each date is known.
status: reviewed
checked: 2026-12-16
sources:
  - https://web.archive.org/web/20201108112338/https://urchin.biz/urchin-software-corp-89a1f5292999
  - https://web.archive.org/web/20010116142600/http://www.urchin.com/company/press05171999.html
  - https://web.archive.org/web/20000917204639/http://www.urchin.com/company/press04282000.html
  - https://web.archive.org/web/20010215010201/http://www.urchin.com/company/product_overview.html
  - https://web.archive.org/web/20020621165948/http://www.urchin.com/download/urchin4/relnotes.html
  - https://web.archive.org/web/20030812002926/http://www.urchin.com/download/urchin5/relnotes.html
  - https://web.archive.org/web/20040903045434/http://www.urchin.com/products/help_me_choose.html
  - https://web.archive.org/web/20080206081827/http://www.google.com/urchin/index.html
  - https://analytics.googleblog.com/2008/04/graduation-day-for-website-optimizer.html
  - https://analytics.googleblog.com/2009/02/urchin-65-is-now-available.html
  - url: https://analytics.googleblog.com/2010/09/urchin-7-64-bit-released.html
    quotes:
      - "Urchin 7 64-bit Released!"
      - "September 13, 2010"
      - "Advanced Segmentation"
      - "Event Tracking"
  - https://www.infoworld.com/article/2333318/google-urchin-analytics-software-lives-2.html
  - https://groups.google.com/g/urchin-help-6/c/Eft6fV9DCHo
  - https://web.archive.org/web/20111005172132/http://www.google.com/urchin/faq.html
  - https://support.google.com/urchin/answer/2591281
  - https://support.google.com/urchin/answer/2591303
  - https://en.wikipedia.org/wiki/Urchin_(software)
---

| Version | Date | Main changes |
|---|---|---|
| 1 | 1997; first paid order January 1998 | Began as a counter of bytes per hosted site, for billing. Gained referrers, page views, dates and logins |
| 2.0 | May 1999 | Free edition paid for by banner adverts (ASAP) and a paid edition without them (ISP) |
| 3.0 | In use by April 2000 | Reports for any date range, ten languages, logs from several servers |
| 4 | June 2002 | Administration in the browser, and the [UTM](doc:urchin/setup/tracking-module) page script |
| 5.0 | 1 August 2003 | Interactive charts, optional ecommerce module, robot and download reports, built-in address database |
| 5.5 to 5.7 | About December 2003 to late 2004 | Campaign tracking module and its refinements |
| 6 On Demand | 2004 | Hosted service from Urchin. The ancestor of Google Analytics |
| 6 | Closed beta from 16 October 2007, released 16 April 2008 | First major software release under Google. Modules bundled, settings in MySQL or PostgreSQL, `urchin.js` in place of `__utm.js` |
| 6.5 | 6 February 2009 | Automatic import of AdWords costs |
| 6.6 | Not confirmed | AdWords tools, data API, LDAP sign-in, Yahoo cost import. Licenses with an expiry date |
| 7 | 13 September 2010 | 64-bit, parallel processing, new interface, event tracking, advanced segments[^11] |
| 7.2 | January 2012 | Last release, according to Wikipedia. We found no Google page to confirm it |

Two things cause confusion:

- **There were two products called Urchin 6.** The 2004 hosted service became Google Analytics. The software promised for late 2004 appeared under Google in 2008.
- **Dates for 5.5 to 5.7 are estimates** from when installers first appeared in the Internet Archive.

## Which Urchin 6 is on an invoice?

Look for the billing period before using the version number to date the installation. A monthly charge for **Urchin 6 On Demand** belongs to the hosted service. A server license for **Urchin 6** belongs to the later software release. Compare the [historical prices](doc:urchin/reference/licensing) if the invoice omits the product suffix.

## Upgrade notes

- Up to version 4, compressing a log after Urchin had read it could cause it to be read again.
- Version 5 shipped with OpenSSL 0.9.7. Its scheduler process was called `urchind`.
- When planning disk space, Google advised about 10 GB for every million page views a month.
- The tracking script has to match the server version. The combinations that work are in [Tracking module](doc:urchin/setup/tracking-module#versions).

## Platforms

Early versions ran on a wide range of Unix systems, including AIX, IRIX, Solaris, BSD and Linux, as well as Windows and Mac OS X, and on Cobalt server appliances. Version 6 dropped Mac OS X and Solaris and ran on Windows, Linux and FreeBSD.
