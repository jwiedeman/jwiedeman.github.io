---
title: Add a user
summary: Invite a teammate from User Permissions, choose their advertiser profiles and decide whether they need billing access.
status: proven
checked: 2026-12-29
sources:
  - url: https://help.adroll.com/hc/en-us/articles/212675587-Adding-and-Managing-Users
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
      - "Enter the first name, last name, and email address"
      - "Click Save to confirm changes."
      - "the user must update it themselves"
      - "please get in touch with Customer Support"
  - url: https://apidocs.nextroll.com/guides/object-structure.html
    quotes:
      - "Every User belongs to a single Organization."
order: 3
---

You need the Administrator role, which is the one that includes user management.[^1] Give each person a separate login. AdRoll offers unlimited seats and the following invitation process.[^1]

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

"User already exists" or "email already taken" can appear when you add back someone who was removed. Customer Support has to sort it out.[^1] Each user belongs to one organization.[^2] Check which organization the invitee already works in before trying a different address.
