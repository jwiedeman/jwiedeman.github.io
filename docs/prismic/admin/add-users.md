---
title: Add and remove users
summary: Invite people by email under Settings, Users. The Free plan has one user, and only the owner can hand the repository over.
status: proven
checked: 2026-12-22
sources:
  - url: https://prismic.io/docs/users
    quotes:
      - "Starting from the starter plan, you can invite users to your repository."
      - "Enter their email, choose a role (if available), and send the invite."
      - "They'll get an email and also see the pending invite in their dashboard."
      - "Go to Settings > Users and click the Remove button next to their name."
      - "Only the repository owner can transfer ownership to another user."
      - "The transfer is completed once the new owner accepts the invitation."
      - "The transfer happens immediately."
      - "the new owner will be billed against the card currently on file until they replace it"
      - "If the current owner has lost access to a repository, an administrator can request ownership"
      - "In Small and Starter plans, all users are Administrators."
      - "Manage user roles"
  - url: https://prismic.io/pricing
    quotes:
      - "Users 1 3 7 25 Unlimited Unlimited"
  - url: https://prismic.io/docs/billing
    quotes:
      - "Billing notifications are always sent to the current repository owner."
      - "To send future billing communications to another email address, you must transfer repository ownership to that email address"
      - "This includes API/CDN usage, user count, and locale count."
  - url: https://prismic.io/docs/account
    quotes:
      - "Transfer ownership to another user or delete the repository."
      - "Leave the repository if you are an administrator, or ask an owner/administrator to remove you."
  - url: https://prismic.io/docs/repository-settings
    quotes:
      - "Create and manage them in Settings → API & Security"
order: 2
---

## Add a user

You need to be an administrator or the owner,[^1] and the plan must have a free place.

1. Open the repository and go to [[fact:prismic#users_path]].
2. Enter the person's email address.
3. Choose a [role](doc:prismic/admin/roles), if the plan offers one.
4. Send the invite.[^1]

The person gets an email. The invite also waits in their Prismic dashboard, so if the email is lost, ask them to log in with the invited address and look there.[^1]

| Plan | Free | Starter | Small | Medium | Platinum | Enterprise |
|---|---|---|---|---|---|---|
| Users | 1 | 3 | 7 | 25 | Unlimited | Unlimited |

These limits are per repository.[^2] On Starter and Small, everyone you add is an administrator.[^1]

## Remove a user

Go to [[fact:prismic#users_path]] and click **Remove** next to the name.[^1] Do this in every repository the person worked on, since each has its own list.

Then look at [[fact:prismic#tokens_path]], where access and write tokens are managed.[^5] Prismic's documentation does not say whether removing a person affects the tokens they created or copied. Replace any that they could have seen.

You also have to remove people before a downgrade. A repository can move only to a plan whose user limit it already meets.[^3]

## Transfer ownership

Each repository has one owner, and only the owner can hand it over. Go to [[fact:prismic#users_path]] and scroll to **Transfer ownership**. On a paid plan you pick an existing user and the change is immediate. On the Free plan you enter an email address, and the change happens when that person accepts.[^1]

What an agency should know when handing a site to a client:

- **The card stays.** The plan and payment method belong to the repository, so your card is charged until the client replaces it.[^1]
- **Billing email follows the owner.** The only way to send it to another address is to transfer ownership.[^3]
- **A lost owner can be replaced.** If the owner can no longer log in, an administrator can ask support for ownership through the chat inside the repository.[^1]

An owner who wants to close their Prismic account must first transfer or delete every repository they own.[^4]
