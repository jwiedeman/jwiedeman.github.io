---
title: "Tag Manager 360"
summary: "What the paid edition adds, how approvals and zones work, and what free accounts can do instead."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/6377366
  - https://support.google.com/tagmanager/answer/6107163
  - https://support.google.com/tagmanager/answer/7647043
  - https://support.google.com/tagmanager/answer/7059647
  - https://support.google.com/tagmanager/answer/9713667
  - https://marketingplatform.google.com/about/tag-manager-360/
order: 6
---

Tag Manager 360 is the paid edition, sold as part of Google Marketing Platform. We found no published price; the product page sends you to the sales team.

| Feature | Free | 360 |
|---|---|---|
| Workspaces at once | [[fact:google-tag-manager#free_workspaces]] | Unlimited |
| Approval requests | No | Yes |
| Zones | No | Yes |
| Organization-wide users and groups | No | Yes |
| Service agreement and support | No | Yes |

## Approvals

Someone with Edit access chooses **Submit → Request Approval**, optionally naming a reviewer. Reviewers see it under **Approvals** and can approve, send back or comment. The Publish permission still includes publishing without a request, so give it to reviewers only.

## Zones

A zone loads another container from inside yours, on pages you choose and with only the tag types you allow. An agency can then publish its own container without touching yours.

- Scripts, pixels, iframes, templates and Custom JavaScript are off by default in a zone. Turn on what is needed.
- The linked container can belong to any account, and you do not get access to it.
- A zone cannot hear events from before it loaded, so consent and initialization triggers inside it do not fire.
- Data layer changes in the main container may not reach the linked one.

If an account loses 360 status, existing zones keep working, but you cannot create new ones.

## Without paying

- **Approvals**: give editors Edit, and let one or two people with Publish review the workspace before submitting it.
- **Agency separation**: a second container on the page. It has no limits on what it can do, so add [page-level restrictions](doc:google-tag-manager/admin/restrict-tags).
- **Audit trail**: version history and publish notifications.
