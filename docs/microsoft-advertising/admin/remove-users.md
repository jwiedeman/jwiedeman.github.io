---
title: Remove a user
summary: A Super Admin or Standard user opens User management, selects the person and deletes them. A primary contact must be replaced first, and agency access is ended by unlinking.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_ssuserroles
    quotes:
      - "Go to Settings > User management."
      - "Select Delete."
      - "Confirm the action."
      - "The user will no longer be able to access the account."
      - "Standard users can add or remove Standard, Campaign, and Viewer users."
      - "Standard users can't edit, remove, or manage users assigned the Super role."
      - "Serve as Primary Contact ✓ ✓ — —"
  - url: https://learn.microsoft.com/en-us/advertising/customer-management-service/deleteuser?view=bingads-13
    quotes:
      - "You cannot delete a user who is the primary user of any accounts."
      - "Only a user with Super Admin credentials can delete users."
  - url: https://learn.microsoft.com/en-us/advertising/guides/account-hierarchy-permissions?view=bingads-13
    quotes:
      - "To programmatically act on behalf of a Microsoft Advertising user, you must obtain their consent."
      - "The access token has the same roles and access to the same accounts as the user has in the Microsoft Advertising web application."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutagencyclientprocess
    quotes:
      - "hover over Settings and select Direct managers"
      - "You can also select Immediately."
  - url: https://learn.microsoft.com/en-us/advertising/customer-management-service/userinvitation?view=bingads-13
    quotes:
      - "Accepted invitations are not included in the SearchUserInvitations response."
      - "After you invite a user, the only way to cancel the invitation is through the Microsoft Advertising web application."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_hierarchiesversusmu
    quotes:
      - "With hierarchies, you grant management rights to a group of users from another account."
order: 4
---

1. If the person is the **primary contact** of an account, choose another first. Microsoft does not delete a user who is one.[^2] The new contact must be a Super Admin or Standard user.[^1]
2. Open [[fact:microsoft-advertising#users_path]] and select the person.
3. Select **Delete** and confirm. They lose access to the account.[^1]

A Standard user can remove Standard, Campaign and Viewer users. Only a Super Admin can remove a Super Admin.[^1] Through the API, the `DeleteUser` reference asks for Super Admin credentials in every case.[^2]

## When someone leaves

- **Move API connections first.** A tool or script works through the consent of one person and has that person's access.[^3] Reconnect it with another login before you delete theirs.
- **Check for open invitations.** Someone who was invited and never accepted is a pending invitation, not a user. Cancel it in the web interface.[^5]
- **Check that another Super Admin remains.** See [roles](doc:microsoft-advertising/admin/roles#keep-two-super-admins).

## Remove an agency

Staff who work through a link are users of the agency's manager account, not of yours, so there is nobody to delete.[^6] Open **Settings → Direct managers**, select **Unlink**, and pick a date or **Immediately**.[^4] If the agency pays the bills, read [what happens to billing](doc:microsoft-advertising/admin/account-structure#agencies) before you do.
