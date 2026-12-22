---
title: Remove a user
summary: An Admin ticks the person in Settings → Account Management → Users and clicks Remove, or disables them so they can be restored; delete their API keys separately, because the help center is unclear on whether removal stops them.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/4420350193687
    quotes:
      - "Check box next to the name of the team member you wish to remove."
      - "click on the vertical ellipsis at the end of the row and select Remove"
      - "are still available to all users within the account"
      - "Only admins, architects and umbrella managers will be able to modify or delete these objects."
      - "If their access is again enabled, they'll be able to access the objects they had previously created."
      - "Users that have been disabled do not factor into your account's user quota."
      - "Requires an Admin user role."
  - url: https://help.fullstory.com/hc/en-us/articles/360052021773
    quotes:
      - "If that user is removed from the account, that API key will stop working"
      - "removing or changing the permission level of a user does not affect any API keys that may have been created by that user"
  - url: https://help.fullstory.com/hc/en-us/articles/360020624294
    quotes:
      - "Removing a Guest user will not prevent them from viewing another session as a Guest via a share link if their email domain is still present on your allowlist."
  - url: https://help.fullstory.com/hc/en-us/articles/30544962047383
    quotes:
      - "the user can be either disabled or deleted from Fullstory"
      - "blocks them from signing in with SSO but doesn't disable them in Fullstory"
order: 4
---

1. Check whether the person created an API key that an integration uses. Fullstory's FAQ says a key stops working when its creator is removed, but a note in the same article can be read to say that removal does not affect keys.[^2] Plan for both: make a replacement under another account first, then delete the old key yourself.
2. Open [[fact:fullstory#users_path]]. You must be an Admin.[^1]
3. Tick the person and click **Remove** above the table, or click **⋮** on their row and choose **Remove**.[^1]

The dashboards, segments and metrics they made stay in the account for everyone. Only Admins, Architects and umbrella managers can edit or delete them afterwards.[^1]

## Disable instead

A disabled person cannot sign in and does not count toward your user quota. If you enable them again, they get their old objects back.[^1] Use this for leave. The help pages do not say whether a disabled person's API keys keep working.

## Things that do not cut access

- **Lowering a role.** Moving an Admin to Guest leaves the API keys they made working at their old level. Delete those keys separately.[^2]
- **Removing a Guest.** They can still open share links while their email domain is on the guest allowlist.[^3]
- **Deactivating an umbrella manager in your identity provider.** It blocks their single sign-on but does not disable them in Fullstory. For other people, SCIM disables the account, or with Microsoft Entra ID may delete it.[^4]

This page is about teammates. To erase a visitor's captured data, see [Delete data](doc:fullstory/admin/delete-data).
