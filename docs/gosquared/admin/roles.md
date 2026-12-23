---
title: Roles
summary: Each GoSquared project has one Project Owner, then Admins who manage the team and project settings, and Users who see the dashboards; there is no read-only role, and every User can create API keys.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.gosquared.com/support/articles/1592001-team-permissions
    quotes:
      - "There are 3 levels of access to GoSquared; Project Owner, Admin & User."
      - "Analytics dashboards (Now/Trends/Ecommerce)"
      - "Add/remove integrations"
      - "Manage a list of blocked IP addresses"
      - "Generate API keys"
      - "Add/remove shared team members"
      - "Toggle Secure Mode on/off"
      - "Change the currency of the Ecommerce dashboard"
      - "Each project can only have one owner."
      - "The project owner is the person who first set up the project with their GoSquared account."
      - "Manage the subscription and billing"
      - "Switch Team Members between User or Admin access"
  - url: https://www.gosquared.com/support/articles/1591971-general-project-settings
    quotes:
      - "Only the project owner can edit this information."
  - url: https://www.gosquared.com/support/articles/1353564-block-visitor-ips-and-bots
    quotes:
      - "Only the GoSquared site owner can turn on automatic bot blocking."
  - url: https://www.gosquared.com/support/articles/2232418-team-sharing
    quotes:
      - "You can also select which level of access to give your team-mate, between Shared or Admin."
      - "Only project admins can add/remove team members."
  - url: https://www.gosquared.com/support/articles/1647628-what-is-the-gosquared-api
    quotes:
      - "API Keys are associated to Users, not to projects."
  - url: https://www.gosquared.com/legal/terms/
    quotes:
      - "not transfer any part of your account"
order: 2
---

GoSquared has three roles, set separately on each project.[^1]

| Role | Can do |
|---|---|
| **User** (called Shared when you invite someone) | See the dashboards and Contacts, get email reports, use Inbox, add and remove integrations, manage notification triggers and blocked IP addresses, create API keys |
| **Admin** | Everything a User can, plus add and remove team members, change the project's name, address and time zone, turn Secure Mode on or off, set the ecommerce currency |
| **Project Owner** | Everything, plus billing, deleting the project, and switching people between User and Admin |

There is one owner per project: the person who first set it up.[^1] Set projects up from an account the business controls, not from a contractor's login. GoSquared documents no way to change the owner, and its terms bar transferring any part of an account.[^6]

## What to watch for

- **There is no read-only role.** Anyone you invite can remove an integration, block an IP address or create an API key.[^1]
- **Admins can create Admins.** The inviter picks Shared or Admin when adding someone.[^4] Changing the role of a person already on the team is left to the owner.[^1]
- **API keys follow the person**, not the project.[^5] See [Remove someone](doc:gosquared/admin/add-users#remove-someone).
- **Only the owner can turn on automatic bot blocking**, although every User can block single addresses.[^3]
- **The help center disagrees with itself about project details.** The permissions article lets Admins change the name, address and time zone.[^1] The settings article says only the owner can.[^2] If an Admin finds the fields locked, ask the owner.

To add people, see [Add and remove users](doc:gosquared/admin/add-users).
