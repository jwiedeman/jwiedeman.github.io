---
title: How access works
summary: "Access is given per site, not per account. One owner holds the site and the plan, and teammates get a role on it."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.strikingly.com/content/blog/online-collaboration/
    quotes:
      - 'You can even send invites to up to 10 team members to each of your created websites.'
  - url: https://www.strikingly.com/content/blog/collaboration-software/
    quotes:
      - 'All team members can access the website they are playing a role for on their Strikingly dashboard.'
      - 'Simultaneous editing is allowed so all changes made by collaborators are reflected in the site editor in real-time.'
  - url: https://static-assets.strikinglycdn.com/webpack/1287.e71ffd214aab95e92d1c-site-bundle.js
    quotes:
      - 'Please contact the site owner to unlock this feature.'
      - 'Please ask the site owner to upgrade to Pro to unlock this feature.'
      - 'Please make sure any teammates have quit the editor before you try to revert.'
      - 'Their unsaved changes may be lost if you start editing!'
  - url: https://www.strikingly.com/content/blog/the-power-of-online-collaboration-how-to-work-together-in-the-new-normal/
    quotes:
      - 'an administrator with almost the same access as you (site owner), except that they cannot delete the site and add/remove teammates'
      - 'cannot access site analytics, settings, form responses, and the Simple Store Feature'
order: 1
---

Every Strikingly site belongs to one account, the site owner. The owner invites teammates to that site, up to ten in Strikingly's 2021 instructions,[^1] and gives each one a [role](doc:strikingly/admin/roles). A teammate sees only the sites they have a role on.[^2] There is no invitation that covers a whole account, so an agency with 20 client sites [adds people](doc:strikingly/admin/add-users) 20 times.

## What stays with the owner

Only the owner can delete the site or add and remove teammates.[^4] When a feature needs a higher plan, teammates are told to ask the owner to upgrade.[^3]

This makes the choice of owner matter. If a freelancer builds a client's site in their own account, the client depends on them for the plan and for every later change of access. Create the site in the client's account and invite the freelancer as an admin.

## Working at the same time

Several teammates can edit one site together and see each other's changes.[^2] Two cases need care:[^3]

- **Blog posts.** If you open a post that someone else is editing, their unsaved changes may be lost.
- **Restoring an old version.** Everyone else has to leave the editor first.

## Access to the numbers

No role is made only for viewing statistics, and an editor cannot open them at all.[^4] Give analysts access in [Google Analytics](doc:strikingly/with/google-analytics) instead.
