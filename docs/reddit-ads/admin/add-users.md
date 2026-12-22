---
title: Add a user
summary: As a business admin, open Business, then Users, choose Invite new members, enter their emails, pick a business role, then the ad accounts and roles; they accept by email or under Pending invitations.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.reddithelp.com/articles/Knowledge/Add-users-to-a-Reddit-Ads-account
    quotes:
      - "You'll need to be an administrator to manage user roles."
      - "Your members can be managed in Business > Users, which you can find in the Ads Manager navigation menu."
      - "Members must have a Reddit account before they can use Reddit Ads."
      - "Select Invite new members."
      - "Each address should be separated with a space."
      - "This will apply to all the members that you're inviting."
      - "Choose the ad accounts to add your members to and their role."
      - "You can manage your pending members in Invitations."
      - "change your existing member's business and advanced roles with Edit > Member details & business role"
      - "Search for a business entity or use Add to grant this member more access."
      - "Change this member's role. You can also use this to revoke their access to this account."
      - "This does not include invited members."
  - url: https://business.reddithelp.com/articles/Knowledge/Create-and-manage-your-Reddit-Ads-account
    quotes:
      - "you can accept it in the invite email or in Reddit Ads"
      - "Open Pending invitations."
      - "Verify your email and reopen Accounts. If the invite still doesn't appear, ask a business admin to resend it."
  - url: https://business.reddithelp.com/articles/Knowledge/business-manager
    quotes:
      - "Once enabled, only users with an authorized email can accept invites."
      - "Existing non-compliant members won’t be affected."
      - "Require either all members or all business admins to set up 2FA."
      - "two-factor authentication (2FA) requirements in Business > Business Details"
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/business/system-users
    quotes:
      - "The integration then relies on that user remaining active and authorized."
      - "Business Admins must create System Users during the OAuth process."
      - "Each Business can have up to 10 System Users."
      - "Business Admins cannot currently create, delete, archive, or rename System Users in Business Manager"
order: 3
---

You must be a business admin. Each person needs a Reddit account.[^1]

1. Open [[fact:reddit-ads#users_path]].[^1]
2. Select **Invite new members**.
3. Enter one or more email addresses, separated by spaces, with no stray characters.
4. Choose the business [role](doc:reddit-ads/admin/roles). It applies to everyone in this batch, so invite people with different roles separately.
5. Select **Next**, then choose the ad accounts and the role.
6. Confirm.

The person accepts from the email, or in Reddit Ads under **Accounts → Pending invitations**. If they see nothing, they should verify their email address and reopen **Accounts**; otherwise resend the invitation.[^2] Pending members are listed under **Invitations**.[^1]

## If an invitation cannot be accepted

Check **Business → Business Details**. A business can keep a list of allowed email domains, and people outside it cannot accept invitations. The list does not remove members who joined earlier. The same screen can require two-factor authentication for all members or for admins only.[^3]

## Change access

Open the member on **Users**:[^1]

- **Edit → Member details & business role** changes the business role.
- **Edit role** changes or removes their role on an ad account.
- **Add** grants another ad account or asset.

The CSV export lists members, roles and permissions, but leaves out people who have not accepted yet.[^1]

## Software and agencies

An integration authorized by a person depends on that person staying active. If the developer supports it, authorize through a **System User**, which belongs to the business instead. A business admin creates it during the authorization, and a business can have ten. The feature is in open beta, and a System User cannot yet be renamed or deleted, only revoked.[^4]

Agency staff do not need invitations: set up a [partnership](doc:reddit-ads/admin/account-structure#agencies) and let the agency assign its own people.
