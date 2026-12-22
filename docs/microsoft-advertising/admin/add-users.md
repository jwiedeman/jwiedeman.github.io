---
title: Add a user
summary: A Super Admin or Standard user opens User management, selects Invite user, enters the email and role, and sends. The person has 30 days to accept, with any Microsoft account.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_ssuserroles
    quotes:
      - "Go to Settings > User management."
      - "Select Invite user."
      - "Select Send invitation."
      - "you can update their role without sending a new invitation"
      - "Standard users can add or remove Standard, Campaign, and Viewer users."
      - "Standard users can't edit, remove, or manage users assigned the Super role."
      - "Check your junk or spam folder."
  - url: https://learn.microsoft.com/en-us/advertising/customer-management-service/userinvitation?view=bingads-13
    quotes:
      - "if you do not limit access to specific accounts, the user will have access to all accounts in the hierarchy"
      - "The recipient can accept any of the invitations, and can sign up with credentials that differ from the invitation email address."
      - "the only way to cancel the invitation is through the Microsoft Advertising web application"
      - "the operation will not fail and the user will be granted access for all accounts within the specified customer"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_invitenewuser
    quotes:
      - "You have 30 days to activate your account after you receive the"
      - "make sure that you're logged out of any alternate email accounts or use an InPrivate/Incognito browser"
      - "Remember that you can only use an email address (a Microsoft account) to sign in to Microsoft Advertising."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutaccts
    quotes:
      - "Manager account 15 users 6 ad accounts"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_hierarchiesversusmu
    quotes:
      - "With hierarchies, you grant management rights to a group of users from another account."
      - "With multi-user access, you remove access one by one for individuals."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_securitybestpractices
    quotes:
      - "Maintaining an accurate change history requires each user to sign in with a different user name or email address."
order: 3
---

1. Open [[fact:microsoft-advertising#users_path]]. You need the Super Admin or Standard [role](doc:microsoft-advertising/admin/roles).
2. Select **Invite user**.
3. Enter the email address and choose the role.
4. Select **Send invitation**.[^1]

If you are offered a choice of accounts, make it. An invitation that is not limited reaches every account in the hierarchy, including ones linked later. A Super Admin always gets all of them, even if you tried to limit the invitation.[^2]

The person has 30 days to accept.[^3] The email address is only where the invitation goes: they can accept with a different Microsoft account, so the name in your user list may not match the one you invited.[^2]

A manager account can have [[fact:microsoft-advertising#users_per_manager_account]] users.[^4]

## Change a role

In [[fact:microsoft-advertising#users_path]], find the person, select **Edit**, choose the role and save. No new invitation is needed. A Standard user can do this only for people who are not Super Admins.[^1]

## Agencies

Link the agency's manager account instead of inviting its staff. A link covers their whole team and ends in one step; invited users have to be removed one by one.[^5] See [agencies](doc:microsoft-advertising/admin/account-structure#agencies).

Do not share one login. The change history can then no longer say who changed what.[^6]

## If the invitation does not work

- **No email.** Look in the junk folder, then resend.[^1]
- **The link opens the wrong account.** Sign out of other Microsoft accounts, or open the link in a private window.[^3]
- **Two invitations with different roles.** Both stay valid, and the person can accept either. Cancel the wrong one in the web interface; the API cannot.[^2]
