---
title: Roles
summary: Plausible teams have five roles (Owner, Admin, Editor, Billing, Viewer) for all of a team's sites, plus Guest Editor and Guest Viewer for single sites; keep at least two Owners.
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/docs/users-roles
    quotes:
      - "you can choose between five different roles"
      - "Owner can manage the team, sites, their own API keys, 2FA enforcement, SSO and the subscription. An owner can also delete the team"
      - "Admin can manage team members, sites and their own API keys"
      - "Editor can view all stats dashboards, change site settings and manage their own API keys"
      - "Billing can manage the subscription, payments, invoices and their own API keys"
      - "Viewer can view the stats dashboards of sites that the team owns but cannot create API keys"
      - "Guest Editor gets access to the stats dashboard and can manage the site settings"
      - "Guest Viewer gets access to the stats dashboard only"
      - "Guest Viewers and Guest Editors cannot create keys for a team where they only have access to individual sites."
      - "Any Plausible team member can connect an AI assistant, including Viewers."
      - "Admins cannot promote themselves or other members to Owner."
      - "We recommend giving at least two people in your organization the Owner role"
      - "You can also invite external collaborators as guests and give them access to specific sites only."
      - "You can be a member of multiple teams with a single Plausible login"
      - "Each team has its own subscription and billing"
      - "The same person counts once even if they are a member of the team and a guest on multiple sites."
  - url: https://plausible.io/docs/shared-links
    quotes:
      - "can view the stats dashboard without having a Plausible Analytics account and without needing to log in"
      - "You can only set the password when creating the shared link"
      - "People who view a shared link do not count toward your team member limit."
      - "Viewers won't be able to remove that segment from the dashboard."
order: 2
---

Plausible gives permissions through seven roles, five for a team and two for guests.[^1] Access comes in two shapes. **Team members** get a role across every site the team owns. **Guests** get access to one site.[^1]

| Role | Can[^1] | Give it to |
|---|---|---|
| **Owner** | Everything: team, sites, subscription, 2FA enforcement, SSO, deleting the team | Two people |
| **Admin** | Manage members and sites; cannot make anyone Owner | Whoever runs the account day to day |
| **Editor** | See all dashboards and change site settings | People who set up goals and tracking |
| **Billing** | Subscription, payments and invoices | Finance |
| **Viewer** | See all dashboards; cannot create API keys | Most people |
| **Guest Editor** | One site: dashboard and its settings | An outside implementer |
| **Guest Viewer** | One site: dashboard only | A client or consultant |

Owner, Admin, Editor and Billing can create their own API keys for the team; Viewers and guests cannot. Any team member, Viewers included, can connect an AI assistant to the stats; guests cannot.[^1]

## Keep two Owners

Only an Owner can grant Owner, and Admins cannot promote themselves, so an account with one Owner is one resignation away from a support ticket. Plausible itself recommends two, each with their own login.[^1] If it is too late, see [When an Owner leaves](doc:plausible/admin/remove-users#when-an-owner-leaves).

## Limit someone to some sites

A team role covers all the team's sites. To limit a person to a few, make them a guest on each; they still count once toward the member limit. Or put the sites in a separate team, which has its own subscription. One login can belong to several teams.[^1]

## Read-only without a login

A shared link shows one dashboard to anyone who has it, without an account and without counting toward the member limit. You can lock it to a segment that viewers cannot remove. A password can only be set when you create the link, so to change it you make a new link.[^2]

To invite people, see [Add a user](doc:plausible/admin/add-users).
