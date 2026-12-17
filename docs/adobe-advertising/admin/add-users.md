---
title: Add a user
summary: Invite DSP users from Settings → Users with their email (the link lasts 24 hours); add Search, Social, & Commerce users in Adobe Admin Console and assign a product profile.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/user-invite.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/user-resend-invite.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/user-administration.md
order: 3
---

## Advertising DSP

You must be a DSP administrator user.

1. Open [[fact:adobe-advertising#dsp_users_path]] (or **Settings → Account → Edit users**).
2. Under **Invitations**, click **Send Invite**.
3. Enter the email address and click **Send Invite**.

The person gets a link valid for 24 hours; resend it from the same screen if it expires. Once accepted, they see every advertiser in the account with read-only access until an administrator raises it. See [roles](doc:adobe-advertising/admin/roles).

## Search, Social, & Commerce

You must be a system admin or product admin for the instance.

1. Go to [adminconsole.adobe.com](https://adminconsole.adobe.com) and choose your organization.
2. Under **Products & services**, open **Adobe Advertising, Search, Social, & Commerce** for the right client instance.
3. On **Product profiles**, open the profile the person needs (usually Basic or Read-Only Optimization), or add them to a user group already assigned to it.
4. Add the user by email and save.

Repeat for each client instance they need. For many users, Admin Console's bulk CSV upload and user groups save time.

## Agencies

Invite each person by their own address. Shared logins make it impossible to remove one person or see who changed a bid.
