---
title: Log processing
summary: How Urchin turned log files into reports, from the log format it needed to the ways it recognized a visitor and the limits on its tables.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/urchin/answer/2628253
  - https://support.google.com/urchin/answer/28325
  - https://support.google.com/urchin/answer/2628220
  - https://support.google.com/urchin/answer/2628213
  - https://support.google.com/urchin/answer/2624317
  - https://support.google.com/urchin/answer/2591281
  - https://support.google.com/urchin/answer/2635229
  - https://web.archive.org/web/20030812002926/http://www.urchin.com/download/urchin5/relnotes.html
  - https://web.archive.org/web/20111005172132/http://www.google.com/urchin/faq.html
  - https://web.archive.org/web/20031008171234/http://www.urchin.com/products/modules_lb.html
order: 1
---

Two settings decided what you got: what the web server wrote in its log, and how Urchin recognized a visitor.

A **log source** was a path to one log or a set of logs. A **profile** was one set of reports, usually for one website, with its log sources, filters and schedule.

## Log format

Urchin read Apache and IIS logs, and other formats if you described them. The default Apache format left out things it needed. This line recorded the referrer, browser and cookies:

```apache
LogFormat "%h %v %u %t \"%r\" %>s %b \"%{Referer}i\" \"%{User-Agent}i\" \"%{Cookie}i\"" urchin
CustomLog /var/log/httpd/example.log urchin
```

Leave out the referrer and there were no referral or search reports. Leave out the cookie and the [tracking module](doc:urchin/setup/tracking-module) could not work.

## Recognizing a visitor

A log line does not say who made the request. Urchin 4 offered four answers:

| Method | Identified a visitor by | Weakness |
|---|---|---|
| IP only | IP address | Everyone behind one proxy was one visitor. Kept for comparison with Urchin 3 |
| IP and browser | IP address plus user agent. The default | Still wrong when addresses were shared or changed |
| Session ID | An ID the site already put in the URL or a cookie | Counted sessions well, but could not recognize a returning visitor |
| UTM | A cookie set by Urchin's page script | Needed code on every page and cookies in the log |

A session ended after [[fact:urchin#session_timeout]] without activity.

Logs also miss pages the browser or a provider served from its cache, because the server never saw the request. Only the UTM method fixed that.

## Running it

- A built-in scheduler ran each profile. Reports did not change between runs.
- Urchin remembered what it had already read, so a growing log was not counted twice. Up to version 4, compressing a log after it had been read could cause it to be read again.
- Old logs were loaded by pointing a source at a folder with a wildcard.
- Reprocessing was manual. You switched off log tracking, cleared the day or month with the command-line tool `udb-sanitizer`, ran the profile on those logs, then switched tracking back on.
- A site spread over several servers wrote several logs for the same minutes. Urchin 5 merged them, with a paid module for each extra server. Version 6 included this.
- Ecommerce orders could come from a separate shopping cart log, in a tab-separated format called ELF2, and were matched to visits by cookie or by IP and browser.

## Table limits

Each month's reports were stored in tables with a maximum number of rows. Extra values were merged into one row named **Other**. On a large site that detail was lost unless you kept the logs.

| Version | Default rows per table per month | Maximum |
|---|---|---|
| 5 | 10,000 | Not confirmed |
| 6 (32-bit) | 100,000 | 500,000, or 2,000,000 from 6.5 through an experimental setting |
| 7 (64-bit) | Not confirmed | 10,000,000 |

Google's advice for planning disk space was about 10 GB for every million page views a month.
