---
title: "Workspaces"
summary: "Keep separate sets of changes apart, update a workspace when someone else publishes, and resolve conflicts."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/7059647
    quotes:
      - "Every time you make changes to a container, you're making those changes in a workspace."
      - "All other users may have up to 3 concurrent workspaces: A default workspace, and 2 custom workspaces."
      - "Tag Manager 360 customers can create an unlimited number of workspaces."
      - "The workspace is then removed. The default workspace will be recreated after it's versioned or published."
      - "helps prevent teammates from inadvertently publishing someone else's unfinished changes"
      - "In the left navigation, select the Current Workspace menu."
      - "The workspace name and description may later become the version name and version description"
      - "From the \"Pending changes\" section, select"
      - "Select Manage Workspaces."
      - "Click Info to the right of the workspace you want to delete."
      - "each workspace will display a notification that the workspace is out of date"
      - "Click Update Workspace to view a list of unmerged versions."
      - "decide whether to ignore the change from the latest synced version or copy the change from the latest synced version"
      - "any changes from the latest synced version that have been ignored are overwritten with the changes in the current workspace"
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "workspaces should be approached as branches of a version control system"
      - "You can bide your time, and only sync the changes once you are ready to create a version out of your workspace."
  - url: https://www.simoahava.com/gtm-tips/change-management-workspaces/
    quotes:
      - "Always have one workspace available for small, incremental changes"
order: 6
---

A workspace is a draft. Every change is made in one, and publishing turns it into a [version](doc:google-tag-manager/use/publish). Free accounts can have [[fact:google-tag-manager#free_workspaces]] at a time, counting the default. Tag Manager 360 has no limit.[^1]

Think of it as a branch, not a folder.[^2] When you publish a workspace or save it as a version, it is removed. Only the default workspace is created again.[^1]

## When to make a new one

- Two people are working at once. In a shared workspace, whoever publishes first also publishes the other's half-finished work.[^1]
- A large change is waiting for approval and small fixes must continue.
- You want to try something and throw it away.

If you are the only person working in a container, the default workspace is usually enough.

## Create, switch or delete

Click the workspace name in the left menu to see the list. Add one with **+** and give it a name and description, which can later become the version's name and description. If you have only ever used the default, get there from **Overview → Pending changes → Manage Workspaces**. To delete one, click its info icon, then **More Actions → Delete**.[^1]

## Someone else published first

When someone creates a version, every other workspace shows that it is out of date. **Update Workspace** lists the versions you are missing and merges them in.[^1] You can wait until you are ready to publish.[^2] On a long project, update more often, so that you do not face every conflict on release day.

If both of you changed the same item, GTM reports a conflict. For each one, choose to **ignore** the published change (keep yours) or **copy** it (take theirs). Keeping yours overwrites the other person's change when you publish,[^1] so ask them first. Then [preview](doc:google-tag-manager/use/preview) again, because nobody has tested the combined result.

### Keep two edits to the same tag

Suppose you added a `form_id` parameter to a lead tag. A colleague changed its destination ID in another workspace and published first. Both edits belong in the next version.

1. Write down your parameter name and the variable it uses before resolving the conflict.
2. Copy the colleague's version of the tag into your workspace, then reapply your parameter. Choosing **ignore** instead would retain your old destination ID in this example.[^1]
3. In [Preview](doc:google-tag-manager/use/preview#trace-one-missing-lead), submit one test inquiry. Check the destination ID and the value of `form_id` on the same hit.
4. Describe both changes in the [version](doc:google-tag-manager/use/publish) so the next person can verify them independently.

## Free-account habits

With only [[fact:google-tag-manager#free_workspaces]], an abandoned workspace blocks a colleague. Publish or delete workspaces when the work ends. If an agency and an internal team share a container, give each one a named workspace, and keep one free for small, urgent fixes, as Simo Ahava advises.[^3]
