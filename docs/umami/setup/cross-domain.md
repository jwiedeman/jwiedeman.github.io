---
title: Several domains
summary: Sessions in Umami belong to one website ID, so the same visitor on two websites is two sessions; use one website ID across domains to join them, data-domains to limit where the script runs, and teams or boards to view several sites together.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/umami-software/umami/blob/master/src/lib/collection-session.ts
  - https://umami.is/docs/tracker-configuration
  - https://umami.is/docs/distinct-ids
  - https://umami.is/docs/using-boards
order: 5
---

Umami has no cross-domain linking parameter and no cookie to carry. The session ID is a hash that includes the website ID, so whether two domains share visitors depends only on whether they share a website ID.

| You want | Do this |
|---|---|
| One journey across `example.com` and `checkout.example.net` | Use the same `data-website-id` on both. The same browser and IP produce the same session on both domains, since the hash does not include the hostname |
| Separate dashboards per domain | Add each as its own website. The same person counts once on each |
| Staging and localhost kept out | `data-domains="example.com,www.example.com"` on the script tag; it only runs on those hostnames |
| Logged-in users joined across websites | Send the same [Distinct ID](doc:umami/setup/consent#distinct-ids) on each website |

When two domains share one website ID, filter or break down reports by hostname to separate them. Pages with the same path on both domains otherwise appear together.

Boards let you place reports from several websites on one page, without merging their visitors.
