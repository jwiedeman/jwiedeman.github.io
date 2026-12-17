---
title: Roles
summary: LogRocket has three built-in roles, Admin, Developer and Guest, that see every project; on Pro, Admins can create custom roles limited to chosen projects and to replay, network or body access.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/docs/user-management
  - https://docs.logrocket.com/docs/role-based-access
  - https://docs.logrocket.com/docs/audit-logging
  - https://docs.logrocket.com/docs/single-sign-on-section
  - https://logrocket.com/pricing
order: 1
---

| Role | Can do | Seat |
|---|---|---|
| **Admin** | Everything: billing, projects, roles, recording settings, deleting sessions, GDPR deletions, audit log | Yes |
| **Developer** (default) | Dashboards, issues, metrics, replay and most settings; not billing, inviting people or deleting projects | Yes |
| **Guest** | Watch a session from a direct link; no dashboard or search | No |

Built-in roles always cover all projects. Developers see network request and response bodies, so anything your [sanitizers](doc:logrocket/setup/masking) leave in is visible to every Developer.

## Custom roles (Pro)

On Pro (called Professional in parts of LogRocket's docs), Admins open **Settings → Team Roles**, click **Add Role**, and choose:

- **Projects**: all, or selected ones.
- **Permissions**: session playback; the developer pane; the network pane; request and response bodies; dashboard and search; custom dashboards; issues; surveys; general settings; inviting users.

Permissions apply to every project the role covers, and a person can hold several roles. Any role can be the default for new members. Use a custom role to let support staff watch replays without seeing request bodies.

## Audit log

Pro includes an audit log, on by default, that records who watched, downloaded or deleted which sessions, who changed settings and roles, and GDPR exclusions. Only Admins can view it or turn it off.

## Single sign-on

Admins can require Google sign-in for a domain. Anyone who signs in with Google using that domain then joins by opening a link into your organization, and invitations are switched off.

How to [add someone](doc:logrocket/admin/add-users) and [remove someone](doc:logrocket/admin/remove-users).
