---
title: Remove a user
summary: An Admin or Owner removes the person in Settings → Organization → Members. Their personal API keys stop working for your organization at once and their alerts stop at the next run, so move what the team needs first.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/settings/organizations
    quotes:
      - "Find this under Settings > Organization > Members"
      - "Find this under Settings > Organization > Security > Personal API key access."
      - "Note: This feature requires a plan that includes organization security settings."
  - url: https://posthog.com/docs/settings/access-control
    quotes:
      - "Managing members (changing roles, removing, etc.)"
      - "Leaving an organization"
      - "that analyst cannot access the project, even though their role grants access"
      - "Boost and Scale packages include access controls"
      - "Transferring organization ownership"
  - url: https://github.com/PostHog/posthog/blob/master/frontend/src/scenes/settings/organization/Members.tsx
    quotes:
      - "Remove from organization"
  - url: https://github.com/PostHog/posthog/blob/master/frontend/src/scenes/settings/organization/MemberOffboardingModal.tsx
    quotes:
      - "These keys will lose access to this organization and stop working immediately."
      - "You can still remove the member. Their public links and subscriptions will stay unchanged. Their MCP connections will still be disconnected."
      - "The user will no longer have access to this organization."
  - url: https://github.com/PostHog/posthog/blob/master/posthog/organization_offboarding.py
    quotes:
      - 'PublicResourceKind(kind="dashboard", identifier_field="id", name_field="name", url_path="dashboard")'
      - 'PublicResourceKind(kind="insight"'
      - 'PublicResourceKind(kind="notebook"'
      - 'PublicResourceKind(kind="recording"'
      - "resources.extend(alerts.list_member_offboarding_resources(self.organization_id, self.user_id))"
      - "resources.extend(subscriptions.list_member_offboarding_resources(self.organization_id, self.user_id))"
  - url: https://posthog.com/docs/api/service-accounts
    quotes:
      - "When an integration runs on someone's personal API key, it stops working if that person leaves your organization."
      - "Moving the key to a service account keeps the integration running, with no new key to deploy."
  - url: https://posthog.com/docs/settings/authentication/scim
    quotes:
      - "Removing a user from the application deactivates their PostHog account."
  - url: https://posthog.com/docs/settings/authentication/sso
    quotes:
      - "Just-in-time user provisioning creates a new account whenever a first-time user logs in using any available SSO provider and an email address that matches your verified domain."
  - url: https://github.com/PostHog/posthog/blob/master/frontend/src/scenes/settings/organization/MemberOffboardingResourceSection.tsx
    quotes:
      - "These subscriptions and alerts will be disabled at their next run after this member leaves. Transfer ownership to keep them running, or disable them now."
      - "These resources were shared by this member and are accessible to anyone with the link."
order: 5
---

1. Open [[fact:posthog#members_path]].[^1]
2. Open the menu on the person's row and choose **Remove from organization**.[^3]
3. Review what the dialog lists, then click **Remove**. They lose access to the organization.[^4]

Only Admins and Owners can remove members. An Owner cannot leave the organization.[^2]

PostHog's documentation does not describe the button or the dialog. The label and the dialog text here come from its public source code, so your screen may differ slightly.

## Before you click Remove

**Their personal API keys stop working for your organization immediately.**[^4] A script, a Terraform run or an export that uses one fails at the same moment. An Admin or Owner can move the key to a **service account** first, and the key's value does not change.[^6] The list of keys is under Settings → Organization → Security → Personal API key access, on plans with organization security settings.[^1]

**Their public links keep working.** The dialog lists dashboards, insights, notebooks and recordings they shared by public link.[^5] Anyone with the link can still open them, so switch off the ones that should not be public.[^9]

**Their subscriptions and alerts stop.** Each one is disabled at its next run after the person leaves. Use **Transfer ownership** in the dialog for those the team still needs.[^9]

## Stop them coming back

- **Automatic provisioning:** remove the person from your identity provider as well. Otherwise an SSO sign-in with a matching address creates an account again.[^8]
- **SCIM:** remove them from the PostHog app in your identity provider, which deactivates their PostHog account.[^7]

To close one project only, give the person a **No access** rule on it. A member rule beats their role. This needs at least the Boost package.[^2]
