---
title: Roles
summary: A Pendo user is either a subscription admin with full access or a custom user with app-level roles, from Viewer to App Admin, plus optional subscription-level permissions such as sharing reports.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/360058639932-Roles-and-permissions
    quotes:
      - "Subscription admins have full access to the Pendo subscription, including its features, users, settings, metadata, and integrations"
      - "Users can use roles only in the applications they're granted access to"
      - "if a user only has the Viewer role they can't share their reports and segments with other users"
      - "You can assign multiple roles to a user"
      - "AI Agent Admin App Admin Guide Content Editor Guide Creator Guide Publisher Replay User Resource Center Author Resource Center Publisher Tagging Editor"
      - "Create and edit guides from scratch Yes Yes Create and edit guides from layouts/templates Yes Yes Yes"
      - "Archive public guides Yes Yes Publish and schedule guides Yes Yes"
      - "Create, edit, and delete Pages, Features, and Track Events Yes Yes Yes Yes"
      - "Promote the Resource Center to staging Yes Yes Yes Promote the Resource Center to production Yes Yes"
      - "without being able to create new guides"
      - "View visitor prompts to AI agents Yes Yes View and edit AI agent settings Yes Yes Tag new AI agents"
      - "This permission grants the ability to set segment visibility to Everyone in the subscription"
      - "You can assign it only to apps where Session Replay is turned on"
      - "This permission grants the ability to set report visibility to Everyone in the subscription"
      - "Users with this permission can view and manage Data Sync without full subscription admin rights"
      - "Contributor and Roadmap Creator are selected by default"
      - "Custom roles aren't available in Pendo Free or OEM subscriptions"
      - "Select the Custom Roles tab"
      - "the user can no longer view or manage guides associated with that application, even if they created them"
      - "If your subscription includes Orchestrate, you can also assign app-level roles for journeys and emails"
  - url: https://support.pendo.io/hc/en-us/articles/24952279040027-Manage-internal-users
    quotes:
      - "Assigning any role to an app automatically includes the Viewer role for that app"
      - "Admins can't edit (or delete) their own roles and must instead be assisted by another admin"
  - url: https://support.pendo.io/hc/en-us/articles/4431930555675-Organization-settings-overview
    quotes:
      - "assign Org Admin, Org Reporter, and Org Content Manager access to other Pendo users"
      - "Org Reporter permissions to view MAU metrics"
      - "Org Content Manager permissions to manage the organization library"
order: 3
---

## Two kinds of user

| Type | Access |
|---|---|
| **Subscription admin** | Everything: all apps, users, settings, metadata and integrations[^1] |
| **Custom user** | Only the apps an admin grants, with roles chosen per app[^1] |

Admins cannot change their own role; another admin has to do it.[^2] Keep at least two, or a mistake means a support ticket.

## App-level roles

Any role in an app includes **Viewer**.[^2] A Viewer sees metrics and can build reports and segments, but cannot share them. The other roles add to that, and one person can hold several:[^1]

| Role | Adds |
|---|---|
| **Tagging Editor** | Create, edit and delete Pages, Features and Track Events |
| **Guide Content Editor** | Build guides from layouts and templates; also tag |
| **Guide Creator** | Build guides from scratch or templates; also tag |
| **Guide Publisher** | Publish, schedule and archive public guides, but not create them |
| **Resource Center Author** | Edit the resource center and promote it to staging |
| **Resource Center Publisher** | Promote it to staging or production |
| **Replay User** | Watch replays, in apps where Session Replay is on |
| **AI Agent Admin** | Tag AI agents, read their prompts and edit their settings |
| **App Admin** | All of the above in that app, plus its settings |

Orchestrate has further roles for emails and journeys.[^1]

## Subscription-level permissions

These are separate switches for custom users. The useful ones are **Share and edit reports** and **Share and edit segments**, without which the reports and segments the person makes stay private, and **Configure Data Sync**, which otherwise needs an admin. In Listen, new users start as Contributor and Roadmap Creator, so remove those from anyone who should only read.[^1]

## Custom roles

An admin can combine individual permissions under **Users and teams → Custom Roles**. Free does not have this.[^1]

## Organization roles

With organization settings, **Org Admin**, **Org Reporter** (sees MAU across subscriptions) and **Org Content Manager** (runs the shared theme library) sit above these.[^3]

## Choosing

Most people need Viewer plus report and segment sharing. Give Guide Publisher sparingly: a published guide appears to real customers. Keep in mind that taking an app role away also takes away the guides the person made there; they can no longer open them.[^1]

To give a role, see [add a user](doc:pendo/admin/add-users).
