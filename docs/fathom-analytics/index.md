---
title: Fathom Analytics
summary: A paid, hosted, cookieless analytics service from Canada; one script, one dashboard, every feature on every plan, and visitors counted by a hash that changes each day.
status: proven
checked: 2026-12-22
sources:
  - url: https://usefathom.com/about
    quotes:
      - "Fathom Analytics is run by Jack Ellis (developer and teacher). We're based in Canada"
      - "a paid and hosted product, which is the Fathom Analytics you see today"
  - url: https://usefathom.com/pricing
    quotes:
      - "Every plan includes every feature, unlimited team members, and a 7-day free trial."
      - "Cookie-free analytics"
      - "Event and revenue tracking UTM campaign tracking"
      - "Real-time dashboard"
      - "Do you offer a free plan? Nope"
      - "Google Analytics import"
      - "Every plan includes at least 50 sites"
  - url: https://usefathom.com/data
    quotes:
      - "The collector creates a SHA-256 visitor signature using the incoming IP value, user-agent information, the site identifier, and a daily salt. The salt rotates at midnight UTC."
      - "A local reporting day can span two UTC salts, so that boundary can affect unique-visitor counts."
  - url: https://usefathom.com/docs/start/measurement
    quotes:
      - "A visitor who comes to your site on Monday and returns on Tuesday is counted as two separate visitors, one per day."
      - "There are no cookies and no cross-day tracking."
      - "We do not use probabilistic or approximate counting methods."
  - url: https://usefathom.com/features/data-isolation
    quotes:
      - "The IP address (personal data under GDPR) is stripped from the request inside of the EU and never reaches our US infrastructure. The anonymous data is then stored on our main US servers"
      - "If a visitor is outside the EU, our EU-owned CDN (Bunny.net) sends their pageview directly to our US servers"
      - "Since Fathom is a Canadian corporation"
  - url: https://usefathom.com/docs/script/eu-isolation
    quotes:
      - "Fathom automatically and intelligently routes data from EU visitors to be processed in the EU and all other visitors to be processed in the US."
      - "Iceland Liechtenstein Norway Switzerland United Kingdom"
      - "Falkenstein Helsinki Nuremberg"
  - url: https://github.com/usefathom/fathom
    quotes:
      - "Fathom Lite is a previous and open-source version of Fathom Analytics (a paid, hosted Google Analytics alternative)."
      - "✗ Uses cookies"
  - url: https://usefathom.com/docs/events/overview
    quotes:
      - "Events currently include one required variable (the event name) and supports one optional parameter"
      - "Optional: options object (supported value: _value)"
  - url: https://usefathom.com/api/v1/events
    quotes:
      - "This endpoint was removed on 24 September 2026 and now returns 410 Gone. Track the event on your site, then use List events and Set event currency."
  - url: https://usefathom.com/docs/troubleshooting/features
    quotes:
      - "If you're looking for a feature and it's not on our website or in this support section, it's because it's doesn't exist."
  - url: https://fathom.ai
    quotes:
      - "Fathom AI Notetaker - Never Take Notes Again"
      - "FATHOM IS NOW PART OF SUPERHUMAN."
---

Fathom Analytics is a paid web analytics service that sets no cookies.[^2] Do not confuse it with [Fathom](https://fathom.ai), the AI notetaker for meetings, which is part of Superhuman.[^11] One script feeds one live dashboard of traffic, campaigns, conversions and revenue.[^2] It is run from Canada by Jack Ellis, who [bought out his co-founder](doc:fathom-analytics/history/timeline) in 2024.[^1] There is no free plan. Prices start at [[fact:fathom-analytics#plans_from]], and every plan has every feature.[^2]

## How it counts people

Fathom hashes the visitor's IP address and user agent together with the site's ID and a salt that changes at midnight UTC.[^3] The result stands for one address and browser on one site for one day. Colleagues with the same browser behind one office address can merge into one visitor, and a phone that moves from Wi-Fi to mobile data can become two. Someone who comes on Monday and Tuesday is two visitors,[^4] so a weekly or monthly total is a sum of daily visitors and counts regulars again each day. No report can show returning visitors, retention or a journey that lasts more than a day.

The day in that rule is a UTC day. If your site reports in another time zone, midnight UTC falls inside your day, and one person who visits on both sides of it can count twice.[^3]

Within those limits the counts are exact, not estimated.[^4]

## Data location

Visitors from the EU, the UK, Iceland, Liechtenstein, Norway and Switzerland are processed on servers in Falkenstein, Helsinki and Nuremberg, and everyone else in the US.[^6] That covers the step where the IP address is hashed. The resulting records of all visitors, Europeans included, are stored on servers in the US.[^5] If your policy requires that analytics data stay in the EU, or that the vendor be European, Fathom, a Canadian company, does not meet it.[^5] [Privacy, GDPR and consent](doc:fathom-analytics/setup/consent) covers what this means for your notice.

## When it fits

It suits a site that wants traffic and conversion numbers anyone can read without training. It also suits agencies, because every plan includes [[fact:fathom-analytics#sites_included]] sites and unlimited team members.[^2] Old Google Analytics reports can be imported.[^2]

## When to use something else

- **You want to host it yourself.** The service is hosted only. Its open-source ancestor, Fathom Lite, is an older program that uses cookies.[^7]
- **You need to send data from a server or an app.** The API reports and manages; the endpoint that created events was removed in September 2026, and Fathom's answer is to track the event on the site.[^9]
- **You need event properties.** An event has a name and at most a value.[^8]
- **You need user IDs, cohorts or audiences for ads.** Fathom's documentation has none of these, and it says a feature that is not documented does not exist.[^10]

Start with [installing the script](doc:fathom-analytics/setup/install).
