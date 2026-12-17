---
title: "Remove a user"
summary: "Take away someone's access, and check what they may have left behind."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/6107011
  - https://support.google.com/tagmanager/answer/6311518
  - https://support.google.com/tagmanager/answer/17326492
order: 4
---

1. Open [[fact:google-tag-manager#account_users_path]].
2. Select the person.
3. Choose **Remove**, then **Save**.

Then open [[fact:google-tag-manager#container_users_path]] and check that the person is gone from each container; Google's help does not say whether one removal covers both. To take away one container only, use [[fact:google-tag-manager#container_users_path]], or set that container to **No access**.

Add a replacement administrator first if they are one. GTM refuses to remove the last one.

## Also check

- **Inherited access** through a Google Marketing Platform group or an [external account link](doc:google-tag-manager/admin/accounts). It stays after you remove the direct permission.
- **Other Google products.** Analytics and Ads have their own user lists.
- **API access.** A service account or connected tool they set up appears as another user, with its own address.
- **Preview links** they shared. For environments, use **Reset Link**; this also breaks installed snippets for that environment.
- **Open workspaces** with their unfinished changes.
- **Recent versions.** After an unfriendly departure, compare the live version with an earlier one and look for new Custom HTML.
