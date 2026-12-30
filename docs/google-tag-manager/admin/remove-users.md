---
title: "Remove a user"
summary: "Take away someone's access, and check what they may have left behind."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/6107011
    quotes:
      - "In the Account column, select User Management. Select an entry in the Account permissions list."
      - "If you wish to remove this user from access to the current container, select Remove. Select Save to save your changes."
      - "In the Container column, select User Management. Select an entry from the Container permissions list."
      - "No access: The user won't be able to view the container listed in the account."
      - "Tag Manager doesn't allow all admins to be removed. Trying to do so results in an error."
      - 'A permission level is considered "inherited" if it''s received indirectly from another place, such as a user group or organization role.'
      - "Direct permissions will persist even if the user loses an inherited permission."
  - url: https://support.google.com/tagmanager/answer/17326492
    quotes:
      - "It also allows admins to provide access for users in the destination product to the Tag Manager container."
      - "Select Edit to update default permissions or remove an external account link."
  - url: https://developers.google.com/tag-platform/tag-manager/api/v2/authorization
    quotes:
      - "Service Accounts Useful for automated/offline/scheduled access your own Google Tag Manager account."
  - url: https://support.google.com/tagmanager/answer/6311518
    quotes:
      - "Click Reset and Relink to cancel the old code and create a new one."
      - "This also will invalidate any container snippets that may be installed."
order: 4
---

1. Open [[fact:google-tag-manager#account_users_path]].[^1]
2. Select the person.
3. Choose **Remove**, then **Save**.[^1]

Then open [[fact:google-tag-manager#container_users_path]] in each container and check that the person is gone. Google's help describes **Remove** on the account screen as removing access "to the current container",[^1] so do not assume that it covers them all.

To take away one container only, remove the person there, or set that container to **No access**.[^1]

If the person is the only administrator, add another first. GTM refuses to remove the last one.[^1]

## Hand over unfinished work

Before a planned departure, list the containers the person worked on. For each one, record the current live version, any unpublished workspace, the next reviewer and the change the workspace was supposed to make. Keep the published version and draft separate in the handover.

If a draft is out of date, have the next reviewer [compare the conflicting changes](doc:google-tag-manager/use/workspaces#keep-two-edits-to-the-same-tag) before publishing it. A person's departure alone is no reason to publish their unfinished changes.

## Also check

- **Inherited access.** A Google Marketing Platform user group or organization role gives permissions separately from the direct ones,[^1] so end it there as well.
- **External account links.** Users of a linked Google product can have access to the container through [the link](doc:google-tag-manager/admin/accounts#google-tags-that-are-containers).[^2] Remove the person in that product, or edit the link.
- **Other Google products.** Analytics and Ads have their own user lists.
- **API access.** A tool can sign in to GTM as a service account.[^3] Look through the user list for addresses that belong to no person.
- **Preview links** to an environment. **Reset Link** cancels them, but it also stops that environment's installed snippets until you replace them.[^4]
- **Workspaces** with their unfinished changes.
- **Recent versions.** Compare the live version with the last reviewed one. Check unfamiliar destinations and changes to Custom HTML against the release notes.
