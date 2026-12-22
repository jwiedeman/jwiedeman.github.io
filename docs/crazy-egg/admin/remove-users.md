---
title: Remove a user
summary: Admins remove people from the Manage Team page; Crazy Egg does not publish the exact clicks, so afterward check the public links the person shared and pause any that should stop.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.crazyegg.com/knowledge-base/team-member-permissions/
    quotes:
      - "They can also add and remove other Team Members."
  - url: https://support.crazyegg.com/knowledge-base/providing-member-level-team-members-access-to-a-new-site/
    quotes:
      - "Now, click on My Account – Manage Team along the left-hand side (blue menu)."
      - "Find your teammate’s name (the requestor for this change) and select the dropdown under Access Level column."
      - "Click on the pencil icon to the far right-hand side."
  - url: https://support.crazyegg.com/knowledge-base/how-do-i-manage-my-shared-links/
    quotes:
      - "Only Admin team members will have access to this area."
      - "Select Manage Sharing."
      - "You’ll be able to see which team member created the shared links, how many times the links have been viewed"
      - "To generate a new URL share link or pause the existing sharing link, hover over the white space to the far right of the page link name."
  - url: https://support.crazyegg.com/knowledge-base/sharing-user-recordings/
    quotes:
      - "you’ll learn how to share a recording by sending a public Share Link"
  - url: https://support.crazyegg.com/knowledge-base/how-do-i-change-the-account-owners-email-address/
    quotes:
      - "Share your account password with them so they can log in."
order: 3
---

Only Admins can remove people.[^1] Open **My Account → Manage Team** and find the person's row. Crazy Egg documents the **Access Level** dropdown and the pencil icon on that row,[^2] but we found no article that shows the removal step. If you cannot see it, lower the person to Read-Only on one site and ask Crazy Egg support to remove them.

## Check what they leave behind

1. Open **My Account → Manage Sharing**, which only Admins can see. It lists every shared link, who made it and how often it was viewed.[^3]
2. Hover at the far right of a link's row to pause it or give it a new URL.[^3] Share links are public,[^4] and we found nothing that says they stop when the person who made them is removed.
3. If you use single sign-on, remove them in your identity provider too.
4. If they ever owned the account, change its password. Crazy Egg's documented way to hand over ownership is to change the email address and share the password with the new owner.[^5]

To delete visitors' data rather than a teammate, see [Delete data](doc:crazy-egg/admin/delete-data).
