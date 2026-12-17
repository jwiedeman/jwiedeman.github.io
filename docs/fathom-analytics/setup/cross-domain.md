---
title: Several domains on one site
summary: Turn on Multi domains in a site's settings to send several domains or subdomains to one dashboard and filter by domain; choose Combined to keep one visit across them, or Separate for multi-tenant apps.
status: reviewed
checked: 2026-12-16
sources:
  - https://usefathom.com/docs/features/multi
  - https://usefathom.com/docs/troubleshooting/hashes-salts
  - https://usefathom.com/docs/script/multiple-site-ids-one-website
  - https://usefathom.com/docs/features/all-sites
order: 4
---

By default a Fathom site expects one domain. To use the same Site ID on several domains or subdomains:

1. Go to **Settings**, click the site, and set **Multi domains** to **Enabled**.
2. Choose how visits are counted:

| Option | A visitor who goes from `example.com` to `shop.example.com` | Use it for |
|---|---|---|
| **Combined** | One visitor, one visit across the domains | A marketing site, app and docs that belong together |
| **Separate** | A separate visit on each domain | Multi-tenant apps where each customer has their own domain |

3. Put the same script, with the same `data-site`, on every domain.

A **Domains** tab then appears in the dashboard's Content box. Click a domain to filter the whole dashboard to it.

## What it does not do

Fathom has no cookie or URL parameter to carry a visitor between sites with different Site IDs, and its visitor signatures include the site's identity, so the same person on two Fathom sites is two unrelated visitors. Combined mode only joins domains that share one Site ID. Signatures also reset daily, so no setting joins visits across days.

The reverse also works: to give sections of one website their own dashboards, Fathom documents setting `data-auto="false"` and calling `fathom.setSite('SITE_ID')` before `fathom.trackPageview()` on each section's pages. Each page view then goes to one site only. For a total across sites, Fathom's All sites view sums them.
