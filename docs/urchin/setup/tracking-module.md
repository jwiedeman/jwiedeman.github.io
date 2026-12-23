---
title: Tracking module (UTM)
summary: A script and a small image that put a visitor ID into your own server's log. The utm_ campaign parameters are named after it.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/urchin/answer/28710
    quotes:
      - "The patent-pending Urchin Traffic Monitor (UTM), originally available in Urchin 4"
      - "uniquely identifies each visitor by using client-side \"1st party\" cookies"
      - "sends an additional request back to the same web server. This additional request is logged into the normal log file"
      - "the Sensor negates the effects of caching by forcing at least one hit to progress to the original web server for each pageview"
      - "It is important that the names of these two files are not changed and that they are copied to the document root directory of the website."
      - "UTM-2, released with Urchin 5, expands these capabilities, capturing additional browser parameters and loyalty metrics. UTM-3, released with Urchin 5.5, adds a powerful campaign tracking capability."
      - "UTM-2, which ships with Urchin 5, is not recognized by Urchin 4."
      - "All versions of Urchin 5 recognize both UTM-1 and UTM-2."
      - "Only Urchin 5.5 and up can process UTM-3 data."
      - "UTM-4 data, however, can be processed by any Urchin 5.x version."
  - url: https://support.google.com/urchin/answer/28325
    quotes:
      - "Urchin Traffic Monitor (UTM): The last method for visitor identification available in Urchin is the patent-pending Urchin Tracking Module."
  - url: https://www.google-analytics.com/urchin.js
    quotes:
      - "var _userv=1; // service mode (0=local,1=remote,2=both)"
      - "var _ugifpath=\"/__utm.gif\"; // set the web path to the __utm.gif file"
      - "var i=new Image(1,1);"
      - "&utmsr=\"+sr+\"&utmsc=\"+sc+\"&utmul=\"+ul"
  - url: https://support.google.com/urchin/answer/2591287
    quotes:
      - "The files, urchin.js and __utm.gif are located in the \"util/utm\" directory in the Urchin distribution."
      - "Set the Visitor Tracking Method to Urchin Traffic Monitor (UTM)."
      - "Set the UTM Domain to the address of your website without the www."
  - url: https://support.google.com/urchin/answer/2591281
    quotes:
      - "The Urchin 5 __utm.js tracking javascript has been replaced with a Google Analytics-compatible urchin.js tracking javascript."
      - "you will need to change your site tags to use urchin.js"
  - url: https://support.google.com/urchin/answer/28666
    quotes:
      - "Urchin 5.6/UTM-4 and later versions, automatically detect keywords from cost-per-click referrals."
      - "Required. Use utm_source to identify a search engine or other source."
      - "The UTM parses this campaign data to determine the referral source"
  - url: https://support.google.com/urchin/answer/148341
    quotes:
      - "Google is retiring the service.urchin.com server on 1 June, 2009."
      - "allowed administrators to log traffic to both the local Urchin server, and the hosted Urchin service"
      - "This was designed to permit a seamless transition to UOD while keeping a local copy of site traffic data."
      - "both _userv=1 (remote logging only) and _userv=2 (remote and local logging)"
      - "continue logging traffic both locally and to the Google Analytics system"
  - url: https://brianclifton.com/blog/2007/10/17/backup-your-ga-data-locally/
    quotes:
      - "var _userv=2;"
      - "pageTracker._setLocalRemoteServerMode();"
      - "_gaq.push(['_setLocalRemoteServerMode']);"
order: 2
---

Urchin's own help pages use two names for this, Urchin Traffic Monitor and Urchin Tracking Module, sometimes in the same paragraph.[^2] Both shorten to UTM. The same script read the `utm_` parameters on campaign links.[^6]

## How it worked

1. Each page loaded a script from your own site.
2. The script set or read first-party cookies that identified the visitor and the session.[^1]
3. It requested `/__utm.gif` from your own server, with details such as screen size and language in the address.[^3]
4. The server logged that request along with the visitor's cookies.
5. When Urchin read the log, it used those lines to recognize visitors and rebuild their paths.[^1]

The image was requested even when the page came from a cache, so views the log would have missed were counted.[^1] In local mode nothing left your server.

## Installing it

1. Copy the script and `__utm.gif` from Urchin's `util/utm` folder to the root of the website, without renaming them.[^1]
2. Add the script to every page.
3. Turn on [referrer and cookie logging](doc:urchin/setup/log-processing#log-format) in the web server.[^1]
4. Set the profile's **Visitor Tracking Method** to **Urchin Traffic Monitor (UTM)**, and its UTM domain to your address without `www.`[^4]

Urchin 4 and 5 used a file named `__utm.js`:[^1]

```html
<script src="/__utm.js" type="text/javascript"></script>
```

Urchin 6 replaced it with a script compatible with Google Analytics, so pages had to be changed on upgrade:[^5]

```html
<script src="/urchin.js" type="text/javascript"></script>
<script type="text/javascript">
  urchinTracker();
</script>
```

## Versions

| Module | Came with | What it added | Could be read by |
|---|---|---|---|
| UTM-1 | Urchin 4[^1] | Visitor and session cookies | Urchin 4 and 5 |
| UTM-2 | Urchin 5[^1] | More details about the browser, and visitor loyalty | Urchin 5 |
| UTM-3 | Urchin 5.5[^1] | Campaign tracking with `utm_source`, `utm_medium` and the rest[^6] | Urchin 5.5 and later |
| UTM-4 | Urchin 5.6[^6] | Detected paid keywords without `utm_term`[^6] | Any Urchin 5[^1] |

The fourth column was the trap in an upgrade. A new script on the site with an old Urchin on the server meant data that Urchin could not process, so the server had to be upgraded first.[^1]

Which cookie and parameter names each script used is in [what survives today](doc:urchin/history/what-survives#cookie-names).

## Local, hosted or both

When Urchin On Demand arrived in 2004, the script gained a way to send data to the hosted service as well, so a customer could move over and keep a local copy.[^7] The `_userv` setting chose where data went: `0` to your server, `1` to the hosted service, `2` to both.[^3] Later the same setting let one script feed Urchin and Google Analytics.[^7] In `ga.js`, the next Google Analytics script, `_setLocalRemoteServerMode()` did the same, according to the analyst Brian Clifton.[^8]

The hosted address was `service.urchin.com`. Google announced that it would be retired on 1 June 2009 and told sites to point the script at Google Analytics' address instead.[^7]
