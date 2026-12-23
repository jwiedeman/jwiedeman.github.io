---
title: 'Roles and access'
summary: 'Access is given per site: one owner holds the site and the plan, and teammates get one of five roles, with a separate setting for publishing.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.strikingly.com/content/blog/online-collaboration/
    quotes:
      - 'You can even send invites to up to 10 team members to each of your created websites.'
  - url: https://www.strikingly.com/content/blog/collaboration-software/
    quotes:
      - 'such as admin, editor, store manager, blogger, agent etc.'
      - 'All team members can access the website they are playing a role for on their Strikingly dashboard.'
      - 'Simultaneous editing is allowed so all changes made by collaborators are reflected in the site editor in real-time.'
  - url: https://www.strikingly.com/content/blog/the-power-of-online-collaboration-how-to-work-together-in-the-new-normal/
    quotes:
      - 'You can make them an administrator with almost the same access as you (site owner), except that they cannot delete the site and add/remove teammates.'
      - 'The Editor role can edit everything in the site but cannot access site analytics, settings, form responses, and the Simple Store Feature.'
      - 'The Store Manager can edit only those items in the Simple Store Feature.'
      - 'the blogger can write blogs and edit but cannot publish them'
  - url: https://static-assets.strikinglycdn.com/webpack/1287.e71ffd214aab95e92d1c-site-bundle.js
    quotes:
      - 'Team|Can edit sections, styles, and blog'
      - 'Team|Can edit products and process orders'
      - 'Team|Can write blog posts, edit blog settings'
      - 'Team|Can manage Audience and Live Chat'
      - 'Team|If unchecked, this teammate can only save site as draft'
      - 'Team|If unchecked, this teammate can only save blog posts as draft'
      - 'Team|If unchecked, this teammate can only save new products as draft'
      - 'Multi-language settings are only available for the site owner.'
      - 'Please contact the site owner to unlock this feature.'
      - 'Please ask the site owner to upgrade to Pro to unlock this feature.'
      - 'Please make sure any teammates have quit the editor before you try to revert.'
      - 'Their unsaved changes may be lost if you start editing!'
  - url: https://www.strikingly.com/content/blog/team-update-store-manager-role-teammate-search/
    quotes:
      - 'Store Managers can edit products and process orders.'
order: 1
---

Every Strikingly site belongs to one account, the site owner. The owner invites teammates to that site, up to ten in Strikingly's 2021 instructions,[^1] and gives each of them one of five roles: admin, editor, store manager, blogger or agent.[^2]

| Role | Can work on | Kept away from |
|---|---|---|
| Admin | Almost everything the owner can[^3] | Deleting the site, adding or removing teammates |
| Editor | Sections, styles and the blog[^4] | Analytics, settings, form responses, the store[^3] |
| Store Manager | Products and orders[^5] | Everything outside the store[^3] |
| Blogger | Blog posts and blog settings[^4] | Not spelled out |
| Agent | Audience and Live Chat[^4] | Not spelled out |

Strikingly does not list what bloggers and agents are kept away from, so look at the site through a test account before you rely on it. No role is limited to certain pages: an editor can edit every section.

## Access is per site

A teammate sees only the sites they have a role on.[^2] No invitation covers a whole account, so an agency with 20 client sites [adds people](doc:strikingly/admin/add-users) 20 times.

## Choose the owner with care

Only the owner can delete the site or add and remove teammates,[^3] and multi-language settings stay with the owner too.[^4] When a feature needs a higher plan, teammates are told to ask the owner to upgrade.[^4]

If a freelancer builds a client's site in their own account, the client depends on them for the plan and for every later change of access. Create the site in the client's account and invite the freelancer as an admin.

## Publishing is a separate choice

For teammates who edit the site, the blog or the store, the owner can also allow or refuse publishing. If the box is unchecked, that person can only save drafts of the site, of blog posts, or of new products.[^4] A Strikingly article from 2022 says bloggers cannot publish at all,[^3] which does not fit a checkbox made for blog posts. Look at the box itself when you invite a blogger.

## Pick a role for tracking work

The tracking ID and custom code fields are in the site's settings, which an editor cannot open.[^3] Anyone who has to install a tag therefore needs to be an **Admin**, and that also gives them form responses and customer orders. For a contractor, it can be safer to paste the ID or code yourself.

None of these roles is read-only. If someone only needs the numbers, add them to [Google Analytics](doc:google-analytics/admin/add-users) instead of to the site.

## Working at the same time

Several teammates can edit one site together and see each other's changes.[^2] Two cases need care:[^4]

- **Blog posts.** If you open a post that someone else is editing, their unsaved changes may be lost.
- **Restoring an old version.** Everyone else has to leave the editor first.
