---
title: Common problems
summary: "Visits missing or filed under Bots, only the first page of an app counted, other sites in your stats, too many unique visitors, tags that vanish and blank heatmaps, with the cause of each."
status: proven
checked: 2026-12-22
sources:
  - url: https://blog.statcounter.com/2026/02/new-improved-bot-detection-in-statcounter/
    quotes:
      - "you may see a drop in numbers in your regular stats which reflects this change"
      - "In the left blue sidebar, select Bots to open the dashboard."
      - "visits via VPNs and proxy IPs are either being classified as bots, or are being ignored completely"
      - "We’ve made some further refinements to the bot detection."
  - url: https://www.statcounter.com/counter/counter.js
    quotes:
      - "Statcounter code invalid. Insert a fresh copy."
      - "statcounter.com/localstorage/"
  - url: https://statcounter.com/support/faq/93-do-you-have-a-secure-https-ssl-tracking-code/
    quotes:
      - "The latest version of the StatCounter code tracks HTTPS hits by default."
      - "http://statcounter.com/reinstall/"
  - url: https://statcounter.com/support/faq/277-why-does-the-url-say-unknown/
    quotes:
      - "The site is using HTTPS (secure) but the tracking code is using HTTP (not secure)."
      - "The page loaded didn't have a title"
  - url: https://statcounter.com/support/faq/127-what-is-the-security-code/
    quotes:
      - "If someone robs your webpage with your StatCounter code included, you will have their hits recorded as well."
  - url: https://statcounter.com/support/faq/58-if-a-visitor-does-not-have-cookies-enabled-are-they-still-tracked-by-the-system/
    quotes:
      - "They will be counted as a unique visitor to your website on each pageload"
  - url: https://statcounter.com/support/ignore-your-own-visits/
    quotes:
      - "ensure that cookies are not regularly deleted by either your browser or your antivirus software"
      - "This is the best method as long as your IP address doesn’t change often."
  - url: https://statcounter.com/support/track-conversion-rate/
    quotes:
      - "If the conversion rate column displays 0% for all of your landing pages, you may not have set a valid conversion goal URL."
  - url: https://statcounter.com/support/faq/389-how-do-i-enable-live-heatmaps/
    quotes:
      - "If you experience a blank white screen or an empty heatmap, or a security challenge"
      - "Content-Security-Policy \"frame-ancestors 'self' https://statcounter.com;\""
  - url: https://statcounter.com/support/faq/279-my-email-report-is-missing-didn-039-t-get-delivered/
    quotes:
      - "The email comes from reports@statcounter.com"
  - url: https://unpkg.com/@statcounter/nextjs@0.1.9/README.md
    quotes:
      - "https://c.statcounter.com/t.php"
      - "ensure your browser Adblocker is disabled as they often block analytics scripts"
  - url: https://www.w3.org/TR/CSP3/
    quotes:
      - "can only further restrict the capabilities of the protected resource."
order: 1
---

## Visits are missing

Open your site with the browser's Network panel showing and look for a request to `c.statcounter.com/t.php`.[^11]

**No request.** The code is not on that page, a consent tool is holding it, or an ad blocker stopped it.[^11] If the page shows the words "Statcounter code invalid. Insert a fresh copy.", the script loaded but found no project number,[^2] usually because an editor or plugin removed the variables. Get new code at `statcounter.com/reinstall/`.[^3]

**A request, but no visit in the report.** Check **Bots** in the project's sidebar. Since February 5, 2026 Statcounter moves visits it takes for bots out of the normal reports, and warned that totals could drop.[^1] In the comments on that announcement, users reported that real visitors, including people on VPNs, were being filed as bots; Statcounter replied that it had refined the detection.[^1] Then check that you are not [ignoring your own IP address](doc:statcounter/setup/install#leave-out-your-own-visits).

## Only the first page of an app is counted

The script does not notice route changes. Add the [call for single-page apps](doc:statcounter/setup/install#single-page-apps).

## Another site appears in your stats

Someone copied a page with your code in it.[^5] Turn on [security checking](doc:statcounter/setup/install#stop-copied-pages-from-counting) and install the new code.

## Too many unique visitors

A visitor without cookies counts as a new visitor on every page load.[^6] The current script tries localStorage when it cannot set its cookie,[^2] so this mostly affects people who block both. If the number jumped on one day, look for a consent or cookie setting that changed then.

## Your own visits keep coming back

An ignored IP address works until your provider gives you a new one. A blocking cookie works until the browser or antivirus software deletes it.[^7] If neither holds, filter your visits out of the report.

## The page URL says "Unknown"

Either the page has no title, or an HTTPS page is using an old image-only code that starts with `http://`. Change it to `https://`.[^4]

## Conversion rate is 0% everywhere

The goal URL may not be valid.[^8] Complete the conversion yourself and copy the address you end on.

## Custom tags do not appear

One bad tag, or too many, drops all of them without an error, and only one `push` counts for each view. See the [limits](doc:statcounter/setup/track-events#custom-tags).

## The heatmap is blank

Statcounter shows your live site in a frame, and your server may forbid that. Allow it in the policy header:[^9]

```
Content-Security-Policy: frame-ancestors 'self' https://statcounter.com;
```

If you already send this header, add the domain to your existing `frame-ancestors` list, because a second policy cannot loosen the first.[^12] This is the header that stops other sites from [framing your pages](doc:concepts/security/clickjacking), so name only Statcounter and keep the rest closed.

## Older visits are gone

The free plan keeps visitor detail for 14 days. See [data retention](doc:statcounter/admin/data-retention).

## An email report did not arrive

Look in spam for mail from `reports@statcounter.com`.[^10]
