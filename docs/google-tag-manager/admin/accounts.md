---
title: "Accounts and containers"
summary: "How accounts and containers relate, how to delete and restore them, and what to do when nobody has access."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/14842164
    quotes:
      - "create a Google Tag Manager account that represents the topmost level of organization for your company"
      - "create one Tag Manager container for each of your company's websites and apps"
      - "Web (most common) for a website or web app iOS for an iOS app on Apple devices Android for an Android app on Android devices"
      - "AMP for a website that uses Accelerated Mobile Pages (AMP) Server for a website that uses server-side Tag Manager"
      - "next to the account name, clicking > Create Container"
  - url: https://support.google.com/tagmanager/answer/6102821
    quotes:
      - "Although you can set up multiple Tag Manager accounts from a single Google account, you'll typically only need one Tag Manager account per company or organization."
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "Tag Manager for mobile is now integrated with Firebase"
      - "With these upgrades, each Google tag becomes a Tag Manager container."
  - url: https://support.google.com/tagmanager/answer/17326492
    quotes:
      - "External account link allows admins to access the Google Tag Manager container and its settings directly from a destination product. It also allows admins to provide access for users in the destination product to the Tag Manager container."
      - "The linking process will default to providing Read access to the container for users in the destination product as the option."
      - "In Tag Manager, navigate to Admin External Account Links."
  - url: https://support.google.com/tagmanager/answer/7106144
    quotes:
      - "Accounts and containers are moved to the trash can and held for 30 days before they are permanently deleted."
      - "Any containers that were individually moved to the trash can will not be automatically restored with account restoration."
      - "Click Admin Account Settings. Click More Settings and select Delete."
      - "Click Admin Container Settings. Click More Settings and select Delete."
      - "Click Trash Can at the bottom of the Accounts screen."
      - "The Trash Can will only appear if it contains 1 or more items."
      - "To make a restored container functional again, you will need to republish the container."
      - "Deleted containers may be exported while they remain in the Trash Can"
  - url: https://support.google.com/tagmanager/answer/6107011
    quotes:
      - "you can't send a request to Google's support team to add users"
      - "Select Administrator if the user should have the ability to create new containers and modify user permissions for accounts and containers."
      - "When an account or container has no admin, it will be automatically deleted. Remaining users with read access have 30 days to export their information from the trash can."
      - "If nobody in the account has read access, you must start over and retag the site."
order: 1
---

An **account** is the organization. A **container** is one site or app inside it.[^1] Your Google Account is separate from both: it is the login, and one login can hold several GTM accounts.[^2]

```text
Google login → GTM account (the company) → container (a site or app) → workspaces and versions
```

Use one account per company and one container per site. [Plan a setup](doc:google-tag-manager/setup/plan) covers the exceptions. To add a container to an existing account, open the menu next to the account's name and choose **Create Container**.[^1]

## Container types

You choose the type when you create the container.[^1]

| Type | Runs on |
|---|---|
| Web | Websites and web apps |
| iOS, Android | Apps, with Firebase[^3] |
| AMP | AMP pages |
| Server | [A server you run](doc:google-tag-manager/setup/server-side) |

### One checkout with two containers

When a shop uses [server-side tagging](doc:google-tag-manager/setup/server-side), record the web and server container IDs separately. A browser change and a server change can affect the same purchase at different points.

| Change | Where to start |
|---|---|
| The checkout should send an order ID with the purchase | Website code and the web container's [data layer](doc:google-tag-manager/setup/data-layer) |
| A field should be removed before forwarding to a vendor | Server container [transformations](doc:google-tag-manager/use/server-containers#transformations) |
| A new developer needs to see both sides | Review [access to each container](doc:google-tag-manager/admin/roles#container-level) separately |

## Google tags that are containers

Google is turning its own tags, with IDs such as `G-` and `AW-`, into containers,[^3] so you may come across containers that nobody created as such. Before deleting one, find out which site uses the ID, because it may be a live Google tag.

**External account links** connect a container to a Google product such as Google Ads or Analytics. They let that product's administrators open the container and give its users access, which is Read by default.[^4] Review the links under [[fact:google-tag-manager#external_links_path]][^4] whenever you review your users.

## Delete and restore

- Container: [[fact:google-tag-manager#container_settings_path]], then the menu → **Delete**.[^5]
- Account: **Admin → Account Settings**, then the menu → **Delete**.[^5]

Both go to the trash can for [[fact:google-tag-manager#trash_retention]], and are then deleted for good.[^5] Until then you can export a container from there or restore it: **Trash Can**, at the bottom of the Accounts screen, which shows only when there is something in it.[^5] Two things to know:

- A restored container does nothing until you publish it again.[^5]
- Restoring an account brings back its containers, except those that were deleted one by one before it.[^5]

Deleting a container does not change your site's code. Take the snippet out too.

## Nobody can get into the account

1. Note the `GTM-` ID in the page source.
2. Ask past agencies, developers and former staff whether they still have access. An administrator can add you.[^6] Google's support team will not.[^6]
3. If the account has no administrator left, it is deleted automatically. Anyone who still has Read access gets 30 days to export the containers from the trash can,[^6] and you can [import the file](doc:google-tag-manager/use/import-export) into a new account.
4. If nobody has access at all, you have to start again with a new container.[^6] To see what the old one does, open the site and read its requests in the browser's Network tab.
