---
title: Subdomains and multiple domains
summary: One Plausible site covers a domain and all its subdomains with the same snippet and keeps visits intact between them; separate domains cannot be joined, because there is no cookie or ID to carry across.
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/docs/subdomain-hostname-filter
  - https://plausible.io/docs/consolidated-views
  - https://plausible.io/data-policy
  - https://plausible.io/docs/script-update-guide
order: 4
---

## Subdomains: one site

Add the root domain (`example.com`) as the site and put its snippet on `www.example.com`, `shop.example.com`, `docs.example.com` and so on. Plausible keeps a visit going as people move between them, so the original source stays attached to a conversion that happens on another subdomain.

Pages with the same path on different subdomains are merged by default: `/pricing` on the main site and `/pricing` on `docs.` appear as one row. Break the Top Pages report down by full URL, or filter by **Hostname**, to separate them.

If you would rather have a dashboard per subdomain, add each subdomain as its own site with its own snippet. Then a move between them starts a new visit.

## Separate domains: no linking

`example.de` and `example.nl` cannot be joined into one journey. Plausible's visitor hash includes the site domain, and there is no cookie or URL parameter to carry anything across, so a visitor who moves from one to the other is a new visitor and a new visit, with your other domain as the referrer. This is a design choice tied to the cookieless model, not a missing setting.

What you can do:

- **Point several domains at one site.** The same snippet on several domains sends all their page views to one dashboard. Visitors are still counted separately per domain.
- **Consolidated views** combine several sites into one summed dashboard, again without joining visitors.

The pre-2025 script could send each event to several dashboards at once (`data-domain="a.com,b.com"`). The current script cannot; Plausible says to keep the old script if you depend on it.
