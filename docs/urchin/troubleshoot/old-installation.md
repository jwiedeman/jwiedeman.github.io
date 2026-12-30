---
title: You found an old Urchin
summary: What to do with a forgotten Urchin server or an __utm.js file left on a website. Save the reports and logs, then remove it.
status: proven
checked: 2026-12-30
sources:
  - url: https://support.google.com/urchin/answer/2591282
    quotes:
      - "log-in to your Urchin Administration Interface with a web browser (usually http://your.server.com:9999)"
      - "\"inspector\" utility, bundled with Urchin and found in the \"util\" directory"
  - url: https://support.google.com/urchin/answer/2628213
    quotes:
      - "Run the udb-sanitizer utility in the 'util' directory/folder of the Urchin distribution"
  - url: https://support.google.com/urchin/answer/2628253
    quotes:
      - "LogFormat \"%h %v %u %t"
      - "Using \"urchin\" will help identify that this entry was created to accommodate Urchin processing."
      - "\\\"%{User-Agent}i\\\" \\\"%{Cookie}i\\\"\" urchin"
  - url: https://support.google.com/urchin/
    quotes:
      - "Urchin WebAnalytics Software is discontinued and is no longer supported."
  - url: https://www.exploit-db.com/exploits/15737
    quotes:
      - "Google Urchin 5.7.03 - 'gfid' Authenticated Directory Traversal"
      - "Date: 2010-12-15"
      - "vulnerability that allows arbitrary reading of files. Confirmed in version 5.7.03 running on Linux."
  - url: https://exploit-db.com/exploits/30661
    quotes:
      - "Google Urchin is prone to an authentication-bypass vulnerability."
      - "Urchin 5.7.03 is vulnerable to this issue; other versions may also be affected."
      - "Further reports suggest that this is not a vulnerability, but a documented feature of the application."
  - url: https://support.google.com/urchin/answer/2591281
    quotes:
      - "Upgraded to latest Apache 1.3.X release"
      - "Report exporting only in CSV and XML (removed unreliable MS Word/Excel exporting)"
      - "Scheduler now runs as two processes - master scheduler and slave scheduler"
      - "The Urchin 5 __utm.js tracking javascript has been replaced with a Google Analytics-compatible urchin.js tracking javascript."
  - url: https://archive.apache.org/dist/httpd/Announcement1.3.html
    quotes:
      - "This release is intended as the final release of version 1.3 of the Apache HTTP Server, which has reached end of life status."
  - url: https://rustybrick.com/seo_articles_8.php
    quotes:
      - "export options, which include export to text, Microsoft Word and Microsoft Excel"
      - "username reporting, which is a simple report of the length and time a user logged into your Web site"
  - url: https://support.google.com/urchin/answer/28710
    quotes:
      - "copy the __utm.js and the __utm.gif files into the main directory of your website"
      - "originally available in Urchin 4"
  - url: https://support.google.com/urchin/answer/148341
    quotes:
      - "Google is retiring the service.urchin.com server on 1 June, 2009."
      - "in remote mode for both _userv=1 (remote logging only) and _userv=2 (remote and local logging)"
  - url: https://www.google-analytics.com/urchin.js
    quotes:
      - "//-- Google Analytics Urchin Module"
      - "function __utmSetTrans()"
      - "function __utmLinker(l,h) { if (!_ulink || !l || l==\"\") return; _udl.href=__utmLinkerUrl(l,h); }"
      - "function __utmLinkPost(f,h)"
      - "function __utmSetVar(v)"
      - "if ((_userv==0 || _userv==2) && _uSP())"
  - url: https://support.google.com/urchin/answer/76399
    quotes:
      - "A cross site scripting (XSS) vulnerability exists in the login page for all versions of Urchin 5 up to and including 5.703."
      - "A fix is available in the form of a drop-in replacement for the Urchin template file"
  - url: https://www.google-analytics.com/ga.js
    quotes:
      - "V(\"_setLocalRemoteServerMode\",xb,47,void 0,2)"
      - "if(0==b||2==b){var Be=a.get(wb)"
      - "if(1==b||2==b)for(k=Ae(a)"
      - "this.set(wb,\"/__utm.gif\")"
  - url: https://cveawg.mitre.org/api/cve/CVE-2007-5113
    quotes:
      - "report.cgi in Google Urchin allows remote attackers to bypass authentication and obtain sensitive information (web server logs)"
---

## A server running Urchin

**How to recognize it.** Urchin ran its own web server, usually on port 9999.[^1] Its folder has a `util` subfolder with tools such as `inspector`[^1] and `udb-sanitizer`.[^2] The main web server's settings may contain a log format named `urchin`, the name Google's instructions suggested.[^3]

**Why not to leave it running.** Google no longer supports it,[^4] and the known holes are public:

- Version 5.7.03 lets a signed-in user read files anywhere on the server through the `gfid` parameter. The method was published in December 2010.[^5]
- Version 5.7.03 can show log data to someone who has not signed in (CVE-2007-5113).[^15] The advisory notes that this may be a documented feature and not a flaw.[^6] The effect on an exposed server is the same.
- The login page of every Urchin 5 up to 5.703 allows cross-site scripting, unless Google's replacement template was installed.[^13]
- Version 6 came with Apache 1.3,[^7] which has reached its end of life.[^8]

If it must stay, block it from the internet.

**What to do**

1. Find out who still reads the reports.
2. Export what matters. Version 6 exports CSV and XML.[^7] Version 5 exports text, Word and Excel.[^9]
3. Keep the original web server logs if you are allowed to. They hold more than the reports, and other log analyzers can read them. They also contain IP addresses and sometimes usernames,[^3] so [privacy rules](doc:concepts/compliance/gdpr) apply.
4. Stop the scheduler and the web server, back up the folder, and remove it. In version 6 the scheduler is two processes.[^7]
5. Take `%{Cookie}i` out of the web server's log format if it was added for Urchin.[^3] Logging cookies writes live session IDs to disk, and anyone who can read the log can use them.

## Urchin code on a website

| Found | Meaning |
|---|---|
| `/__utm.js` and `/__utm.gif` on your own domain | Urchin 4 or 5[^10] |
| `/urchin.js` on your own domain with `urchinTracker()` | Urchin 6 or later.[^7] It could also be a copy of Google's script. `_userv` set to `0` or `2` means it reports to your own server[^12] |
| `_setLocalRemoteServerMode` in a `ga.js` tag | An old Google Analytics tag that also requests `/__utm.gif` from your own server, so the visit lands in your log too[^14] |
| `urchin.js` loaded from `google-analytics.com` | Not Urchin. This is [the first Google Analytics tag](doc:universal-analytics/setup/tracking-code)[^12] |
| `service.urchin.com` in the script | The address of the hosted service, which Google announced it would retire on 1 June 2009. The script uses it only if `_userv` is `1` or `2`[^11] |

If no Urchin server reads the log any more, delete the files and the script tags.

Search first for `urchinTracker`, `__utmSetVar`, `__utmSetTrans`, `__utmLinker` and `__utmLinkPost` in links and forms. `__utmLinker` did the navigation itself,[^12] so a link written as `href="javascript:__utmLinker('...')"` goes nowhere once the script is gone. Replace it with an ordinary link.
