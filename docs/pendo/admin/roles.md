---
title: Roles
summary: A Pendo user is either a subscription admin with full access or a custom user given app-level roles (Viewer plus Tagging Editor, Guide Creator, Guide Publisher and others) and optional subscription-level permissions.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/360058639932-Roles-and-permissions
  - https://support.pendo.io/hc/en-us/articles/24952279040027-Manage-internal-users
  - https://support.pendo.io/hc/en-us/articles/4431930555675-Organization-settings-overview
order: 3
---

## Two kinds of user

| Type | Access |
|---|---|
| **Subscription admin** | Everything: all apps, users, settings, metadata, integrations, guide themes, exclude lists |
| **Custom user** | Only the apps an admin grants, with roles chosen per app |

Only subscription admins manage users and roles. Admins cannot change their own role; another admin must, so keep at least two.

## App-level roles

Every custom user with access to an app is at least a **Viewer** there: they see metrics and can build reports and segments, but cannot share them. Roles add on top, and several can be combined:

| Role | Adds |
|---|---|
| **Tagging Editor** | Create, edit and delete Pages, Features and Track Events |
| **Guide Content Editor** | Build guides from layouts and templates; also tag |
| **Guide Creator** | Build guides from scratch or layouts and edit unpublished guides; also tag |
| **Guide Publisher** | Publish, schedule and archive public guides |
| **Resource Center Author** | Edit the resource center and promote it to staging |
| **Resource Center Publisher** | Promote the resource center to production or take it down |
| **Replay User** | Watch session replays |
| **App Admin** | Everything in that app, including settings, installation, guides, tags, replays and AI agents |
| **AI Agent Admin** | Configure AI agents in the app |

Email and journey (Orchestrate) and Listen have their own roles. Admins can also build **custom roles** from any combination of permissions.

## Subscription-level permissions

Custom users can also be given: share and edit segments, verify segments, share and edit reports, manage product areas, manage guide themes, view or manage exclude lists, configure Data Sync, manage event properties, configure staging.

## Organization level

Enterprises with several subscriptions have **Org Admin**, **Org Reporter** and **Org Content Manager** access in organization settings.

## Choosing

Most people need Viewer plus report and segment sharing. Give Guide Publisher and App Admin sparingly: a published guide appears to real users at once.

To give a role, see [add a user](doc:pendo/admin/add-users).
