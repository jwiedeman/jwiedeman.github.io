---
title: Roles and permissions
summary: "The five teammate roles on a Strikingly site, what each can touch, and the separate setting for publishing."
status: proven
checked: 2026-12-22
sources:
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
  - url: https://www.strikingly.com/content/blog/team-update-store-manager-role-teammate-search/
    quotes:
      - 'Store Managers can edit products and process orders.'
  - url: https://www.strikingly.com/content/blog/collaboration-software/
    quotes:
      - 'such as admin, editor, store manager, blogger, agent etc.'
order: 3
---

A teammate has one of five roles: admin, editor, store manager, blogger or agent.[^4] The owner is whoever holds the site in their account.

| Role | Can work on | Kept away from |
|---|---|---|
| Admin | Almost everything the owner can[^1] | Deleting the site, adding or removing teammates |
| Editor | Sections, styles and the blog[^2] | Analytics, settings, form responses, the store[^1] |
| Store Manager | Products and orders[^3] | Everything outside the store[^1] |
| Blogger | Blog posts and blog settings[^2] | Not spelled out |
| Agent | Audience and Live Chat[^2] | Not spelled out |

Strikingly does not list what bloggers and agents are kept away from, so look at the site through a test account before you rely on it. Multi-language settings stay with the owner.[^2]

## Publishing is a separate choice

For teammates who edit the site, the blog or the store, the owner can also allow or refuse publishing. If the box is unchecked, that person can only save drafts of the site, of blog posts, or of new products.[^2] A Strikingly article from 2022 says bloggers cannot publish at all,[^1] which does not fit a checkbox made for blog posts. Look at the box itself when you invite a blogger.

## Pick a role for tracking work

The tracking ID and custom code fields are in the site's settings, which an editor cannot open.[^1] Anyone who has to install a tag therefore needs to be an **Admin**, and that also gives them form responses and customer orders. For a contractor, it can be safer to paste the ID or code yourself.

None of these roles is read-only. If someone only needs the numbers, add them to [Google Analytics](doc:google-analytics/admin/add-users) instead of to the site. And none is limited to certain pages: an editor can edit every section.
