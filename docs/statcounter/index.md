---
title: Statcounter
summary: An Irish analytics service built around a live log of individual visitors with their IP addresses. It has a free plan, session replay and heatmaps, but one conversion goal instead of events, and it uses cookies.
status: proven
checked: 2026-12-22
sources:
  - url: https://statcounter.com/statcounter-vs-google-analytics/
    quotes:
      - "only Statcounter gives you the ability to drill down to a detailed view of each individual visitor"
      - "Statcounter provides email support for all free accounts and priority live chat support with real humans for all upgraded members."
  - url: https://statcounter.com/ip-address-tracker/
    quotes:
      - "See your visitors' location, ISP, IP address, system stats, visit length and the navigation paths they take through your website."
  - url: https://statcounter.com/pricing/
    quotes:
      - "14 Days Data Retention"
      - "Add descriptive information about your visitors to help you track them as they visit, leave, and return to your site. Set alerts to be notified when individual visitors return to your site."
      - "Try all the features in Statcounter free for 30 days."
  - url: https://statcounter.com/support/track-conversion-rate/
    quotes:
      - "A conversion goal in Statcounter is a URL that represents a successful conversion."
  - url: https://statcounter.com/about/legal/
    quotes:
      - "construed and enforced in accordance with the laws of Republic of Ireland"
      - "To enable StatCounter.com to track whether a visitor has been to your website before (i.e. a first-time or returning visitor) we send a cookie to your visitors' computer."
  - url: https://api.statcounter.com/docs/mcp
    quotes:
      - "Access is read-only. Agents can see everything the Statcounter API can report"
      - "https://api.statcounter.com/mcp"
      - "Like the Statcounter API, the MCP server serves stats for projects on upgraded (paid) plans."
  - url: https://api.statcounter.com/docs/v3
    quotes:
      - "The Statcounter API accepts requests via the HTTP GET method. Results are returned in either JSON (default) or XML format."
      - "The SHA-1 value that you must use is found by calculating the SHA-1 value of the existing URL query string to-date, with your API password appended."
      - "The URL will only work for 15 minutes, after which time, it will need to be re-constructed."
  - url: https://gs.statcounter.com/faq
    quotes:
      - "Our tracking code is installed on more than 1 million sites globally."
      - "To accurately measure usage, we have to base our stats on page views (and not unique visitors)."
      - "No artificial weightings are used."
  - url: https://gs.statcounter.com/about
    quotes:
      - "are subject to quality assurance testing and revision for 45 days from publication"
      - "Creative Commons Attribution-Share Alike 3.0 Unported License"
---

Statcounter shows you visits one at a time. Its center is a live feed in which you can open each visitor[^1] and see their location, internet provider, IP address, visit length and path through the site.[^2] On paid plans you can put a name on a visitor and get an alert when they come back.[^3] The usual summaries of pages, sources and devices are there too, but other tools do those as well. Its terms are governed by Irish law.[^5]

## Who it suits

It fits a small site whose owner wants to know who came by today, such as a business watching for repeat visitors or for one address clicking its ads over and over. The [free plan](doc:statcounter/admin/plans) is real but short: the detailed log goes back 14 days. New accounts get every feature for 30 days first.[^3]

## When to use something else

- **You need events or revenue.** A conversion goal is a URL.[^4] There is no documented way to send a purchase with a value. See [what it can track](doc:statcounter/setup/track-events).
- **You want analytics without a consent question.** Statcounter sets a cookie to recognize returning visitors[^5] and keeps IP addresses. See [consent](doc:statcounter/setup/consent).
- **You need years of visitor detail for free.** See [data retention](doc:statcounter/admin/data-retention).

## Read the data from outside

Both routes need a paid plan.[^6]

The **API** answers GET requests in JSON or XML. You sign each one by taking the SHA-1 hash of the query string with your API password on the end, and the signed URL works for 15 minutes.[^7] Sign on a server, never in a web page, because the password is part of the calculation.

The **MCP server**, at `https://api.statcounter.com/mcp`, lets an assistant such as Claude or ChatGPT query the same data. It is read-only and you approve it by logging in, without an API key.[^6] It can read visitor records, IP addresses included, so treat connecting one as sharing personal data with that vendor.

## Statcounter Global Stats

The browser and search market-share charts quoted in the press are a separate free product, computed from the sites that carry Statcounter's code, more than a million of them. Two things matter when you cite it. It counts page views, not people, and it applies no weighting to correct for who uses Statcounter.[^8] Figures can also be revised for 45 days after publication, and the license is CC BY-SA 3.0, so credit is required.[^9]
