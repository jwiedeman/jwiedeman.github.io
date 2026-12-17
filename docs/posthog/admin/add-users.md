---
title: Add a user
summary: In Settings → Organization → Members, create an invite for the person's email; it is valid for 3 days, and they join as a Member unless you choose a higher level.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/settings/organizations
  - https://posthog.com/docs/settings/access-control
  - https://posthog.com/docs/settings/authentication/sso
  - https://posthog.com/docs/settings/authentication/scim
order: 4
---

1. Open [[fact:posthog#members_path]].
2. Click **Invite** and enter the email address. You can only invite at or below your own level.
3. Send. PostHog Cloud emails the invite; on a self-hosted instance without email, copy the invite link and send it yourself.

The invite works for 3 days and only for that email address. The person signs in or creates an account and joins. Existing members are emailed when someone joins, unless that notification is turned off. Seats are free.

By default any member can invite. Admins and Owners can turn off **Members can invite**.

If the organization restricts projects with access control, also give the person access to the right projects (Settings → Project → Access control), or they will see none.

## Change a level

In Members, change the person's level. Only Admins and Owners can. Only an Owner can transfer ownership.

## Larger teams

- **SSO with a verified domain** lets people from your domain join automatically (just-in-time provisioning) and can force SSO sign-in. Domains are verified with a DNS `TXT` record.
- **SCIM** creates and deactivates accounts from your identity provider.
- An organization can be set so its members cannot belong to any other organization.

## If it does not work

- **Invite expired.** Send a new one.
- **They signed up separately.** They created their own organization. They can accept your invite from the project switcher, where pending invites appear.
- **They can join but see no data.** Project default is No access; add a project rule.
