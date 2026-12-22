---
title: Roles
summary: A Weebly site has three editor levels, Admin, Author and Dashboard-Only. Below the Pro plan, every editor is an Admin.
status: proven
checked: 2026-12-22
sources:
  - url: https://squareup.com/help/us/en/article/7256
    quotes:
      - "The default permission level is Admin, but if you have a Pro subscription or higher, you can adjust the permissions for editors."
      - "An Author can be limited so that they can only edit specific pages."
      - "You can also disable their ability to Publish the site themselves"
      - "Dashboard-Only invitees cannot edit the site, but can instead only view the stats, form entries and blog posts associated with it."
      - "You can even disable their access to any of this information."
  - url: https://squareup.com/help/us/en/article/7338-site-settings-settings-tab
    quotes:
      - "If you've upgraded to Pro or better, you can also set varying permission levels for your contributors."
      - "without giving them access to the rest of your account"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/designer-platform-faq
    quotes:
      - "you may notice we no longer have granular page specific permissions"
      - "Access to all dashboard and editor features"
      - "Only allowed to view and manage stats, forms, and comments from their dashboard"
      - "Select a custom set of permissions for this user"
      - "In addition to a new permission for App Center (which is off by default)"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/working-with-the-weebly-app-center
    quotes:
      - "They cannot install new apps, or remove apps that you have installed."
  - url: https://squareup.com/help/us/en/article/7269-i-m-not-receiving-my-contact-form-submissions-why-not
    quotes:
      - "You also have the option to export all received messages to a spreadsheet using the Export button."
order: 3
---

You choose a level under [[fact:weebly#editors_path]] when you [invite an editor](doc:weebly/admin/add-users).[^1]

| Level | Can do | Can be narrowed |
|---|---|---|
| **Admin** | The default level | Nothing documented |
| **Author** | Edit pages | To chosen pages only, and without the right to publish |
| **Dashboard-Only** | See stats, form entries and blog posts, but not edit the site | Any of the three can be switched off |

**The plan decides whether you have a choice.** Setting levels needs Pro or better.[^2] On a lower plan every editor is an Admin.[^1]

Not even an Admin gets into the rest of your account.[^2] What lives there is listed under [how access works](doc:weebly/admin/access-overview).

## Which one to give

- **A writer or a client who updates text:** Author, limited to their pages. Turn off publishing if someone should check the work first.
- **A marketer or bookkeeper who needs numbers or leads:** Dashboard-Only. Form entries often hold names and email addresses, and the dashboard can export them all to a spreadsheet.[^5] Switch that access off for anyone who only needs the stats.
- **Someone installing tags:** try Admin. Weebly does not say whether an Author can open **Settings**, where the code fields are. If you are not on Pro, Admin is the only level anyway.

Turning off an Author's publishing right does not create a review queue that Weebly documents. Agree on how they tell you a page is ready.

## Weebly for Web Designers

The agency product has its own levels and no permissions for single pages.[^3]

| Level | Access |
|---|---|
| **Admin** | All dashboard and editor features |
| **Monitor** | View and manage stats, forms and comments |
| **Custom** | Whatever you select |

App Center access is a separate permission and is off by default.[^3] Without it, clients can use the apps you installed but cannot add or remove any.[^4]
