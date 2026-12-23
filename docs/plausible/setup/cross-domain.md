---
title: Subdomains and multiple domains
summary: One Plausible site covers a domain and all its subdomains with the same snippet and keeps visits intact between them; separate domains cannot be joined, because there is no cookie or ID to carry across.
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/docs/subdomain-hostname-filter
    quotes:
      - "Insert that same tracking snippet on both the main domain name and all of its subdomains."
      - "The original referral source will stay attributed to that visitor even when the visitor moves from one of your subdomains to another."
      - "pages that share a path are grouped together by default"
      - "Break the Pages report down by URL to see every subdomain's pages side by side"
      - "Add each subdomain as its own site"
      - "a visitor who visits both example.de and example.nl will count as a unique visitor on each domain separately. This applies to any combined view as well."
      - "Install the same tracking snippet on all your country domains"
  - url: https://github.com/plausible/analytics/blob/v3.2.2/lib/plausible/ingestion/event.ex
    quotes:
      - "SipHash.hash!(salt, user_agent <> request.remote_ip <> domain <> root_domain)"
      - "PublicSuffix.registrable_domain(hostname) || hostname"
  - url: https://plausible.io/docs/consolidated-views
    quotes:
      - "Consolidated View is a Business plan feature."
      - "will appear automatically on the Sites page if you have a team with at least two sites"
      - "Imported data such as stats imported from Google Analytics or other sources is not included."
      - "Revenue goals are not supported"
      - "add your goals manually, just like you would on a regular site"
  - url: https://plausible.io/docs/script-update-guide
    quotes:
      - "In October 2025, we introduced an updated version of the Plausible tracking script."
      - "The new script no longer supports sending stats to multiple dashboards simultaneously. Continue using the old script if you need this functionality."
  - url: https://plausible.io/docs/outbound-link-click-tracking
    quotes:
      - "a click from www.yoursite.com to shop.yoursite.com is recorded as an outbound link click"
      - "Returning null drops the event before it's sent."
      - "If you use the outbound link click tracking feature, then these count towards your billable monthly pageviews."
order: 4
---

## Subdomains: one site

Add the root domain (`example.com`) as the site and put its snippet on `www.example.com`, `shop.example.com`, `docs.example.com` and so on. The visit continues as people move between them, so the original source stays attached to a conversion on another subdomain.[^1]

Two side effects to know about:

- **Same paths merge.** `/pricing` on the main site and `/pricing` on `docs.` appear as one row. Break the Pages report down by URL, or filter by **Hostname**, to separate them.[^1]
- **Links between your subdomains count as outbound clicks**, and those are billable events. To leave them out, return `null` for them from `transformRequest`; Plausible's outbound-link guide has the code.[^5]

If you would rather have a dashboard per subdomain, add each one as its own site with its own snippet.[^1] Then a move between them starts a new visit.

## Separate domains: no linking

`example.de` and `example.nl` cannot be joined into one journey, even when both send to the same Plausible site. The source code shows why: the visitor hash is built from the user agent, the IP address, the site's name in Plausible and the registrable domain of the page.[^2] A different registrable domain gives a different hash, so the visitor is counted once on each. This is part of the cookieless design, not a missing setting.

You can still see the domains together:

| Option | What you get |
|---|---|
| Same snippet on every domain | One dashboard for all of them. Use the hostname filter to look at one[^1] |
| A site per domain, plus the consolidated view (Business) | Separate dashboards and a summed one, which appears by itself once a team has two sites[^3] |

Neither removes duplicates: someone who visits both domains is two visitors.[^1] The consolidated view also leaves out imported data and revenue goals, and needs its other goals added by hand.[^3]

The script from before October 2025 could send each event to several dashboards at once. The current one cannot, and Plausible says to stay on the old script if you depend on that.[^4]
