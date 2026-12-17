---
title: Several domains and rollup views
summary: A Pirsch dashboard only accepts its own hostname; add an additional domain to accept another host, and use data-domain to also send each hit to a rollup dashboard, which counts again toward your allowance.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.pirsch.io/advanced/domains-rollup
  - https://docs.pirsch.io/get-started/frontend-integration
  - https://docs.pirsch.io/privacy
  - https://docs.pirsch.io/advanced/traffic-filter
order: 5
---

Each Pirsch dashboard accepts traffic only for its configured hostname and identification code. `sub.example.com` is a different website from `example.com` unless you say otherwise.

## One dashboard for several hosts

In the dashboard's settings, add the other host (for example `sub.example.com`) as an **additional domain**. Then the same snippet, with the main dashboard's `data-code`, can run on both, and both report into one dashboard. Pages with the same path on both hosts are merged.

## Rollup views

To keep a dashboard per site and also see a combined one:

1. Create the rollup dashboard, for example `rollup.example.com`.
2. Add each site's hostname to the rollup dashboard as an additional domain.
3. On each site, add `data-domain` with the rollup's hostname and identification code:

```html
<script defer src="https://api.pirsch.io/pa.js"
    id="pianjs"
    data-code="SITE_IDENTIFICATION_CODE"
    data-domain="rollup.example.com:ROLLUP_IDENTIFICATION_CODE"></script>
```

Several targets are comma-separated. `data-path-prefix="/one,/two"` gives each target its own prefix so pages from different sites do not merge.

Every duplicate hit counts toward your monthly page view limit, so a rollup doubles the cost of the traffic it covers. A self-hosted Pirsch proxy can fan out to several dashboards with one request from the browser.

## Visitors across domains

Pirsch's hash includes a per-website salt by design, so a person who moves between two dashboards' sites is a separate visitor on each. Within one dashboard that accepts several hosts, Pirsch's docs do not say whether a visit is kept across the hosts; we could not confirm it.
