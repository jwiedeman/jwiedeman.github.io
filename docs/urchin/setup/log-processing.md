---
title: Log processing
summary: How Urchin turned log files into reports, from the log format it needed to the ways it recognized a visitor and the limits on its tables.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/urchin/answer/2628220
    quotes:
      - "First, add a Log Source to the system."
      - "associate this log file with a Profile"
      - "Simply specify a directory and a partial filename and/or wildcard (including regular expressions)"
      - "You may not use wildcards on remote HTTP and HTTPS log sources."
      - "Urchin is equipped with a log tracking capability that ensures only new hits are processed."
      - "You can schedule the execution of the Profile, or click the Run Now button for immediate processing."
  - url: https://support.google.com/urchin/answer/28367
    quotes:
      - "a Profile is a set of rules governing the processing of log files and the creation of reports for one website or parts thereof"
      - "generally speaking, there is a 1:1 ratio"
  - url: https://support.google.com/urchin/answer/2628253
    quotes:
      - "This article explains the process for the most common webservers, Apache and Microsoft IIS."
      - "For optimal reporting, Urchin requires a variation of the NCSA extended/combined format."
      - "For UTM-enabled websites:"
      - "\\\"%{User-Agent}i\\\" \\\"%{Cookie}i\\\"\" urchin"
      - "this minimal logging does not provide enough information for Referral and Browser reporting"
      - "To enable unique visitor reporting when using the Urchin Tracking Module (UTM), it is additionally required to enable cookie logging."
  - url: https://support.google.com/urchin/answer/2628362
    quotes:
      - "Urchin can process virtually any log file format."
      - "A custom log format is created by creating a format specification file"
  - url: https://support.google.com/urchin/answer/28325
    quotes:
      - "Urchin 4 has four different methods for identifying visitor traffic"
      - "The IP-Only method is provided for backward compatibility with Urchin 3."
      - "The default method, which requires no additional configuration, uses the IP address and user-agent (browser) information to determine unique visitors. A configurable 30-minute timeout"
      - "These session ids are typically located in the URI query or stored in a Cookie."
      - "still does not identify returning unique visitors"
      - "This has the effect of pages being delivered without the knowledge of the actual website."
      - "Defeats browser caching"
  - url: https://support.google.com/urchin/answer/28710
    quotes:
      - "the following line of code should be included in the beginning of each HTML page"
      - "it is required that both referral and cookie information is logged"
  - url: https://support.google.com/urchin/answer/2628213
    quotes:
      - "It is not possible to do the complete procedure exclusively from the Urchin web-based administrative GUI."
      - "edit the Profile and turn off Log Tracking under the Storage/DB tab"
      - "The log data should only contain hits for the date(s) that you are zeroing out the statistics for."
      - "Select option 5, Zero out one or more days."
      - "turn Log Tracking back on"
  - url: https://analytics.googleblog.com/2008/04/graduation-day-for-website-optimizer.html
    quotes:
      - "any number of load-balanced servers, and any number of log files"
      - "Urchin 5 users used to purchase each of these things separately"
  - url: https://support.google.com/urchin/answer/2624317
    quotes:
      - "If, for a month, the number of records in any table exceeds this limit, then the records beyond this limit are grouped into the last record (named 'Other')."
      - "DB Table Limit : <= 500,000 records"
      - "DB Table Limit : <= 10,000,000 records"
      - "Beginning with version 6.5, Urchin may support extended value for these settings"
      - "DB Table Limit : <= 2,000,000 records"
  - url: https://support.google.com/urchin/answer/2591281
    quotes:
      - "Monthly table record limit increased from default of 10,000 to 100,000 records"
  - url: https://support.google.com/urchin/answer/28509
    quotes:
      - "it can only be raised to a maximum of 60,000 records from the web-based Urchin admin interface"
      - "there is a hard-coded limit of 500,000 records"
order: 1
---

Two settings decided what you got: what the web server wrote in its log, and how Urchin recognized a visitor.

A **log source** pointed at one log file or a set of them, and was attached to a profile.[^1] A **profile** was the set of rules behind one set of reports, usually for one website.[^2]

## Log format

Urchin read Apache and IIS logs,[^3] and almost any other format if you wrote a file that described it.[^4] The common Apache formats left out things it needed. This format, from Google's instructions, recorded the referrer, browser and cookies:[^3]

```apache
LogFormat "%h %v %u %t \"%r\" %>s %b \"%{Referer}i\" \"%{User-Agent}i\" \"%{Cookie}i\"" urchin
CustomLog /var/log/httpd/example.log urchin
```

Without the referrer and user agent there were no referral or browser reports. Without the cookie the [tracking module](doc:urchin/setup/tracking-module) could not identify visitors.[^3]

## Recognizing a visitor

A log line does not say who made the request. Urchin 4 offered four answers:[^5]

| Method | Identified a visitor by | Weakness |
|---|---|---|
| IP only | IP address | Everyone behind one proxy was one visitor. Kept for comparison with Urchin 3 |
| IP and browser | IP address plus user agent. The default | Still wrong when addresses were shared or changed |
| Session ID | An ID the site already put in the URL or a cookie | Counted sessions well, but could not recognize a returning visitor |
| UTM | A cookie set by Urchin's page script | Needed code on every page and cookies in the log[^6] |

With the default method, a session ended after [[fact:urchin#session_timeout]] without activity, and you could change that.[^5]

Logs also miss pages that the browser or an internet provider served from its cache, because the server never saw the request. Only the UTM method got around the browser's cache.[^5]

## Running it

- Each profile ran on a schedule or when you pressed **Run Now**.[^1]
- Urchin remembered what it had already read, so a growing log was not counted twice.[^1] An [early version could be fooled](doc:urchin/reference/versions#upgrade-notes) by compressing a log.
- Old logs were loaded by pointing a source at a folder with a wildcard. That did not work for logs fetched over HTTP or HTTPS.[^1]
- Reprocessing was manual and needed a command line. You switched off log tracking, pointed the profile at logs for only the dates in question, cleared the day or month with `udb-sanitizer`, ran the profile, then switched tracking back on.[^7]
- A site spread over several servers wrote several logs for the same minutes. Reading them together was a paid extra in Urchin 5 and included in version 6.[^8]

## Table limits

Each month's reports were stored in tables with a maximum number of rows. Extra values were merged into one row named **Other**.[^9] On a large site that detail was lost unless you kept the logs and ran them again with a higher limit.

| Version | Default rows per table per month | Maximum |
|---|---|---|
| 5 | 10,000[^10] | 500,000, but only 60,000 from the admin pages. Going higher needed a command-line tool[^11] |
| 6 (32-bit) | 100,000[^10] | 500,000, or 2,000,000 from 6.5 through an experimental setting[^9] |
| 7 (64-bit) | Not confirmed | 10,000,000[^9] |
