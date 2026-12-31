---
title: Events and limits
summary: "The event names Plausible's script sends on its own (pageview, engagement, Outbound Link: Click, File Download, Form: Submission, 404), and the limits on properties, URLs, Shields, sites, members and API calls."
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/docs/script-extensions
    quotes:
      - "It also attaches listeners to the History API and will automatically trigger pageviews when you use history.pushState."
      - "strips all query parameters for privacy purposes except for ref, source, utm_source, utm_medium, utm_campaign, utm_content and utm_term"
  - url: https://plausible.io/docs/metrics-definitions
    quotes:
      - "our script sends an engagement event each time a visitor navigates to a new page or switches tabs"
      - "File downloads, outbound link clicks and form submissions are enabled by default when you add a new site."
      - "ends when no action is taken for 30 minutes"
      - "If a person visits from multiple devices or on multiple days, they are counted as separate visitors."
  - url: https://plausible.io/docs/outbound-link-click-tracking
    quotes:
      - "A link counts as outbound when it leads to a different hostname."
      - "we will automatically add a new goal called Outbound Link: Click to your site"
  - url: https://plausible.io/docs/file-downloads-tracking
    quotes:
      - "A link is detected as a file download by the file extension at the end of its path"
      - "You'll see the File Download goal as soon as the first file download has been tracked."
      - ".pdf, .xlsx, .docx, .txt, .rtf, .csv, .exe, .key, .pps, .ppt, .pptx, .7z, .pkg, .rar, .gz, .zip, .avi, .mov, .mp4, .mpeg, .wmv, .midi, .mp3, .wav, .wma, .dmg"
      - "Files served from a CDN, another domain, or an untracked subdomain will be tracked as outbound link clicks instead."
      - "Using the fileExtensions option will override our default list"
  - url: https://plausible.io/docs/form-submissions-tracking
    quotes:
      - "we will automatically add a new goal called Form: Submission to your site"
      - "All detected form submissions are grouped under one goal"
  - url: https://plausible.io/docs/error-pages-tracking-404
    quotes:
      - "document.addEventListener('DOMContentLoaded', function () { plausible('404'); });"
      - "404 events won't show up in your dashboard automatically."
  - url: https://github.com/plausible/analytics/blob/v3.2.2/lib/plausible/stats/clickhouse.ex
    quotes:
      - "def usage_breakdown([sid | _] = site_ids, date_range) when is_integer(sid) do"
      - "where: e.name != \"engagement\", where: fragment(\"toDate(?)\", e.timestamp) >= ^date_range.first"
  - url: https://plausible.io/docs/custom-props/introduction
    quotes:
      - "You can send up to 30 different custom properties per event"
      - "The number of allowed characters for a property name is 300"
      - "The limit for custom property values is 2000 characters"
      - "Custom properties only accept scalar values such as strings, numbers and booleans."
  - url: https://plausible.io/docs/events-api
    quotes:
      - "the exceeding items will be discarded"
      - "The maximum size of the URL, excluding the domain and the query string, is 2,000 characters."
      - "URLs using the data URI scheme are not supported by the API"
  - url: https://plausible.io/docs/excluding
    quotes:
      - "You can block up to 30 different IP addresses per website"
      - "You can block up to 30 different countries."
      - "You can block up to 30 different pages."
      - "You can add up to 10 different hostnames."
  - url: https://plausible.io/docs/top-referrers
    quotes:
      - "we strip the values from \"gclid\" and \"msclkid\" parameters"
      - "UTM parameters are only attributed to the first pageview of a new session."
  - url: https://plausible.io/docs/subscription-plans
    quotes:
      - "A single month over your limit requires no action."
      - "Starter: one site, solo use, no team or sharing needed"
      - "Business includes up to 10 sites."
      - "Business includes up to 10 team members."
      - "Starter and Growth include 300 requests per hour and Business includes 600."
  - url: https://plausible.io/#pricing
    quotes:
      - "Up to 3 sites Up to 3 team members"
  - url: https://plausible.io/docs/funnel-analysis
    quotes:
      - "You need 2 to 8 steps."
order: 1
---

Plausible accepts up to 30 custom properties per event, with values of up to 2,000 characters.[^8] Monthly page views are limited by the [tier you pay for](doc:plausible/admin/plans#price-by-traffic), and one month over it [costs nothing extra](doc:plausible/admin/plans#going-over).[^12]

## Events the script sends itself

| Event name | Sent when | How it is set |
|---|---|---|
| `pageview` | Page load and each `history.pushState` route change[^1] | Always, unless you turn off automatic page views |
| `engagement` | The visitor goes to another page or switches tabs; carries time on page and scroll depth[^2] | Always |
| `Outbound Link: Click` | A link to a different hostname is clicked, your own subdomains included[^3] | On for new sites[^2] |
| `File Download` | A link whose path ends in a tracked extension is clicked[^4] | On for new sites[^2] |
| `Form: Submission` | A form is submitted; all forms share this one goal[^5] | On for new sites[^2] |
| `404` | `plausible('404')` runs on your 404 template | Your own code, plus a goal you add by hand[^6] |

The switches are under **Site settings → General → Tracking**. Turning one on creates its goal.[^3][^5]

The click, download, form and 404 events are [billed as custom events](doc:plausible/admin/plans#what-counts). Plausible's documentation does not say whether `engagement` is. Its public source code leaves that event out of the usage count.[^7]

## File types counted as downloads

pdf, xlsx, docx, txt, rtf, csv, exe, key, pps, ppt, pptx, 7z, pkg, rar, gz, zip, avi, mov, mp4, mpeg, wmv, midi, mp3, wav, wma, dmg.[^4]

To change the list, pass `fileDownloads: { fileExtensions: [...] }` to `plausible.init()`. Your list replaces the default instead of adding to it. A file served from an address with no extension is not detected at all, and one on another hostname, such as a CDN, is recorded as an outbound link click instead.[^4]

## Limits on what you send

| Item | Limit |
|---|---|
| Custom properties per event | 30;[^8] extra ones are dropped[^9] |
| Property name | 300 characters[^8] |
| Property value | 2,000 characters; strings, numbers or booleans[^8] |
| URL path | 2,000 characters; `data:` URLs are not supported[^9] |
| Query parameters kept | `ref`, `source` and the five `utm_` tags[^1] |
| `gclid`, `msclkid` | Only the fact that one was there; the ID is stripped[^11] |

## Visits and visitors

| Rule | Value |
|---|---|
| Visit ends after inactivity of | [[fact:plausible#session_timeout]][^2] |
| Same visitor | Same device, same day[^2] |
| Campaign tags of a visit | Those on its first page view only[^11] |
| Steps in a funnel | 2 to 8[^14] |

## Shields

Each site can block 30 IP addresses, 30 countries and 30 pages, and allow 10 hostnames.[^10]

## Account limits

| Plan | Sites | Team members | API and MCP requests an hour |
|---|---|---|---|
| Starter | 1 | 1 | 300 |
| Growth | 3[^13] | 3[^13] | 300 |
| Business | 10 | 10 | 600 |

The hourly allowance is shared by the whole team. On Starter and Growth it is only for AI assistants (MCP), since the Stats API starts on Business. Business can [buy more of each](doc:plausible/admin/plans#business-add-ons).[^12]
