---
title: Add a user
summary: An Administrator opens Settings → Company → User Permissions, clicks Add, enters the name and email, picks a role and profiles, and saves; the invitation link expires within two weeks.
status: reviewed
checked: 2026-12-22
sources:
  - url: https://web.archive.org/web/20250916133816/https://help.adroll.com/hc/en-us/articles/212675587-Adding-and-Managing-Users
    quotes:
      - "Click on Settings > Company > User Permissions."
      - "If adding multiple users, select Add Another Teammate."
      - "Administrator: Full access, including billing and user management."
      - "(Optional) You can also grant General Users access to billing tools."
      - "specify the profiles the user can access or select All Advertiser Profiles for full access"
      - "The link will expire within two weeks."
      - "Find the user you wish to edit and click the pencil icon."
      - "You cannot change another user's email address."
      - "If you encounter errors like 'user already exists' or 'email already taken' when re-adding a user"
      - "AdRoll offers unlimited user seats"
  - url: https://apidocs.nextroll.com/guides/object-structure.html
    quotes:
      - "Every User belongs to a single Organization."
order: 3
---

You need the Administrator role, which is the one that includes user management. Seats are unlimited,[^1] so give everyone their own login.

1. Open [[fact:adroll#users_path]].[^1]
2. Click **Add**.
3. Enter the first name, last name and email address. **Add Another Teammate** adds another person.
4. Under **Role**, choose General User or Administrator. See [roles](doc:adroll/admin/roles).
5. If a General User needs invoices, also grant access to billing.
6. Under **Profile Access**, choose the profiles, or **All Advertiser Profiles**.
7. Click **Save**.

The person gets an email with a confirmation link, which expires within two weeks.[^1]

## Change access

On the same screen, click the pencil beside the person, change the role, profiles or billing access, and click **Save**. You cannot change someone else's email address. They have to do it, or you remove them and add the new address.[^1]

## If AdRoll refuses the address

"User already exists" or "email already taken" can appear when you add back someone who was removed. Customer Support has to sort it out.[^1] The other likely cause is that the address is already in use at another company, since a user can belong to only one organization.[^2] In that case use a different address.
