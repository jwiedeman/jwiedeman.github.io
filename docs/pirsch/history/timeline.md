---
title: Timeline
summary: "Pirsch began in June 2020 as an open-source Go library by Marvin Blum, went online as a hosted service in December 2020, reached 1.0 in March 2021 and had its core rewritten in November 2026."
status: proven
checked: 2026-12-22
sources:
  - url: https://pirsch.io/about-us
    quotes:
      - "© 2026 Emvi Software GmbH"
      - "Emvi was initially founded in 2019 for our first product also called Emvi by Marvin Blum and Daniel Schramm."
  - url: https://marvinblum.de/blog/server-side-tracking-without-cookies-in-go-OxdzmGZ1Bl
    quotes:
      - "Published on 22. June 2020"
      - "This post is about my solution called Pirsch, an open-source Go library"
  - url: https://pirsch.io/blog/introduction/
    quotes:
      - "as Emvi didn't meet our expectations"
      - "the User-Agent header, the current date, and a salt"
      - "we decided to switch focus and make a product out of it in October last year"
      - "June 4, 2021"
  - url: https://pirsch.io/blog/introducing-pirsch-analytics-2.0/
    quotes:
      - "July 8, 2023"
      - "Pirsch slowly came to life on December 5, 2020 and 11 days later we started the first launch on ProductHunt."
      - "Pirsch reached 1.0 on March 16, 2021"
      - "Today we are releasing Pirsch Analytics 2.0."
      - "we have introduced a limit of 50 websites in the smaller Standard tier"
      - "we have decided to introduce a second pricing tier called Pirsch Plus"
  - url: https://docs.pirsch.io/changelog
    quotes:
      - "Release: 2021-03-12 added payments"
      - "Release: 2021-09-07 changed session time from 15 to 30 minutes"
      - "2.3.0 ​ Release: 2024-04-11"
      - "Release: 2024-07-09 added funnels"
      - "Release: 2025-04-12 renamed organizations to teams"
      - "This major update is a rewrite of the entire core."
      - "3.0.0 ​ Release: 2026-11-21"
      - "added new ingestion system added new reporting system"
      - "added salt rotation for fingerprinting"
  - url: https://docs.pirsch.io/get-started/troubleshooting
    quotes:
      - "Since Pirsch version 2.3 there is only one consolidated script (pa.js)."
  - url: https://docs.pirsch.io/api-sdks/api-guide
    quotes:
      - "Please refer to API version 1"
      - "will most likely be released at the end of 2026"
  - url: https://github.com/pirsch-analytics/pirsch
    quotes:
      - "AGPL-3.0 license"
      - "we only accept pull requests if you transfer the ownership of your contribution to us"
---

| Date | Event |
|---|---|
| 2019 | Marvin Blum and Daniel Schramm found the company behind Pirsch for an earlier product, Emvi[^1] |
| June 22, 2020 | Blum presents Pirsch, a Go library that counts visitors on the server without cookies, on his blog[^2] |
| October 2020 | Emvi has not met expectations, and the two decide to turn the library into a product[^3] |
| December 5, 2020 | The hosted service comes to life; the Product Hunt launch follows 11 days later[^4] |
| March 2021 | Version 1.0. The changelog dates it March 12, which added payments;[^5] a later company post says March 16[^4] |
| September 7, 2021 | Sessions time out after 30 minutes instead of 15[^5] |
| July 8, 2023 | Version 2.0 with custom domains, themes and organizations. A second tier, Plus, appears, and Standard is limited to 50 websites for new customers[^4] |
| April 11, 2024 | Version 2.3.[^5] One script, `pa.js`, replaces the separate ones for page views, events and sessions[^6] |
| July 9, 2024 | Funnels[^5] |
| April 12, 2025 | Organizations are renamed Teams[^5] |
| November 21, 2026 | Version 3.0, a rewrite of the entire core[^5] |
| December 3, 2026 | Salt rotation is added to the visitor hash.[^5] In 2021 the company described the hash as using the current date and a salt[^3] |

Version 2 of the API was announced for the end of 2026. On December 22, 2026 its guide still called it work in progress and pointed to version 1.[^7]

## What changes break in your numbers

Two of these dates can explain a step in an old chart. The move to 30-minute sessions in September 2021 lowers the number of sessions for the same traffic. Version 3.0 came with a new system for collecting and reporting data,[^5] so check any comparison that spans November 2026 before you read it as a trend.

## Who owns it

Emvi Software GmbH.[^1] The Go library is under AGPL v3, and outside contributors must hand over ownership of their code because the company also sells a commercial service built on it.[^8]
