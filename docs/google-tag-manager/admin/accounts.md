---
title: "Accounts and containers"
summary: "How accounts and containers relate, and how to create, delete, restore and find the owner of one."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/14842164
  - https://support.google.com/tagmanager/answer/6261285
  - https://support.google.com/tagmanager/answer/7106144
  - https://support.google.com/tagmanager/answer/6107011
  - https://support.google.com/tagmanager/answer/17326492
  - https://support.google.com/tagmanager/answer/17070049
order: 1
---

An **account** is the organization. A **container** is one site or app inside it. Your Google Account is separate from both: it is only the login, and it can be given access to many GTM accounts.

```text
Google login → GTM account (the company) → container (a site or app) → workspaces and versions
```

Use one account per company and one container per site. [Plan a setup](doc:google-tag-manager/setup/plan) covers the exceptions.

## Container types

| Type | Runs on |
|---|---|
| Web | Websites |
| iOS, Android | Apps, with the Firebase SDK |
| AMP | AMP pages |
| Server | [A server you run](doc:google-tag-manager/setup/server-side) |

## Google tags that are containers

Google is turning its own tags, with IDs such as `G-` and `AW-`, into containers, so your account list may include ones you did not create as containers. Before deleting one, find out which site uses the ID, because it may be a live Google tag.

**External account links** let people in a linked Google Ads or Analytics account open a container, with Read access by default. Review them under [[fact:google-tag-manager#external_links_path]] along with your users.

## Delete and restore

- Container: [[fact:google-tag-manager#container_settings_path]], then the menu → **Delete**.
- Account: **Admin → Account Settings**, then the menu → **Delete**. Its containers go with it.

Both go to the trash can for [[fact:google-tag-manager#trash_retention]]. Restore them from **Trash Can** at the bottom of the Accounts screen, and publish a restored container again before it works. During that time you can also export it. Afterwards it is gone for good.

Deleting a container does not remove the snippet from your site. Take that out too.

## You inherited a site and cannot find its account

1. Note the `GTM-` ID in the page source.
2. Ask past agencies, developers and former staff to add you as an administrator. Only an existing administrator can.
3. If nobody can, create a new container and rebuild. Google does not add users on request. You can see what the old one does by opening the site in Tag Assistant or reading the network requests.
