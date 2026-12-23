---
title: Pirsch Analytics
summary: "A German, cookieless web analytics service that counts visitors with a hash that resets daily and recommends sending page views from your server rather than from a script."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.pirsch.io/
    quotes:
      - "owned servers at Hetzner"
      - "documentation can be found by adding .md to the end of the path"
  - url: https://pirsch.io/blog/introduction/
    quotes:
      - "We are an independent two-person startup from Germany."
  - url: https://pirsch.io/pricing
    quotes:
      - "Starting at only $6 per month for 10,000 monthly page views."
      - "Events & Conversion Goals"
      - "Teams A/B Testing & Segmentation Custom Domains Custom Themes"
  - url: https://github.com/pirsch-analytics/pirsch
    quotes:
      - "This is the open-source core of Pirsch Analytics"
      - "AGPL-3.0 license"
      - "As we also offer a managed commercial solution with this library at its core"
  - url: https://docs.pirsch.io/privacy
    quotes:
      - "We do not use cookies."
      - "calculated from the visitor's IP address, the User-Agent header, and a salt"
      - "The salt ensures that the hash varies from site to site"
      - "It is also rotated once per day"
      - "The fingerprint for a visitors is reset after 24 hours"
  - url: https://docs.pirsch.io/get-started/statistics
    quotes:
      - "A visitor is only counted once within a 24 hour window."
      - "A session is valid for up to 30 minutes from the last time a visitor was seen."
  - url: https://raw.githubusercontent.com/pirsch-analytics/pirsch/master/pkg/ingest/session/session.go
    quotes:
      - "if session == nil || s.referrerOrCampaignChanged(request, session) {"
  - url: https://docs.pirsch.io/get-started/backend-integration
    quotes:
      - "The server-side integration is the recommended way to integrate Pirsch into your website as it cannot be blocked by the browser."
  - url: https://docs.pirsch.io/get-started/frontend-integration
    quotes:
      - "Our JavaScript snippet is the easiest way to integrate Pirsch into your website."
  - url: https://docs.pirsch.io/faq
    quotes:
      - "you can host Pirsch yourself by purchasing an Enterprise License"
      - "We block most data center IP addresses"
  - url: https://docs.pirsch.io/advanced/referrer-utm
    quotes:
      - "we don't store the original encrypted ID"
---

Pirsch is a hosted analytics service from Emvi Software GmbH, a company started by two founders in Germany,[^2] with its data on Hetzner servers there.[^1] It records page views, events and conversion goals[^3] without cookies.[^5] Prices start at [[fact:pirsch#plans_from]].[^3] The part that collects and stores the data is an open-source Go library under AGPL v3;[^4] the dashboard and the hosted service around it are the commercial product.

## How it counts people

Pirsch hashes the visitor's IP address, user agent and a salt. The salt differs per website and changes daily, so the hash resets after 24 hours.[^5] A visitor counts once within 24 hours, and a session ends after [[fact:pirsch#session_timeout]] without activity.[^6] In the open-source core, a session also ends early when the same person comes back through a different referrer or with different UTM values.[^7]

Because of the daily reset, a person who visits on five days of a month cannot be recognized as one person. Read weekly and monthly visitor totals as daily visitors added up, not as people.

## Script or server

Both work, and Pirsch recommends the server: your backend sends each page view to the API, so the browser cannot block it.[^8] The JavaScript snippet is easier to add[^9] and sees what only the browser knows, such as clicks on outbound links. See [installing the script](doc:pirsch/setup/install) and [sending from the server](doc:pirsch/setup/server-side).

## Who it suits

- Sites that want cookieless statistics from an EU company on EU hosting.
- Server-rendered sites whose readers block scripts, such as developer blogs.
- Agencies: [teams](doc:pirsch/admin/roles), themes and custom domains come with the Plus plan.[^3]

## When to use something else

- **You want to self-host for free.** Hosting the full product yourself takes a paid Enterprise license.[^10] Only the library is free.
- **You need to follow people across days**: retention, cohorts, logged-in journeys. The daily reset rules it out.
- **You upload conversions to ad platforms.** Pirsch replaces the `gclid` and `msclkid` click IDs with a generic label and does not keep the originals.[^11]
- **You planned to proxy the script with a hosting rewrite.** Pirsch then sees the host's IP address, and it blocks most data-center addresses.[^10] There are [other ways to proxy](doc:pirsch/setup/server-side#proxy-the-script-instead).

Every page of Pirsch's documentation is also available as Markdown: add `.md` to its path.[^1]
