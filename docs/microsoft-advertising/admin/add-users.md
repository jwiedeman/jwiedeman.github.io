---
title: Add a user
summary: A Super Admin or Standard User opens User management, selects Invite user, enters the email and role, and sends. The person accepts by email and can sign in with any Microsoft or work account.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_ssuserroles
  - https://learn.microsoft.com/en-us/advertising/customer-management-service/userinvitation?view=bingads-13
order: 3
---

1. Open [[fact:microsoft-advertising#users_path]]. You must be a Super Admin or a Standard User.
2. Select **Invite user**.
3. Enter the person's details, the [role](doc:microsoft-advertising/admin/roles) and, for roles other than Super Admin, the accounts they can use.
4. Select **Send**.

The person gets an activation email. The address is only where the invitation goes; they can accept it with a different sign-in. Invitations currently expire after 30 days, according to the API reference.

Most accounts allow up to [[fact:microsoft-advertising#users_per_account]] users.

## Change a role

In [[fact:microsoft-advertising#users_path]], find the person's tile, select **Edit**, choose the new **Account role** and **Save**. Only a Super Admin can change Super Admin roles; a Standard User cannot change roles at all in Microsoft's role summary.

## Agencies

Do not invite agency staff as users. Accept a client link from the agency's manager account instead, as described in [account structure](doc:microsoft-advertising/admin/account-structure#agencies). Never share one login between people: you lose the change history by person and cannot remove one person alone.

## If it does not work

- **No Invite user option.** You are an Advertiser Campaign Manager or Viewer.
- **Cannot invite a Super Admin.** Only Super Admins can.
- **The person sees no accounts.** They accepted with a different login than the one they now use, or were given no accounts.
