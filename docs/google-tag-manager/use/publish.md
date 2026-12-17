---
title: "Publish and roll back"
summary: "Publish a workspace, go back to an earlier version when something breaks, and compare what changed."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/17326492
  - https://www.googletagmanager.com/gtm.js?id=GTM-5CVQBG
  - https://support.google.com/tagmanager/answer/6107163
  - https://support.google.com/tagmanager/answer/6107011
  - https://support.google.com/tagmanager/answer/4620708
  - https://support.google.com/tagmanager/answer/9713667
  - https://support.google.com/tagmanager/answer/7059647
order: 7
---

Nothing reaches visitors until you publish. Each publish saves a numbered version that you can return to.

## Publish

1. [Preview](doc:google-tag-manager/use/preview) the workspace on the real site.
2. Click **Submit**.
3. Keep **Publish and Create Version** selected. **Create Version** alone saves without going live.
4. Read **Workspace Changes**. Anything you do not recognize is someone else's work. Use its menu to see the difference or abandon it.
5. Write a version name and description that say what changed and why. GTM suggests an AI-written one; correct it, because it can describe the change but not the reason.
6. Pick the environment if you use [environments](doc:google-tag-manager/use/environments), then **Publish**.

Check the live site in a private window afterwards. Browsers may reuse the container file for 15 minutes (the `max-age=900` header we saw on December 16, 2026), so some visitors get the old version a little longer.

## Roll back

If the new version broke something:

1. Open **Versions**.
2. Find the last good version. The Published column shows when each was live.
3. Open its menu and choose **Publish**.

That changes what visitors get, and nothing else. Your workspace still contains the broken change and will bring it back at the next publish. To start from the good version, choose **Set as Latest Version** from the same menu, then make your corrections.

A rollback does not undo user permissions, external account links, or data already sent to your tools.

## Who can do what

Creating a version needs **Approve**, publishing needs **Publish**. See [roles](doc:google-tag-manager/admin/roles). A built-in request-and-approve step exists only in [Tag Manager 360](doc:google-tag-manager/admin/tag-manager-360). On a free account, give most people Edit and let one or two others review and publish.

## Know when someone publishes

Notifications are off until each person turns them on: **More Actions (⋮) → User settings → Default Container Notifications** for all containers, or **Admin → Container Notifications** for one. Choose "Live environment only" or "Always". Anyone responsible for the data should do this.
