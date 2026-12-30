---
title: "Publish and roll back"
summary: "Publish a workspace, go back to an earlier version when something breaks, and compare what changed."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/6107163
    quotes:
      - "you will need to publish those changes to make those changes operational"
      - "Every time a container is published, a version of that container is recorded."
      - "Click Submit at the top right hand side of the screen."
      - "Select Publish and Create Version if it is not already selected."
      - "To save the current workspace as a version before it is published:"
      - "view differences between versions for the element in question, or abandon the change"
      - "use the Publish to Environment section to select which environment you'd like to publish to"
      - "To publish a previously saved version of a container to the site:"
      - "Click Action Publish."
      - "look for entries with a date in the Published column"
      - "Select Set as Latest Version."
      - "This replaces the current container draft with the content of the selected container version."
      - "Users with Approve access or higher can create versions."
      - "This feature is only available in Google Tag Manager 360"
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "automatically proposes a Version Name and Version Description"
  - url: https://developers.google.com/tag-platform/tag-manager/api/reference/rest/v2/accounts.containers.versions/set_latest
    quotes:
      - "Sets the latest version used for synchronization of workspaces when detecting conflicts and errors."
  - url: https://developers.google.com/tag-platform/tag-manager/api/reference/rest
    quotes:
      - "REST Resource: v2.accounts.containers.versions"
      - "REST Resource: v2.accounts.user_permissions"
  - url: https://support.google.com/tagmanager/answer/6107011
    quotes:
      - "Publish: The user has full rights to create versions, workspaces, make edits, and publish."
      - "Approve: The user has rights to create versions, workspaces, and make edits but not publish."
  - url: https://support.google.com/tagmanager/answer/9713667
    quotes:
      - "Each Tag Manager user can turn on and adjust their own notification preferences."
      - "click the More Actions menu (⋮) and select User settings"
      - "Adjust your preferred settings in the Default Container Notifications section."
      - "When working within a container, click Admin > Container Notifications."
      - "A version is published (Options: Never, Live environment only*, Always)"
order: 7
---

Nothing reaches visitors until you publish. Each publish saves a version that you can return to.[^1]

## Publish

These are Google's steps, with our advice added:[^1]

1. [Preview](doc:google-tag-manager/use/preview) the workspace on the real site.
2. Click **Submit**.
3. Keep **Publish and Create Version** selected. **Create Version** alone saves without going live.
4. Read **Workspace Changes**. Anything you do not recognize is probably someone else's work. Use its menu to see the difference or abandon the change.
5. Write a version name and description that say what changed and why. Since September 2026 GTM fills in an AI-written suggestion.[^2] It is based on the changes, so add the reason yourself.
6. Pick the environment if you use [environments](doc:google-tag-manager/use/environments), then click **Publish**.

Check the live site in a private window afterwards. Browsers may reuse the container file for 15 minutes (the `max-age=900` header we saw on December 23, 2026), so some visitors get the old version a little longer.

## Roll back

Before rolling back, compare the proposed version with the live one. For example, if version 42 fixed checkout and version 43 broke signups, publishing version 41 would also undo the checkout fix. Check which version contains both working tags.[^1]

To publish a known working version:[^1]

1. Open **Versions**.
2. Find the last good version. The Published column shows when versions went live.
3. Open it and choose **Publish** from its Action menu.

That changes what visitors get. It does not repair the draft. The version that workspaces are compared with, the "latest" one, is a separate setting,[^3] so the broken change can come back with the next publish. To start again from the good version, choose **Set as Latest Version** from its Actions menu, then make your corrections. This replaces the current draft,[^1] so first save any unfinished work you want to keep as a version.

A rollback changes the container's contents only. User permissions are stored separately from versions,[^4] and data already sent to your tools stays there.

After publishing, repeat the failing action and one unrelated action that worked before the rollback. Record the start and end of the affected period. If the site changed its [data layer](doc:google-tag-manager/setup/data-layer) at the same time, check that the restored tag still receives the fields it expects.

## Who can do what

Creating a version needs **Approve** access, publishing needs **Publish**.[^5] See [roles](doc:google-tag-manager/admin/roles). A built-in request-and-approve step exists only in [Tag Manager 360](doc:google-tag-manager/admin/tag-manager-360).[^1] On a free account, give most people Edit and let one or two others review and publish.

## Know when someone publishes

GTM can send an email when a version is published, but each person has to turn it on for themselves:[^6]

- For all containers: **More Actions (⋮) → User settings → Default Container Notifications**.
- For one container: **Admin → Container Notifications**.

Choose "Live environment only" or "Always". Anyone responsible for the data should do this.
