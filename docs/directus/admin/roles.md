---
title: Roles and permissions
summary: Since version 11, permissions live in policies, not roles. Policies only add access, and custom rules need a license.
status: proven
checked: 2026-12-22
applies_to: Directus 11 and later
sources:
  - url: https://directus.com/docs/releases/breaking-changes/version-11
    quotes:
      - "Permissions are no longer held in roles, but instead in policies."
      - "While users can still only have one direct role, roles can now also be nested within roles."
      - "Roles no longer hold admin_access, app_access, enforce_tfa, or ip_access."
      - "aggregate of all policies attached directly to them, to their role, and any nested roles"
  - url: https://directus.com/docs/guides/auth/access-control
    quotes:
      - "The available actions in Directus are create, read, update, delete, and share."
      - "each policy can add to existing permissions, but not take them away"
      - "filtering conditions from multiple policies are merged using logical OR operations"
      - "that entire policy is removed from the evaluation chain"
      - "A policy can also have a specific allowlist of IP addresses, IP ranges, and CIDR blocks"
      - "the array replaces the full list"
      - "You need at least one user in an administrator role."
      - "You must treat null as both a value and an indication of restricted permissions."
      - "Granting collection-level read access to the public role exposes all items in that collection to anyone"
  - url: https://directus.com/docs/releases/breaking-changes/version-12
    quotes:
      - "custom rules on access policies will be ignored"
      - "Enforcement is immediate on new instances."
      - "Instances upgrading to Directus 12 get a 30-day grace period"
      - "Every request from a user with that policy fails with a 500 error, including logins."
      - "you must now explicitly set IP_TRUST_PROXY to true or a more specific trust configuration"
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/license/entitlements/lib/custom-permission-rules-enabled.ts
    quotes:
      - "permission.fields?.includes('*') !== true ||"
      - "Object.keys(permission.permissions ?? {}).length > 0 ||"
      - "Object.keys(permission.validation ?? {}).length > 0 ||"
      - "Object.keys(permission.presets ?? {}).length > 0"
  - url: https://raw.githubusercontent.com/directus/directus/main/app/src/lang/translations/en-US.yaml
    quotes:
      - "Any access policies/permissions governed by custom rules will fall back to “No Access”."
      - "settings_permissions: Access Policies"
      - "settings_roles: User Roles"
  - url: https://directus.com/docs/licensing/open-innovation-grant
    quotes:
      - "Entitlement-gated features such as SSO and custom access policies."
  - url: https://directus.com/docs/guides/security/best-practices
    quotes:
      - "when you edit any public policy, either in Settings → Access Policies or inline from Settings → User Roles → Public"
      - "Granting a public policy read access on directus_files without a filter lets anyone list and download every file in the project."
      - "A user with update on directus_policies can grant themselves any permission."
      - "Large exports are always saved to the File Library."
  - url: https://directus.com/docs/guides/auth/2fa
    quotes:
      - "enable Require 2FA on a policy"
      - "Directus enforces 2FA if at least one of the user's policies has it enabled."
  - url: https://raw.githubusercontent.com/directus/directus/main/packages/utils/node/fetch-roles-tree.ts
    quotes:
      - "Given a starting role ID, fetches the entire hierarchy of roles up to the root."
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/permissions/lib/fetch-policies.ts
    quotes:
      - "Users without role assumes the Public role permissions along with their attached policies"
      - "roleFilter = { role: { _in: roles } };"
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/services/permissions.ts
    quotes:
      - "const filteredPermissions = result.filter((p) => !hasCustomRule(p) || isRecommendedAppPermission(p));"
      - "throw new ResourceRestrictedError({ category: 'custom_permission_rules_enabled' });"
order: 3
---

A policy holds permissions. A role is a label that groups policies and gives them to users. Until version 11, permissions sat on the role itself, so older guides and scripts that set `admin_access` or `app_access` on a role no longer work.[^1]

Policies are edited at **[[fact:directus#policies_path]]** and roles at **[[fact:directus#roles_path]]**.[^7] A user has one role, and roles can be nested. The user gets every policy attached to them, to their role and to the roles above it.[^1][^9] It does not work downward: a user in the parent role gets nothing from its child roles.

Users who have a role do not also get the Public role's permissions.[^10] If logged-in visitors should read what anonymous visitors can, attach the same policy to their role.

## Policies only add

Each permission covers one collection and one action: create, read, update, delete or share.[^2] When several policies apply, access adds up:

| Part of the policy | How several combine |
|---|---|
| Fields | The user gets every field that any policy allows |
| Item rules | Joined with OR, so matching one rule is enough |
| IP allowlist | If the user's address is not on it, that whole policy is skipped[^2] |

You cannot write a policy that takes something away.[^2] Start from a small policy that everyone gets, and add others for the people who need more.

If two policies give different access to the same field, the API returns `null` where the user may not see it.[^2] An empty value in a response may therefore be a permission, not missing data.

## Custom rules need a license

On the Core tier, custom permission rules are ignored. On a new instance that applies from the first day, and on one upgraded to version 12 after 30 days.[^3] A permission counts as custom if it does any of these:[^4]

- lists particular fields and not all of them
- filters items, such as `status` equals `published`
- validates values or sets defaults

Ignored means closed, not open. The Studio's own warning says such permissions fall back to "No Access".[^5] The source code drops the whole permission and refuses to save a new one.[^11] A site that reads posts through a "published only" rule loses access to all of them.

Core therefore leaves you all or nothing for each collection and action. Do not fix a broken site by giving the public full read access, because that exposes drafts as well.[^2] Use a license that includes custom rules, which the free [Open Innovation Grant](doc:directus) does,[^6] or read the data on your server with a token and filter it there.

## Set up a public site's access

Steps 2 to 4 use custom rules, so they [need a license](#custom-rules-need-a-license).

1. Open **[[fact:directus#roles_path]] → Public** and open its policy.[^7]
2. Allow read on each collection the site shows, with a rule that limits it to published items:

   ```json
   { "status": { "_eq": "published" } }
   ```

3. Limit the fields to those the site prints.
4. For files, allow read on `directus_files` only for a named public folder. Without a filter, anyone can list and download every file. That includes exports: large ones are always saved there.[^7]
5. Request `/items/<collection>` and `/files` without a token, and check what comes back.

## Settings that lock people out

- **System collections.** Someone who can update `directus_policies` can give themselves any permission.[^7] Keep write access to users, roles, policies, permissions and flows with admins.
- **IP allowlists.** If an old policy contains a typing error such as `10.0.0.0/ 24`, upgrading to 12.5 or later makes every request from that policy's users fail with a 500, logins included. Behind a proxy, also set `IP_TRUST_PROXY`, which has been off by default since version 12. Otherwise Directus does not take the visitor's address from the proxy's headers.[^3]
- **Two-factor.** It is switched on per policy with **Require 2FA**, and one such policy is enough to require it.[^8] Put it on the administrator policy first.
- **Changes through the API.** Sending `policies` as a plain array replaces the whole list. Use `create` and `delete` inside the field to change one entry.[^2]

Keep two administrators. Directus needs at least one,[^2] and a second person can repair the first one's policy.
