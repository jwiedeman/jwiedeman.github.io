---
title: Tracking module (UTM)
summary: A script and a one-pixel image that put a visitor ID into your own server's log. It is the origin of the __utm cookies and the utm_ campaign parameters.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/urchin/answer/28710
  - https://support.google.com/urchin/answer/2591287
  - https://support.google.com/urchin/answer/2591281
  - https://support.google.com/urchin/answer/148341
  - https://support.google.com/urchin/answer/28666
  - https://web.archive.org/web/20020621172545/http://www.urchin.com/__utm.js
  - https://web.archive.org/web/20040622151446/http://www.urchin.com/download/urchin5/download/utm-2/__utm.js
  - https://web.archive.org/web/20040622150744/http://www.urchin.com/download/urchin5/download/utm-3/__utm.js
  - https://web.archive.org/web/20040313011823/http://www.urchin.com/__utm4.js
  - https://web.archive.org/web/20040803104437/http://www.urchin.com/__utm6.js
  - https://web.archive.org/web/20050503220734/http://www.urchin.com/__utm63.js
order: 2
---

Urchin used two names for this: Urchin Traffic Monitor in most help pages, and Urchin Tracking Module in the code. Both shorten to UTM.

## How it worked

1. Each page loaded `__utm.js` from your own site.
2. The script set or read first-party cookies that identified the visitor and the session.
3. It requested `/__utm.gif` from your own server, with details such as screen size in the address.
4. The server logged that request along with the visitor's cookies.
5. When Urchin read the log, it used those lines to count visitors and rebuild their paths.

The image was requested even when the page came from a cache, so views the log would have missed were counted. Nothing left your server.

## Installing it

1. Copy `__utm.js` and `__utm.gif` from Urchin's `util/utm` folder to the root of the website, without renaming them.
2. Add the script to every page.
3. Turn on [cookie logging](doc:urchin/setup/log-processing#log-format) in the web server.
4. Set the profile's visitor tracking method to **Urchin Traffic Monitor**.

Urchin 4 and 5:

```html
<script src="/__utm.js" type="text/javascript"></script>
```

Urchin 6 replaced the file with one compatible with Google Analytics, so pages had to be changed on upgrade:

```html
<script src="/urchin.js" type="text/javascript"></script>
<script type="text/javascript">
  urchinTracker();
</script>
```

## Versions

| Module | Came with | What it added |
|---|---|---|
| UTM-1 | Urchin 4 (2002) | Three cookies, `__utm1` to `__utm3`, and the referrer |
| UTM-2 | Urchin 5 (2003) | Cookies renamed `__utma`, `__utmb`, `__utmc`. Screen, color and language details. The first `utm_` link parameters |
| UTM-3 | Urchin 5.5 | Campaign tracking with `utm_source` and `utm_medium`, and automatic recognition of search engines |
| UTM-4 | Urchin 5.6 | `utm_id`. Detected paid keywords without `utm_term` |
| UTM-5 and 6 | Seen on Urchin's own site in 2004 | Page titles, Flash version, and a switch between local and hosted collection |

## Local, hosted or both

With Urchin On Demand the script could also send its data to `service.urchin.com` under an account number beginning `UA-`. A setting, named `_userv` in later versions, chose where data went: `0` to your server, `1` to the hosted service, `2` to both. A customer could move to the hosted service and keep a local copy. Later the same setting let one script feed Urchin and Google Analytics.

Google announced that `service.urchin.com` would be retired on 1 June 2009 and told sites to point the script at Google Analytics' address instead.
