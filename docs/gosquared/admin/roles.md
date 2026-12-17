---
title: Roles
summary: Each GoSquared project has one Project Owner, then Admins who manage the team and project settings, and Users who see everything else; all three can read the data and create API keys.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/support/articles/1592001-team-permissions
  - https://www.gosquared.com/support/articles/1647628-what-is-the-gosquared-api
  - https://www.gosquared.com/support/articles/1353564-block-visitor-ips-and-bots
order: 2
---

| Role | Can do | Cannot |
|---|---|---|
| **User** (also called Shared) | See all dashboards and Contacts; get email reports; use Inbox and broadcasts; manage the chat assistant, integrations, notification triggers and blocked IPs; create API keys | Manage the team or project settings |
| **Admin** | Everything a User can, plus add and remove team members, change the timezone, project name and address, turn Secure Mode on or off, and set the ecommerce currency | Billing, deleting the project, changing roles |
| **Project Owner** | Everything, plus billing, deleting the project, and switching people between User and Admin | |

There is exactly one owner per project: whoever created it. Ownership is tied to that person's account and its subscription.

## Things to know

- **There is no read-only role.** Every User can change integrations, triggers and blocked IPs, and can create API keys that read all data.
- Only the owner can turn on automatic bot blocking.
- API keys belong to the person who made them. When you remove someone, their keys stop working for your project, so anything built on them breaks.
- Admins can add people but only the owner can make someone an Admin.

To add people, see [Add and remove users](doc:gosquared/admin/add-users).
