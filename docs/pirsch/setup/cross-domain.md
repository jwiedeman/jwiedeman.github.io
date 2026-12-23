---
title: Several domains and rollup views
summary: "Add a second host to a dashboard as an additional domain to report both together, or use data-domain to copy each hit to a rollup dashboard, which counts again toward your allowance."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.pirsch.io/advanced/domains-rollup
    quotes:
      - "A Pirsch dashboard will only accept traffic for its configured domain and identification code."
      - "(wildcards with asterisks * also work)"
      - "you will need to add example.com to your rollup.example.com dashboard"
      - "separated by :."
      - "Duplicate page views and events count towards your monthly limit."
      - "If you have fewer prefixes than rollup domains, the last one is used for subsequent requests."
      - "rollup views group pages by path"
      - "Referrers for additional domains will not be counted."
      - "The other way around, it will still be tracked."
      - "You'll need a client to make the same requests as above from your server."
  - url: https://docs.pirsch.io/advanced/proxy
    quotes:
      - "send data to multiple dashboards with a single request to the proxy"
  - url: https://docs.pirsch.io/privacy
    quotes:
      - "creating different fingerprints for each domain"
  - url: https://raw.githubusercontent.com/pirsch-analytics/pirsch/master/pkg/ingest/session/session.go
    quotes:
      - "request.VisitorID = s.fingerprint(request.UserAgent, request.IP, request.Salt)"
      - "session := s.getSession(request.SiteID, request.VisitorID, request.Time)"
      - 'if request.Referrer != "" && request.Referrer != session.Referrer {'
      - "if session == nil || s.referrerOrCampaignChanged(request, session) {"
  - url: https://docs.pirsch.io/get-started/statistics
    quotes:
      - "This is only relevant when sending data from multiple domains to a single dashboard"
  - url: https://docs.pirsch.io/advanced/cf-workers
    quotes:
      - "access key of the rollup view dashboard"
order: 5
---

A dashboard accepts traffic only for its own hostname and identification code.[^1] There are two ways to combine sites.

| You want | Do this | Cost |
|---|---|---|
| One report for a site and its subdomains | Additional domain | Each hit counts once |
| A report per site and a combined one | Additional domain and `data-domain` | Each hit counts once per dashboard[^1] |

## One dashboard for several hosts

In the settings of the main dashboard, add the other host, for example `sub.example.com`, as an additional domain. Wildcards such as `*.example.com` work. Then use the main dashboard's snippet, with the same `data-code`, on every host.[^1]

Pages are grouped by path, so `/contact` on both hosts becomes one row.[^1] Filter by the **Hostnames** statistic to separate them.[^5]

## Rollup views

1. Create the rollup dashboard, for example `rollup.example.com`.
2. In the rollup dashboard, add each site's hostname as an additional domain. The setting belongs on the receiving side.[^1]
3. On each site, add `data-domain` with the rollup's hostname and identification code, separated by a colon:[^1]

```html
<script defer src="https://api.pirsch.io/pa.js"
    id="pianjs"
    data-code="SITE_IDENTIFICATION_CODE"
    data-domain="rollup.example.com:ROLLUP_IDENTIFICATION_CODE"
    data-path-prefix="/site-one"></script>
```

Separate several targets with commas. `data-path-prefix` keeps equal paths from different sites apart in the rollup, and does not change them on the site's own dashboard. With several targets, give one prefix for each; if there are too few, the last one is reused.[^1] We did not run this sample.

On a server integration, make a client for each dashboard and send the hit to both.[^1][^6] A [self-hosted proxy](doc:pirsch/setup/server-side#proxy-the-script-instead) can copy hits too, so the browser makes only one request.[^2]

## Visitors who move between sites

With separate dashboards, one person is a different visitor on each, because the hash is different for every site.[^3]

Within one dashboard, it is the same visitor on every host. Pirsch's documentation does not say so, but in the open-source core the visitor is a hash of user agent, IP address and salt, and the session is looked up by site and that hash; the hostname is not part of it.[^4]

Whether the session continues depends on the direction. Going from the additional domain to the main one, the referrer is ignored; going the other way, it is recorded.[^1] So your own main site can appear among the referrers. The core also starts a new session when a hit arrives with a different referrer,[^4] so a click from the main site to the additional one probably counts as a second session. We did not test this on the hosted service.
