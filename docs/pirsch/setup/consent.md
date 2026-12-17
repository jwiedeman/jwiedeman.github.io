---
title: Privacy and consent
summary: Pirsch sets no cookies, never stores IP addresses and rotates its per-site salt daily, and says it needs no consent banner; it keeps user agents for up to 30 days, offers a DPA, and publishes a privacy-policy paragraph to adapt.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.pirsch.io/privacy
  - https://docs.pirsch.io/advanced/events
  - https://docs.pirsch.io/advanced/traffic-filter
  - https://docs.pirsch.io/get-started/frontend-integration
order: 4
---

## What Pirsch stores

| Data | Note |
|---|---|
| Page path | Not the full URL |
| Referrer, UTM source, medium, campaign, content, term | |
| Language, time of visit | |
| Browser, operating system, device type | Derived from the user agent |
| Country, city | Derived from the IP address |
| Screen size | Script integration only |
| User agent | Kept separately from page views for up to 30 days |

The IP address is used for the visitor hash and location lookup and is never stored or logged. The hash combines IP, user agent and a salt that is different for each website and rotates daily, so visitors cannot be matched across sites or recognized after 24 hours.

Pirsch describes itself as GDPR, CCPA and PECR compliant without cookies or consent. That is the vendor's position; whether it holds for your site is a question for your own legal review.

## Keep personal data out

The parts you control are what you send: event metadata must not contain personal data, and query strings can carry emails or tokens. `data-disable-query` drops all query parameters (including UTM tags), and `data-exclude` keeps whole pages out.

## Paperwork

Pirsch provides a data processing agreement in English and German and names Hetzner Online GmbH as its subprocessor. Its docs include a privacy-policy paragraph in English and German, which it says is a template, not legal advice.

## Exclude traffic

On the site's **Filter** settings page you can block IP addresses and CIDR networks (for your office), countries and pages, and restrict accepted hostnames with a whitelist that takes `*` wildcards. Changes take a few minutes to apply. Bots and most data-center IP ranges are filtered automatically.
