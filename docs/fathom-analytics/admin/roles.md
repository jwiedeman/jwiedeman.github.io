---
title: Roles
summary: Fathom has four roles (Viewer, Editor, Admin and the Owner who pays); Viewers and Editors can be limited to chosen sites, Admins see every site, and only the Owner handles billing.
status: proven
checked: 2026-12-22
sources:
  - url: https://usefathom.com/docs/features/teams
    quotes:
      - "See dashboards and download CSVs for their sites. They can't change anything."
      - "manage their sites: settings, goals, milestones, saved views, share links, data removals, imports, exports and integrations."
      - "Everything an editor can do on every site, plus add and delete sites, invite and remove viewers and editors, and manage the team's email reports and API keys."
      - "Everything, plus billing, inviting and managing admins, moving a site to another account, and closing the account."
      - "Admins always see every site in the team. Viewers and editors see all sites, or only the sites you pick."
  - url: https://usefathom.com/docs/features/teams
    quotes:
      - "Each account has one team. If you need a separate team for each department or client, talk to us."
      - "The Team page lists your team's activity (the team audit log), newest first. You and your admins can see it."
      - "We keep it for 365 days."
      - "if the owner's subscription ends, or the account is locked for staying over its plan limit, members can't open the team's sites until the account is active again."
  - url: https://usefathom.com/docs/features/api
    quotes:
      - "Editors and viewers on a team can't open its API page."
      - "A key an admin creates belongs to the team, not to them: it only reaches the team's sites, and it keeps working if they leave."
  - url: https://usefathom.com/docs/features/shared-dashboards
    quotes:
      - "Go to Settings, click on your site name, and open the Sharing tab."
      - "Share links: a separate link for each person, with an optional password and expiry date. You can revoke one link without changing the others."
      - "They can change the date range, apply filters and download the dashboard, but they can't change any settings or see your other sites."
      - "Each site can have up to 100 share links."
      - "Legacy sharing: one share URL and one password for everyone. Our WordPress plugin uses this."
      - "Public: your dashboard is public on the internet to anyone who has the share URL."
order: 2
---

Each role includes everything in the one above it.[^1]

| Role | Adds | Sites |
|---|---|---|
| **Viewer** | See dashboards and download CSVs | All, or ones you pick |
| **Editor** | Site settings, goals, milestones, saved views, share links, data removals, imports, exports, integrations | All, or ones you pick |
| **Admin** | Add and delete sites, invite and remove Viewers and Editors, manage the team's email reports and API keys | Always all |
| **Owner** | Billing, inviting and managing Admins, moving a site to another account, closing the account | All |

An Admin can delete a site, and [deleting a site](doc:fathom-analytics/admin/data-retention#how-long-data-is-kept) destroys its data at once. Give that role to few people. Someone who only edits settings and exports data needs Editor.

An agency cannot give each client a separate team: an account has one, and Fathom asks you to contact it if you need more. Use Viewer or Editor with **Specific sites** instead.[^2]

Only the Owner and Admins can open the API page. A key made by an Admin belongs to the team and keeps working after they leave.[^3]

The Team page has an activity log of invitations, role changes, sites, share links and keys. The Owner and Admins can see it, and it goes back 365 days.[^2]

Everyone depends on the Owner's bill. If the subscription ends or the account locks, members cannot open the sites until it is active again.[^2]

## Access without a login

For a client who only wants to look, open the site's **Sharing** tab in Settings and make a share link. Each link can have its own password and expiry date and can be revoked alone, up to 100 per site. The person can filter and download that dashboard, and cannot see your other sites.[^4]

The same tab has **Legacy sharing**, one address for everyone, either behind a single shared password or public. Fathom's WordPress plugin still needs it.[^4] For people, use the links.

To give someone a role, see [Add a user](doc:fathom-analytics/admin/add-users).
