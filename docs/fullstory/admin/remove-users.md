---
title: Remove a user
summary: An Admin ticks the person in Settings → Account Management → Users and clicks Remove, or disables them to block sign-in while keeping their seat free and their work in place.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/4420350193687
  - https://help.fullstory.com/hc/en-us/articles/360020624774
order: 4
---

1. Open [[fact:fullstory#users_path]].
2. Tick the person, then click **Remove** above the table. Or click **⋮** on their row and choose **Remove**.

## Remove or disable

| | Remove | Disable |
|---|---|---|
| Can sign in | No | No |
| Uses a seat | No | No |
| Can be restored with their previous access | Invite again | Re-enable |

In both cases the dashboards, segments and metrics they made stay in the account for everyone. Only Admins, Architects and umbrella managers can edit or delete them afterwards.

Review the API keys and webhooks the person created. With SCIM, deactivating the person in your identity provider deactivates them in Fullstory.

This removes a teammate. To erase a visitor's captured data, see [Delete data](doc:fullstory/admin/delete-data).
