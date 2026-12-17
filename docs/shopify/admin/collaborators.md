---
title: Give an agency access
summary: Collaborator accounts let an agency or freelancer into a store without using a staff place. They ask, and you approve.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts
  - https://help.shopify.com/en/manual/your-account/users/users-plan-requirements
order: 4
---

The agency sends the request, not you. They need a Shopify Partner account and a 4-digit code from your store. Collaborators are free, unlimited and allowed on every plan.

## Let them in

1. Go to **[[fact:shopify#users_path]] → Security** and copy the 4-digit collaborator code.
2. Send it to the agency with a list of what they need to work on.
3. They send a request from their Dev Dashboard. You get an email and a notice in the admin.
4. Go to **[[fact:shopify#users_path]]**, filter by **Requests** and open it.
5. Check the role that was created from their request. Remove permissions they do not need.
6. Click **Accept request**.

They can ask for any permission a store has, including customer data and settings. Being a collaborator does not limit someone to themes and apps. What you approve is the only limit.

Do not accept a request you did not expect, even if it names an agency you know. Contact them first.

## What they cannot do

- Become the store owner
- Hold the Administrator role
- Use Shopify POS

They must sign in with a passkey or two-step authentication.

## When the work ends

Open the collaborator in **[[fact:shopify#users_path]]** and remove them. This cannot be undone; they would have to send a new request. Then click **Generate new code** under **Security** so the old code stops working.

Access also expires after [[fact:shopify#collaborator_expiry]] without a login. Do not depend on that for someone you no longer work with. If it happens to someone you still need, open their account and choose **Actions → Reactivate user**.

Removing a collaborator does not undo their work. Look for apps, pixels and theme code they added, and ask which accounts those report to.
