---
title: Roles and permissions
summary: HubSpot has few fixed roles. Access is a list of switches per user, and these are the ones that control the website.
status: proven
checked: 2026-12-22
sources:
  - url: https://knowledge.hubspot.com/user-management/hubspot-user-permissions-guide
    quotes:
      - "toggle the Edit switch on to let the user create, edit, and delete blog content, as well as create and edit blog authors. However, they cannot publish new posts or update live posts."
      - "toggle the Edit switch on to let the user create, edit, and delete website page content. However, they cannot create new pages or update live pages."
      - "toggle the Publish switch on to let the user publish and update website page content"
      - "toggle the Design tools switch on to let the user edit templates and modules"
      - "toggle the Website settings switch on to let the user edit website settings. This will also give the user the ability to update the SEO tool and manage the email account settings."
      - "toggle the Global content and theme settings switch on to let the user edit global content and themes for website content"
      - "toggle the Domain settings switch on to let the user connect and edit domains"
      - "toggle the Edit switch on to let the user create, edit, and delete URL redirects"
      - "toggle the HubDB table settings switch on to let the user configure table settings and create, clone, unpublish, or delete HubDB tables"
      - "With Marketing Access switched on, you can turn on more specific marketing tool permissions."
      - "personal access keys for CLI authentication"
      - "it's recommended to start with the Developer permission template"
      - "Super Admin can do virtually anything in the account"
      - "Only a Super Admin can set another user as a super admin."
      - "Partner Admin permissions can only be granted to HubSpot Solutions Partner employees working in your account."
      - "you must be a Super Admin to access private apps"
      - "A Content Hub or Marketing Hub Enterprise subscription is required to limit access to blog posts and pages by teams."
      - "Even if access to specific assets has been restricted to certain teams or users, Super Admins still have the ability to view them."
  - url: https://knowledge.hubspot.com/user-management/create-permission-sets
    quotes:
      - "Super Admin permissions are required to create and edit permission sets."
      - "Assigning a permission set will override an individual's permissions."
      - "Changes will apply to all users currently assigned to the permission set."
      - "Up to 100 permission sets can be created."
      - "copy another user's permissions or use a suggested set of permissions based on common roles"
  - url: https://knowledge.hubspot.com/user-management/manage-user-permissions
    quotes:
      - "Users need to log out of the account and back in before updates to their permissions take effect."
      - "Permission updates can take up to five minutes to take effect across HubSpot's systems."
      - "An Enterprise subscription is required to create and edit permission sets."
      - "In the user table, click a user record, then click the Access tab."
      - "HubSpot assets can have limited access, which will override permissions."
      - "any new permissions added to the set will be turned on by default for them"
      - "Under Permissions, click Edit permissions."
  - url: https://knowledge.hubspot.com/website-and-landing-pages/approve-hubspot-content
    quotes:
      - "Content Hub Enterprise is required for blog posts and pages."
      - "Super Admins can skip approvals."
order: 3
---

Apart from Super Admin and Partner Admin, HubSpot has no fixed roles such as "editor" or "author". Each user has a list of switches, and templates or saved sets only fill the list in for you. To see someone's list, open them in **[[fact:hubspot-cms#users_path]]** and click the **Access** tab, then **Edit permissions** to change it.[^3]

## Website permissions

These switches appear when you edit a user. Blog, page, redirect and design permissions are on the **Marketing** tab, under **Marketing Access**. The settings, HubDB and developer permissions are on the **Account** tab.[^1]

| Permission | Lets the user |
|---|---|
| Website pages, Landing pages, Blog: **Edit** | Work on drafts and delete content, but not publish or update live content |
| Website pages, Landing pages, Blog: **Publish** | Publish and update live content |
| **Design tools** | Edit templates and modules |
| **Global content and theme settings** | Edit global content and themes |
| **Website settings** | Edit website settings, including [site-wide code](doc:hubspot-cms/setup/add-scripts), and also the SEO tool and email account settings |
| **Domain settings** | Connect and edit domains |
| **URL Redirects** | View, or create, edit and delete, redirects |
| **HubDB table settings** | Create, clone, unpublish or delete tables |
| **Developer tools access** | Use developer features, including keys for the command-line tools |

All of these come from HubSpot's permissions guide.[^1]

Three things surprise people:

- **Edit includes delete.**[^1] Someone who should only draft can still delete a page.
- **Edit may not be enough to start a page.** The guide says that users with Edit can create page content, and then that they cannot create new pages.[^1] If a writer has to start pages, test with their account.
- **Website settings is a powerful switch.** Whoever has it can run any script on every page. Give it to the people you would trust with that.

## Super Admin

A Super Admin can do nearly everything in the account, including things no switch covers, and only another Super Admin can appoint one.[^1] Private apps, which hold API tokens, are open to Super Admins only.[^1] Keep the number small, but have at least two, so one lost login does not lock you out.

If you made a developer a Super Admin only for the tools, move them off it. HubSpot recommends starting from the **Developer** permission template.[^1] Agency staff can be [Partner Admins](doc:hubspot-cms/admin/access-overview#give-an-agency-access).

## Reuse a set of permissions

You can start from a template or copy another user's permissions.[^2] Saved **permission sets**, which update everyone assigned to them when you change the set, need an Enterprise subscription.[^2][^3] Super Admins create them, up to 100.[^2]

Two side effects: assigning a set replaces the permissions the person had,[^2] and when HubSpot adds new permissions to a set, they are switched on by default for the people in it.[^3] Review your sets from time to time.

## Limit who can touch which pages

Restricting pages and posts to certain teams requires Content Hub or Marketing Hub Enterprise, and Super Admins still see everything.[^1] Requiring approval before a page or post goes live needs Content Hub Enterprise, and Super Admins can skip it.[^4] On lower plans, the nearest thing is to give writers Edit and keep Publish for reviewers.

## A permission does not work

1. Have the user log out and in again. Changes do not apply until they do, and can take five minutes to spread.[^3]
2. Check the [seat](doc:hubspot-cms/admin/access-overview#seats). A View-Only seat cannot edit, whatever the switches say.
3. Check whether access to that page is limited to certain people. That limit overrides permissions.[^3]
