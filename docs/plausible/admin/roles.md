---
title: Roles
summary: Plausible teams have five roles (Owner, Admin, Editor, Billing, Viewer) for all of a team's sites, plus Guest Editor and Guest Viewer for single sites; keep at least two Owners.
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/docs/users-roles
  - https://plausible.io/docs/subscription-plans
  - https://plausible.io/docs/shared-links
order: 2
---

Access comes in two shapes. **Team members** get a role across every site the team owns. **Guests** get access to one site.

| Role | Can | Give it to |
|---|---|---|
| **Owner** | Everything: team, sites, subscription, 2FA enforcement, SSO, deleting the team | Two people |
| **Admin** | Manage members and sites; cannot make anyone Owner | Whoever runs the account day to day |
| **Editor** | See all dashboards and change site settings | People who set up goals and tracking |
| **Billing** | Subscription, payments and invoices | Finance |
| **Viewer** | See all dashboards; cannot create API keys | Most people |
| **Guest Editor** | One site: dashboard and its settings | An outside implementer |
| **Guest Viewer** | One site: dashboard only | A client or consultant |

Owner, Admin, Editor and Billing can create API keys for the team; Viewers and guests cannot.

## Things to know

- **Keep two Owners**, each with their own login. Only an Owner can grant Owner, and Admins cannot promote themselves. If the only Owner is gone, Plausible has a recovery process, but it is slower than having a second Owner.
- **Teams need Growth or above.** Starter is a single-user plan.
- **No per-site roles for members.** A team member sees every site in the team. To limit someone to some sites, make them a guest on each, or put the sites in a separate team.
- **Read-only without a login.** A [shared link](https://plausible.io/docs/shared-links) shows one dashboard to anyone with the link (optionally password-protected) and does not count toward the member limit.

How to invite people is on [Add a user](doc:plausible/admin/add-users).
