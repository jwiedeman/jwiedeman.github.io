---
title: Remove a user
summary: Suspend someone to block access now, or remove them for good, and check what else they could still reach.
status: imported
order: 5
---

Go to **[[fact:shopify#users_path]]** and open the person.

| Action | Effect |
|---|---|
| **Actions → Suspend** | Blocks access. You can reactivate them later |
| **Actions → Remove** | Deletes the account. It cannot be undone |

Suspend first if someone leaves suddenly. You can remove them when you are sure nothing depends on the account. Their name stays in the activity log and on orders they worked on.

The store owner cannot be removed. Ownership has to be transferred to someone else first. For an agency, see [collaborators](doc:shopify/admin/collaborators#when-the-work-ends).

## What removing a user does not do

- **Access tokens keep working.** A private app they created still has its token. Issue a new one if they could have copied it.
- **The collaborator code stays the same.** If they knew it, generate a new one under **[[fact:shopify#users_path]] → Security**.
- **Shared logins still work.** Change any password they knew, including the owner's, the domain registrar's and the email account's.
- **Other platforms are separate.** Remove them from analytics, ad accounts and the payment provider too.
