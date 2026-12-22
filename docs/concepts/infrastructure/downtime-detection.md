---
title: "Uptime monitoring"
group: "Servers"
order: 4
summary: "What to check, how often and from where, so that you learn about an outage before your customers tell you."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html
    quotes:
      - "HTTPS health checks don't validate SSL/TLS certificates, so checks don't fail if a certificate is invalid or expired."
      - "the endpoint must respond with an HTTP status code of 2xx or 3xx"
      - "The string must appear entirely in the first 5,120 bytes of the response body"
      - "If more than 18% of health checkers report that an endpoint is healthy, Route 53 considers it healthy."
  - url: https://docs.cloud.google.com/monitoring/uptime-checks
    quotes:
      - "Identify at least three checkers for your uptime check."
      - "Uptime checks fail when a URL has an invalid certificate."
  - url: https://uptimerobot.com/pricing/
    quotes:
      - "Free includes 5-minute intervals and basic status pages."
      - "SSL monitoring is included only in paid plans."
      - "Paid plans add location-specific monitoring"
  - url: https://sre.google/sre-book/availability-table/
    quotes:
      - "99.9% 8.76 hours 2.16 hours 43.2 minutes"
      - "99.99% 52.6 minutes 12.96 minutes 4.32 minutes"
      - "99% 3.65 days 21.6 hours 7.2 hours"
  - url: https://sre.google/sre-book/monitoring-distributed-systems/
    quotes:
      - "Every page should be actionable."
      - "it’s better to spend much more effort on catching symptoms than causes"
---

An uptime monitor requests your site from outside every few minutes and alerts you when it fails. The common mistake is to check only that the home page returns 200. Many outages pass that test: an expired certificate, a broken checkout, a blank page, or a copy served by the CDN while the server behind it is dead.

## What to check

| Check | Catches | Watch out for |
|---|---|---|
| Home page contains a certain phrase | Blank pages, error text sent with status 200, a parked domain | Pick a phrase that only the finished page contains. AWS Route 53 searches only the first 5,120 bytes[^1] |
| A page the CDN never caches, which also queries the database | A dead origin behind a working CDN | Keep it cheap, and reveal no details on it |
| The step that earns money: add to cart, or a form | Failures in one part of the site | A scripted check must not create real orders or leads |
| Certificate | Expiry and chain faults | Some monitors ignore bad certificates (see below) |
| Domain registration and DNS | [Expiry](doc:concepts/infrastructure/domain-expiry), and records changed by mistake | Warn weeks ahead, not on the day |

**HTTPS does not mean the certificate is checked.** Route 53 health checks do not validate certificates and stay green when one has expired.[^1] Google Cloud's uptime checks can validate it, and then fail on an invalid one.[^2] UptimeRobot includes certificate monitoring only in paid plans.[^3] Look up what yours does. [Certificates are getting shorter](doc:concepts/infrastructure/ssl-certificates), so this will fail more often.

## How often, and from where

The interval is the longest you may wait before the first failed check. A free plan that checks every five minutes, such as UptimeRobot's,[^3] can miss a three-minute outage entirely. One minute is reasonable for a shop.

Use several locations and require more than one to agree. A single failure from a single place is usually the network in between. Google asks you to choose at least three checkers.[^2] Route 53 calls a site healthy as long as more than 18% of its checkers can reach it,[^1] so a regional outage may raise no alarm there. If one country matters to you, set up a check for it.

Monitors come from data centers, and firewalls sometimes block them. Allow their published addresses. Exclude their visits from analytics as well, since a check that runs a real browser also runs your tags.

## What the percentages mean

| Uptime | Down per month | Down per year |
|---|---|---|
| 99% | 7.2 hours | 3.65 days |
| 99.9% | 43.2 minutes | 8.76 hours |
| 99.99% | 4.32 minutes | 52.6 minutes |

The figures come from Google's reliability handbook.[^4] When a host promises 99.9%, read what is excluded and what you get if it fails. A credit on the hosting bill does not cover lost sales.

## Alerts that people still read

Alert on what visitors experience, not on every possible cause. Each alert that wakes someone should need an action.[^5] In practice:

- Site or checkout down: phone or SMS, to two people.
- Slow pages, a certificate or domain with three weeks left: email or chat.
- High CPU while the site is fast: a graph, no alert.

Send alerts through something that does not depend on the site. Email on the same domain fails together with its DNS. Host a status page elsewhere for the same reason.

## During and after an outage

1. Confirm from another network, for example a phone without Wi-Fi.
2. Ask what changed: a release, DNS, a certificate, a plugin. Undo it first and study it later.
3. If the host or CDN is at fault, check its status page and post on yours.
4. Pause paid campaigns if it will last. They keep charging for clicks to a dead page.
5. Afterwards, write down the start and end times and add a note in your analytics. The gap will otherwise puzzle someone who compares years.

[Server errors](doc:concepts/infrastructure/server-errors#what-google-does) explains how Google treats a site that is down.
