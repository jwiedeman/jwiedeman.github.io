---
title: Install the pixel
summary: Create an X Pixel in Events Manager, put its base code before </head> on every page, call config again on client-side navigation, and decide which automatic collection to switch off.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.x.com/x-ads-api/measurement/web-conversions
    quotes:
      - "Navigate to Tools section on the top left and click Events Manager"
      - "Select Add event source on the top right"
      - "The ID of X pixel event source is your Pixel ID"
  - url: https://github.com/xdevplatform/x-pixel-samples/blob/main/html/README.md
    quotes:
      - "Paste the base code before `</head>` on every page"
      - "sends a page view when the page loads"
      - "The pixel doesn't run on pages opened from the file system."
  - url: https://github.com/xdevplatform/x-pixel-samples/blob/main/html/index.html
    quotes:
      - "u.async=!0,u.src='https://static.ads-twitter.com/uwt.js'"
      - "twq('config','YOUR_PIXEL_ID');"
  - url: https://github.com/xdevplatform/x-pixel-samples/blob/main/react/README.md
    quotes:
      - "React Router changes pages without reloading, so `useXPixelPageViews` calls `twq('config', …)` again each time the pathname changes."
      - "It skips the first page, so that page is not counted twice."
  - url: https://static.ads-twitter.com/uwt.js
    quotes:
      - 'version:"2.4.15"'
      - 'document.querySelectorAll("input, select, textarea")'
      - 'C=["email_address","phone_number","first_name","last_name"]'
      - 'new Set(["add_to_cart","purchase","begin_checkout","add_payment_info","login","search","sign_up","share"])'
      - '"gtm_"+e.trim().toLowerCase()'
      - 'e.email&&!t.email_address&&a.globalParams.set({email_address:e.email})'
      - 'JSON.stringify([["autobuttonclick",i]])'
      - 'DWELL_THRESHOLD_MS=1e4,t.DWELL_EVENT_NAME="auto_long_site_dwell"'
      - 'LEAVE_EVENT_NAME="auto_page_leave"'
      - '"autoAdvancedMatching"===e&&"false"===t&&n&&s.disableForPixel(n)'
      - '"autoConfig"===e&&"false"===t&&n&&(a.disableForPixel(n),d.disableForPixel(n))'
      - '"dataLayerTracking"===e&&"false"===t&&n&&c.disableForPixel(n)'
      - '"autoDwellTracking"===e&&"false"===t&&n&&u.disableForPixel(n)'
      - '"Asia/Tokyo"===a.getTimezone()'
      - 'if("consent"===t)return'
      - '"restrict_optimization"===String(t.restricted_data_use||"").toLowerCase()&&s.disableForPixel(e)'
      - 'TWCLID_COOKIE_NAME="_twclid"'
      - 'TWPID_COOKIE_NAME="_twpid"'
      - 'TWSID_COOKIE_NAME="_twsid"'
      - 'COOKIE_TTL=33696e3'
      - 'dontSetCookie)return'
      - 'title:a(i.title),description:r.description||"",keywords:r.keywords||""'
      - 'g=[r(),l,p,m,i,o,_,s,a,u,f,d,h].join("&")'
      - '"function"!=typeof navigator.getBattery'
  - url: https://chromewebstore.google.com/detail/x-pixel-helper/jepminnlebllinfmkhfbkpckogoiefpd
    quotes:
      - "provides real-time feedback on implementation"
      - "expands to show details on the website tags found as well as any implementation warnings"
order: 1
---

## Create the pixel

1. Sign in at ads.x.com and open [[fact:x-ads#events_manager_path]].
2. If **X Pixel** is not in the left sidebar, click **Add event source** at the top right.
3. Copy the ID of the event source. That is your **pixel ID**.[^1]

## Add the base code

Paste it before `</head>` on every page.[^2] This is the snippet from X's own sample site:[^3]

```html
<script>
  !function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
  },s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
  a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
  twq('config','YOUR_PIXEL_ID');
</script>
```

The `config` call sends one page view.[^2] It does not send the conversions you define in Events Manager. Those need [event code](doc:x-ads/setup/track-events), and `twq` does not exist until this snippet has run.

**Single-page apps.** Call `twq('config', 'YOUR_PIXEL_ID')` again after each client-side route change, but not for the first page, or that page counts twice.[^4]

## Check it

The **X Pixel Helper** extension for Chrome lists the tags on a page and any setup warnings.[^6] Test over HTTP: the pixel does not run on a file opened from disk.[^2]

## What the pixel collects by itself

The script does more than send page views. We found the following by reading version 2.4.15 of `uwt.js` on 22 December 2026.[^5] We found no public X page that explains it, and we did not test the switches on a live account.

| Behavior | Switch it off with |
|---|---|
| Looks through the page's form fields for an email address, phone number, first name and last name, and adds hashed copies to the hits it sends | `twq('set', 'autoAdvancedMatching', 'false', 'YOUR_PIXEL_ID')` |
| Watches `window.dataLayer` for `purchase`, `add_to_cart`, `begin_checkout`, `add_payment_info`, `login`, `search`, `sign_up` and `share`, and sends each as `gtm_purchase` and so on. It also picks up an email address, phone number or name it finds there | `twq('set', 'dataLayerTracking', 'false', 'YOUR_PIXEL_ID')` |
| Sends the text of buttons people click, as `autobuttonclick`. If X's server asks for it, also sends the page's title, description, social tags and structured data | `twq('set', 'autoConfig', 'false', 'YOUR_PIXEL_ID')` |
| Sends `auto_long_site_dwell` after 10 visible seconds and `auto_page_leave` on exit | `twq('set', 'autoDwellTracking', 'false', 'YOUR_PIXEL_ID')` |

Put the `set` lines just before `config`. The value is the text `'false'`; a bare `false` is ignored.

Hits also carry device details, including time zone, languages, screen size and, where the browser reveals it, battery level. We found no switch for those.[^5]

The form matching is the one to raise with whoever owns privacy on your site, because it needs no action from you to start. It is off by default for browsers set to Japanese or to Tokyo time. Passing `restricted_data_use: 'restrict_optimization'` in the `config` call turns it off too.[^5]

The data layer listener skips `consent` commands, and we found nothing else in the script that reads them, so Google consent mode does not hold this pixel back.[^5] Your consent tool must stop the base code from loading. See [tracking before consent](doc:concepts/consent-and-privacy/tracking-without-consent).

## Cookies

The pixel sets three first-party cookies, each with a lifetime of 390 days:[^5]

| Cookie | Holds |
|---|---|
| `_twclid` | The [click ID](doc:x-ads/use/attribution#the-click-id) from the last ad click |
| `_twpid` | A random browser ID |
| `_twsid` | Session ID, session count and last activity time |

They are written with the `Secure` flag, so an HTTP page gets none. Setting `twq.dontSetCookie = true` right after the base code stops all three. Later pages then no longer carry the click ID unless you store and send it yourself.
