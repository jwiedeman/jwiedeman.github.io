---
title: Privacy and consent
summary: "Pirsch sets no cookies and says it needs no consent banner. It keeps user agents for up to 30 days, and since December 2026 has a per-dashboard option for request and IP logging that its privacy page does not mention."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.pirsch.io/privacy
    quotes:
      - "We do not use cookies."
      - "User-Agent header (separate from a page view for up to 30 days)"
      - "Visited page (only the path, not the full URL)"
      - "Screen size (frontend only)"
      - "It is also rotated once per day"
      - "The visitor's IP address is never stored or logged!"
      - "making Pirsch fully GDPR, CCPA, and PECR compliant"
      - "Hetzner Online GmbH (added in 2020)"
      - "You can download and sign the latest version in English or German."
      - "we're not legally responsible for any privacy risks on your site"
  - url: https://pirsch.io/privacy-friendly-analytics
    quotes:
      - "your website needs no cookie-consent banner for analytics"
      - "The IP address and User-Agent are never stored"
  - url: https://docs.pirsch.io/changelog
    quotes:
      - "added options to disable/enable request/IP logging for individual dashboards"
      - "3.0.11 ​ Release: 2026-12-03"
  - url: https://raw.githubusercontent.com/pirsch-analytics/pirsch/master/pkg/ingest/pipe_options.go
    quotes:
      - "LogIP will log the request IP in the Storage if set to true."
      - "LogRequest will enable request logging if set to true, including the User-Agent, header, visitor ID"
  - url: https://docs.pirsch.io/advanced/events
    quotes:
      - "You must ensure that no Personally Identifiable Information (PII) is sent within a metadata field."
  - url: https://docs.pirsch.io/get-started/frontend-integration
    quotes:
      - "data-disable-query removes all query parameters from the URL, including UTM parameters."
      - "You can exclude one or more pages by specifying the data-exclude attribute."
  - url: https://docs.pirsch.io/api-sdks/api-v1
    quotes:
      - "\"screen_width\": 1920,"
  - url: https://docs.pirsch.io/advanced/traffic-filter
    quotes:
      - "exclude traffic for specific IP addresses, networks, countries, hostnames, and pages"
      - "It may take a few minutes for them to take effect."
      - "*example.com will match any subdomain of example.com and example.com itself."
order: 4
---

## What Pirsch stores

Pirsch's privacy page lists these data points:[^1]

| Data | Note |
|---|---|
| Page path | Not the full URL |
| Referrer and the five UTM values | |
| Language, time of visit | |
| Browser, operating system, device type | From the user agent |
| Country, city | |
| Screen size | The page says script only, but the API accepts it too[^7] |
| User agent | Kept apart from page views for up to 30 days |

The visitor is recognized by [a hash that resets daily](doc:pirsch#how-it-counts-people), not by a cookie.[^1]

## Is a banner needed?

Pirsch says no: it calls itself compliant with GDPR, CCPA and PECR[^1] and tells customers they need no cookie banner for analytics.[^2] That is the vendor's view of its own product, not a ruling. No cookies is not the same as no personal data: the server still receives each visitor's IP address to compute the hash, which is a form of [fingerprinting](doc:concepts/consent-and-privacy/fingerprinting). Have whoever is responsible for privacy at your company decide.

## The IP logging option

The privacy page says the IP address "is never stored or logged".[^1] The changelog for December 3, 2026 adds options to turn request and IP logging on or off for individual dashboards.[^3] The open-source core shows what such a log can hold: the user agent, headers and visitor ID, and the IP address if a second switch is on.[^4]

We found nothing in Pirsch's documentation about where the option is or how it is set by default. Before you repeat the "never stored" sentence in your own privacy policy, look for the setting on your dashboard and ask support how it is set.

Pirsch's pages also disagree about the user agent. A product page says it is never stored;[^2] the privacy page says up to 30 days.[^1] Use the longer answer in your records.

## Keep personal data out

- Event metadata must not contain personal data.[^5]
- If your URLs carry email addresses or tokens, `data-disable-query` removes all query parameters before sending, and UTM tags with them. `data-exclude` skips whole pages.[^6] Both are [script options](doc:pirsch/setup/install#script-options); on a server integration, clean the URL yourself.

## Paperwork

Pirsch offers a data processing agreement in English and German and names one subprocessor, Hetzner Online GmbH. It also has a paragraph for your privacy policy in both languages, for which it takes no legal responsibility.[^1]

## Exclude traffic

The **Filter** settings page blocks IP addresses, networks, countries and pages, and can restrict which hostnames are accepted. Changes take a few minutes.[^8] In the hostname list, `*example.com` covers the domain and its subdomains, while `*.example.com` leaves out the domain itself.[^8]
