---
title: "Roles and permissions"
summary: "What each account and container permission allows, who should have which, and how to avoid losing the account."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/6107011
  - https://support.google.com/tagmanager/answer/4525539
  - https://support.google.com/tagmanager/answer/17326492
  - https://support.google.com/tagmanager/answer/6107163
  - https://support.google.com/tagmanager/answer/7647043
order: 2
---

Access is set at two levels. The account level decides who manages people and containers. The container level decides who can change tags.

## Account level

| Role | Can |
|---|---|
| User | See the account. Container access is given separately |
| Administrator | Create containers and manage everyone's access |

## Container level

| Permission | See | Change drafts, make workspaces | Create versions | Publish |
|---|---|---|---|---|
| No access | | | | |
| Read | Yes | | | |
| Edit | Yes | Yes | | |
| Approve | Yes | Yes | Yes | |
| Publish | Yes | Yes | Yes | Yes |

"Approve" is confusing on a free account: it means "can save a version". The request-and-approve workflow is a [Tag Manager 360](doc:google-tag-manager/admin/tag-manager-360) feature.

## Who should have what

| Person | Account | Container |
|---|---|---|
| Two or more employees | Administrator | Publish |
| The analyst who runs it | User | Publish |
| Agency, freelancer | User | Edit, or Publish on containers they fully own |
| Developers who push the data layer | User | Read |
| Auditor, privacy team | User | Read |

**Publish means production access.** That person can run any script on every page that has the container. Give it to the same kind of people who can deploy the site.

## Ask for 2-step verification

**Admin → Account Settings → Require 2-step login verification for certain operations.** People then need it on their Google Account before changing Custom HTML tags, Custom JavaScript variables or user settings. Turn it on; one stolen password is otherwise enough to put a card skimmer in your checkout.

## Do not lose the account

- Keep at least two administrators, on company-managed accounts. GTM stops you removing the last one, but cannot stop that person's Google Account being deleted.
- Never use a shared login.
- Google will not add an administrator for you. An account left without one is deleted automatically, and people with Read access have 30 days to export the containers from the trash can.

Access can also be inherited from a Google Marketing Platform group or an external account link. Removing someone's direct permission does not remove an inherited one.
