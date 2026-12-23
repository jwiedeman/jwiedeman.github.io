---
title: Automatic data and tracker settings
summary: What the Woopra JavaScript tracker records without custom code, the properties it fills in, and the woopra.config options, including several found only in its source code.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/tracker.js
    quotes:
      - "eventData.url = eventData.url || this.getPageUrl(); eventData.title = eventData.title || this.getPageTitle(); eventData.domain = eventData.domain || this.getDomainName(); eventData.uri = eventData.uri || this.getURI();"
      - "clickTarget.getAttribute('data-woopra') || 'button click'"
      - "`${Woopra.location('pathname')}${Woopra.location('search')}`"
      - "[KEY_COOKIE_DOMAIN]: `.${Woopra.getHostnameNoWww()}`"
      - "[KEY_SAVE_URL_HASH]: true"
      - "[KEY_CAMPAIGN_ONCE]: false"
      - "[KEY_REGION]: REGION_EU"
      - "[KEY_USE_COOKIES]: true"
      - "[KEY_HIDE_XDM_DATA]: false"
      - "augmentAction.call(this, eventName, eventData);"
      - "new RegExp( `(?:${downloadTypes.join('|')})($|\\&)`, 'i' )"
      - "'dom path': getDOMPath(clickTarget)"
      - "url: clickTarget.href"
      - "this.track( EVENT_DOWNLOAD, { url }, { useBeacon } );"
      - "this.track( EVENT_OUTGOING, { url }, { useBeacon } );"
  - url: https://docs.woopra.com/reference/woopraconfig
    quotes:
      - "Domain scope of the Woopra cookie. Use .domain.com to share the cookie across subdomains."
      - "Tracks user click interactions with links and buttons."
      - "new Date(new Date().setFullYear(new Date().getFullYear() + 2)) (2 years from now)"
      - "300000 (5 minutes)"
      - "Ignores the query part of the url when the standard pageviews tracking function (track() with no args) is called"
      - "If you override the default, you this stops using our default list."
      - "The tracker will not work, however without a domain which is your project name in Woopra."
      - "Do not track links to subdomains as outgoing links"
      - "avi, css, dmg, doc, eps, exe, js, m4v, mov, mp3, mp4, msi, pdf, ppt, rar, svg, txt, vsd, vxd, wma, wmv, xls, xlsx, zip"
      - "Object with URL parameter keys mapped to action property names."
      - "Woopra will inject the user cookie automatically to links pointing to any domain listed in this configuration."
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/constants.js
    quotes:
      - "[REGION_EU]: 'www.woopra.com/track/', [REGION_KR]: 'kr.track.airis.appier.net/track/'"
      - "EVENT_DOWNLOAD = 'download'"
      - "EVENT_OUTGOING = 'outgoing'"
      - "ACTION_PV = 'pv'"
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/README.md
    quotes:
      - "Custom tracking domain. When set, all tracking requests are sent to"
      - "Whether to use `navigator.sendBeacon` instead of"
      - "Keeps the tracking request connection open to allow personalization features like segments and client triggers"
  - url: https://docs.woopra.com/docs/generated-visit-properties
    quotes:
      - "They cannot be overridden when sending real-time events."
      - "Woopra will then use the ip of whatever device sent us the track request"
      - "Woopra uses an ip geolocation service to estimate the location"
      - "Visit Referrer Query (for search referrals)"
      - "The landing page from the scope of a visit is the url of the first pageview of a visit."
  - url: https://docs.woopra.com/docs/generated-action-properties
    quotes:
      - "The percentage of the page that the user has viewed."
      - "Tracking app/SDK name."
      - "Is the last event in session"
      - "These are system event such as property updates, label join, label leave."
  - url: https://docs.woopra.com/docs/conventional-fields
    quotes:
      - "Woopra will read utm_ and woo_ tags, and include them as campaign data for the event."
      - "Treated as campaign attribution data"
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/woopra.js
    quotes:
      - "return Woopra.hideUrlParams(['wv_', 'woo_', 'utm_']);"
order: 1
---

Woopra publishes the tracker's source. Where its help and the source disagree, this page follows the source. On December 22, 2026 we also ran the live tracker in a simulated page to confirm the points marked "tested".

## Events

| Event name | Sent when | Carries |
|---|---|---|
| `pv` | `woopra.track()` is called with no arguments | `url`, `title`, `domain`, `uri`, `hash`, scroll depth, duration[^1] |
| `button click` | `click_tracking` is on and a link or button is clicked | The element's text, type, class and position in the page, the page's address, and the link's full address as `url`[^1] |
| `download` | `download_tracking` is on and a link matches the file list[^3] | The link's full address as `url`[^1] |
| `outgoing` | `outgoing_tracking` is on and a link leaves the site[^3] | The link's full address as `url`[^1] |

On a page view, `url` is the path with its query string, and `uri` is the full address.[^1] Woopra also writes its own events when a property changes or a person enters or leaves a segment. These are marked "generated".[^6]

The download test looks only at how the path ends and does not require a dot.[^1] A link to `/learn/css` or `/nodejs` counts as a download (tested).

## Properties filled in for you

Each **visit** gets location, IP address, screen, language, operating system, browser, start time, duration, landing page and referrer. Location is estimated from the IP address. Woopra's help says these cannot be overridden in live tracking,[^5] but its HTTP API accepts [your own IP address, browser, system and device](doc:woopra/setup/server-side#parameters). If a server sends the event without the visitor's IP, the location is your data center's.[^5]

Each **event** gets a time, an ID, the name of the SDK that sent it, and marks for the first and last event of the visit.[^6]

## Tracker settings

Documented options for `woopra.config`:[^2]

| Option | Default | Effect |
|---|---|---|
| `domain` | None, required | Your project name |
| `cookie_name`, `cookie_path` | `wooTracker`, `/` | The visitor cookie |
| `cookie_domain` | The current host without `www`[^1] | Set `.example.com` to share across subdomains |
| `cookie_secure` | `true` on https | Secure flag |
| `cookie_expire` | Two years ahead | A `Date` |
| `click_tracking` | `false` | Record link and button clicks |
| `click_tracking_matcher_selectors` | Links, buttons and button-like elements | What counts as clickable |
| `download_tracking` | `false` | Record downloads |
| `download_extensions` | avi, css, dmg, doc, eps, exe, js, m4v, mov, mp3, mp4, msi, pdf, ppt, rar, svg, txt, vsd, vxd, wma, wmv, xls, xlsx, zip | Setting it replaces the whole list |
| `outgoing_tracking` | `false` | Record clicks to other sites |
| `outgoing_ignore_subdomain` | `true` | Links to your subdomains are not outgoing |
| `cross_domain` | Off | Domains whose links [get the cookie value](doc:woopra/setup/cross-domain) |
| `idle_timeout` | 300,000 ms | Idle time before the visitor counts as gone |
| `ignore_query_url` | `false` | Leaves the query string out of `url`, but not out of `uri` (tested) |
| `map_query_params` | `{}` | Copies address parameters into event properties |
| `hide_campaign` | `false` | Removes `utm_`, `woo_` and `wv_` parameters from the address bar[^8] |
| `ping`, `ping_interval` | `false`, 12,000 ms | Deprecated |

In the project's README or source, but not in Woopra's help:

| Option | Default | Effect |
|---|---|---|
| `tracking_domain` | None | Sends requests to your own domain instead of `www.woopra.com`[^4] |
| `region` | `eu` | `eu` sends to `www.woopra.com`, `kr` to an AIRIS address in Korea[^3] |
| `beacons` | On if supported | Use `sendBeacon` rather than script tags[^4] |
| `personalization` | `true` | Lets triggers answer with a script[^4] |
| `save_url_hash` | `true` | Records the part after `#`[^1] |
| `campaign_once` | `false` | `true` adds campaign tags only to the first event on a page[^1] |
| `hide_xdm_data` | `false` | Removes the cross-domain ID from the address after reading it[^1] |
| `use_cookies` | `true` | `false` stops sending the cookie value, [not setting it](doc:woopra/setup/consent)[^1] |
| `augment_action` | None | A function that can change every event before it is sent[^1] |

Woopra could change the undocumented ones without notice, so ask support before you depend on one. A `tracking_domain` in particular needs setting up on their side.

## Fields with special meaning

On any event, `campaign_name`, `campaign_source`, `campaign_medium`, `campaign_content`, `campaign_term` and `campaign_id` count as campaign data, and Woopra reads `utm_` and `woo_` tags out of `url`.[^7]
