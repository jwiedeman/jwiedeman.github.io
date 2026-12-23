---
title: Roles and permissions
summary: A moved Zyro site has two shared roles at Hostinger, Collaborator and Admin; the difference is spending money.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.hostinger.com/support/1583777-how-to-share-access-to-your-account-at-hostinger/
    quotes:
      - "When you grant access, you choose a role for the shared user: Collaborator or Admin."
      - "Admin can manage services and make purchases using your added payment method. Collaborator can manage services but can't make purchases."
      - "Purchase using the owner's saved payment method ❌ Not allowed ✅ Allowed"
      - "Manage website files ✅ Allowed ✅ Allowed"
      - "Edit DNS, if the domain is included in the shared access ✅ Allowed ✅ Allowed"
      - "Add or manage payment methods ❌ Not allowed ❌ Not allowed"
      - "Invite other users to the account ❌ Not allowed ❌ Not allowed"
      - "Transfer, unlock, or edit domain contact info ❌ Not allowed ❌ Not allowed"
      - "Create or set up email accounts ❌ Not allowed ❌ Not allowed"
      - "Delete the account ❌ Not allowed ❌ Not allowed"
      - "This message appears when a shared user tries to perform an action reserved for the account owner."
  - url: https://www.hostinger.com/support/4883367-how-to-get-shared-access-to-another-account-at-hostinger/
    quotes:
      - "you will be able to purchase new hosting plans or domains with an already added payment method"
      - "or manage backorders Add websites Set up new hosting or email plans"
order: 3
---

Zyro sites are now managed through Hostinger, where the account owner can share access as **Collaborator** or **Admin**. Both can manage the services you share. Only Admin can buy things with your saved payment method.[^1]

| Action | Collaborator | Admin | Owner only |
|---|---|---|---|
| Manage website files | Yes | Yes | |
| Edit DNS, if the domain is shared | Yes | Yes | |
| Buy with the owner's saved payment method | No | Yes | |
| Add or change payment methods | No | No | Yes |
| Invite other people | No | No | Yes |
| Transfer or unlock a domain, or edit its contacts | No | No | Yes |
| Set up email accounts | No | No | Yes |
| Delete the account | No | No | Yes |

The rows above come from Hostinger's own permission table, which has a few more.[^1] Its companion article adds that a shared user cannot add websites or set up new hosting or email plans.[^2] That applies to Admins too, so an Admin can buy a hosting plan but the owner has to set it up.

## Which role to give

Choose Collaborator unless the person has to renew or buy services for you. Admin sounds like the normal choice for a developer, but what it adds is permission to spend: an Admin can buy new hosting plans and domains with your saved payment method.[^2]

Neither role is an editor or viewer role. There is no read-only option among the two, so someone who needs to look but not touch should get screenshots or access to your analytics tool.

## "Action for this resource is not allowed"

A shared user sees this message when they try something reserved for the owner.[^1] It is a role limit and not a fault. The owner has to do that step.
