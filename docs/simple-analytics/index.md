---
title: Simple Analytics
summary: A Dutch analytics service that keeps no IP addresses, cookies or visitor hashes; it counts a "visitor" whenever a page view has no referrer or one from another site, and takes the country from the browser's time zone.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.simpleanalytics.com/about
    quotes:
      - "Simple Analytics B.V., Amsterdam, the Netherlands"
      - "September 2018, by Adriaan van Rossum; Iron Brands joined as co-founder in 2022"
      - "shows website owners and marketing teams their pageviews, referrers, campaigns and events"
  - url: https://docs.simpleanalytics.com/what-we-collect
    quotes:
      - "This goes for all similar technologies like (but not limited to) local storage, session cookies, fingerprinting, and IP address hashing."
      - "We drop the IP address from every single request."
      - "we collect them based on the visitors time zone"
      - "so we can’t get data about a city or region within a country"
      - "None of these IDs are linked to a person or personal data, and none are stored on the device. Reloading the page resets all of them."
  - url: https://docs.simpleanalytics.com/explained/unique-visits
    quotes:
      - "you’re looking at unique pageviews, not individual people tracked across sessions"
      - "There is no referrer (direct traffic)"
      - "The referrer’s hostname is different from your website’s hostname (traffic from external sources)"
      - "The user navigates using browser history (back/forward buttons)"
      - "The user reloads the page"
      - "So the number of visitors in your dashboard is also the number of sessions."
      - "We don’t recognize a person across separate visits, and there is no timeout"
  - url: https://docs.simpleanalytics.com/non-unique-hostnames
    quotes:
      - "we count those “returning” visitors as new visitors"
  - url: https://www.simpleanalytics.com/llms.txt
    quotes:
      - "Not a fit when the job needs individual user journeys, cohorts, session replay or cross-device identity."
  - url: https://www.simpleanalytics.com/blog/how-a-reverse-trial-will-push-simple-analytics-to-the-next-level
    quotes:
      - "are significant barriers to making Simple Analytics open source"
  - url: https://www.simpleanalytics.com/pricing.md
    quotes:
      - "Data kept: the last 30 days"
      - "Not included: events, goals and the APIs"
  - url: https://docs.simpleanalytics.com/script
    quotes:
      - "Our user facing scripts are open source on GitHub."
---

Simple Analytics is a hosted web analytics service from Simple Analytics B.V. in Amsterdam, started in September 2018 by Adriaan van Rossum. It reports page views, referrers, campaigns and events.[^1]

## What it does not keep

It uses no cookies, local storage, fingerprinting or hashed IP addresses. The IP address is dropped from every request, and the country comes from the browser's time zone, so there are no cities or regions. The script does create random IDs in memory, to connect the time on page and events to a page view, but a reload resets them.[^2]

## How "visitors" are counted

The dashboard's visitors are **unique page views**. A page view is unique if it has no referrer, or a referrer from another hostname. Clicks within your site, reloads and back or forward navigation are not. Each unique page view starts a session with no timeout, so visitors and sessions are the same number.[^3]

Know what follows from that before you compare numbers:

- Someone who arrives from Google twice in a day counts twice.
- A customer who comes back from a payment page counts again,[^4] unless you [list the provider's hostname](doc:simple-analytics/setup/cross-domain#stop-counting-a-move-between-your-domains-as-a-new-visitor).
- A page that people reach only from your own menu shows page views and almost no visitors.

## Who it suits

It fits a site that wants traffic, campaign and event counts and is not prepared to store anything on the visitor's device. The absence of cookies does not settle the consent question everywhere; see [privacy and consent](doc:simple-analytics/setup/consent).

## When to use something else

- **You need anything per person.** The vendor itself says it is not a fit for individual journeys, cohorts, session replay or cross-device identity.[^5]
- **You want to host it yourself.** It is a hosted service, and the founder has written that the work of running an open-source project puts him off releasing it.[^6] Only the browser scripts are open source.[^8]
- **You want events without paying.** The free plan keeps 30 days and leaves out events, goals and the APIs.[^7]
