---
title: You found an old Urchin
summary: What to do with a forgotten Urchin server or an __utm.js file left on a website. Save the reports and logs, then remove it.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/urchin/
  - https://support.google.com/urchin/answer/2591282
  - https://support.google.com/urchin/answer/2591281
  - https://support.google.com/urchin/answer/2591287
  - https://support.google.com/urchin/answer/148341
  - https://web.archive.org/web/20030812002926/http://www.urchin.com/download/urchin5/relnotes.html
  - https://web.archive.org/web/20050503220734/http://www.urchin.com/__utm63.js
---

## A server running Urchin

**How to recognize it.** Urchin ran its own Apache web server, usually on port 9999, and a scheduler (`urchind` in version 5). Its folder has a `util` subfolder with tools such as `inspector` and `udb-sanitizer`. The web server's settings may contain a log format named `urchin`.

**Why not to leave it running.** Nobody has patched it since 2012. Version 5 shipped with OpenSSL 0.9.7 and version 6 with Apache 1.3, both long abandoned. If it must stay, block it from the internet.

**What to do**

1. Find out who still reads the reports.
2. Export what matters. Version 6 exports CSV and XML. Version 5 also offers Word and Excel.
3. Keep the original web server logs if you are allowed to. They hold more than the reports, and other log analysers can read them. They also contain IP addresses and sometimes usernames, so [privacy rules](doc:concepts/compliance/gdpr) apply.
4. Stop the scheduler and the web server, back up the folder, and remove it.
5. Take `%{Cookie}i` out of the web server's log format if it was added for Urchin. Logging cookies writes live session IDs to disk, and anyone who can read the log can use them.

## Urchin code on a website

| Found | Meaning |
|---|---|
| `/__utm.js` and `/__utm.gif` on your own domain | Urchin 4 or 5 |
| `/urchin.js` on your own domain with `urchinTracker()` | Urchin 6 or later |
| `urchin.js` loaded from `google-analytics.com` | Not Urchin. This is [the first Google Analytics tag](doc:universal-analytics/setup/tracking-code) |
| `service.urchin.com` in the script | Sending to the hosted service, which Google announced it would retire on 1 June 2009 |

If no Urchin server reads the log any more, delete the files and the script tags.

Search first for `urchinTracker`, `__utmSetVar`, `__utmSetTrans`, `__utmLinker` and `__utmLinkPost` in links and forms. `__utmLinker` changed the page itself, so a link written as `href="javascript:__utmLinker('...')"` goes nowhere once the script is gone. Replace it with an ordinary link.
