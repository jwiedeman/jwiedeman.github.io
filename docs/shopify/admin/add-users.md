---
title: Add a user
summary: Invite someone to the Shopify admin and give them a role. Needs the Grow plan or higher.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.shopify.com/en/manual/your-account/users/invite-users
  - https://help.shopify.com/en/manual/your-account/users/users-plan-requirements
order: 3
---

You must be the store owner or have the Administrator role, and the store needs a free place on its [plan](doc:shopify/admin/plans). On Basic there are none. For an agency or freelancer, use a [collaborator account](doc:shopify/admin/collaborators), which takes no place.

1. Go to **[[fact:shopify#users_path]]** and click **Add users**.
2. Make sure **Admin user** is selected.
3. Enter the email address and click **Add**. Add more addresses if they should all have the same role.
4. Leave **Secure sign-in method** on, so that the person must use a passkey or two-step authentication.
5. Under **Roles**, click **Assign** and pick a [role](doc:shopify/admin/roles), or create one.
6. Read the **Permission summary**, then click **Save**.

The person gets an email and clicks **Accept invite**. Until then they show as **Pending**.

## If it does not work

| Problem | Fix |
|---|---|
| **Add users** is missing or blocked | You are on Basic, the plan is full, or you are not an administrator |
| The invitation expired | It lasts 7 days. Remove the user and add them again. There is no need to wait |
| The email never came | Check the address and the spam folder, then remove and add the user again |
| They can log in but a page is missing | Their roles do not include it. Add a role or edit one |
