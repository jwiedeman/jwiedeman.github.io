---
title: Remove a user
summary: An Admin or Owner removes the person in Settings → Organization → Members; also revoke their personal API keys and, with SSO or SCIM, remove them in your identity provider.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/settings/access-control
  - https://posthog.com/docs/settings/organizations
  - https://posthog.com/docs/settings/authentication/scim
  - https://posthog.com/docs/settings/authentication/sso
order: 5
---

1. Open [[fact:posthog#members_path]].
2. Find the person in the member list and remove them. PostHog's docs say members are managed here but do not describe the exact buttons, so we do not name them.

Only Admins and Owners can remove members. The last Owner cannot leave; transfer ownership first.

## Also do this

- **Personal API keys.** Keys belong to users. Admins and Owners can list every personal API key with access to the organization in organization settings; check the person's keys and the services that use them.
- **Identity provider.** With SCIM, removing the person from the PostHog app in your identity provider deactivates their PostHog account. With just-in-time SSO, remove them from your identity provider too, or they can sign in and join again.
- **Project or resource rules.** To take away one project only, set a No access rule for them on that project instead of removing them.

PostHog's documentation does not say what happens to dashboards and insights the person created. Check before removing someone who owns important ones.
