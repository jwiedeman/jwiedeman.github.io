---
title: Roles and permissions
summary: Webnode has an owner, administrators and editors, set for each site. What each one can do, and what is left to the owner alone.
status: proven
checked: 2026-12-22
sources:
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430741-how-to-invite-collaborators-to-edit-a-website
    quotes:
      - "Editors can edit page content but do not have access to website administration and therefore cannot order premium services."
      - "Administrators can edit page content and also have access to website administration. This means they can create email accounts, back up the website, register domains, activate Premium services, download invoices, or invite other users to manage the website. They cannot, however, delete the website."
      - "Each user is invited to collaborate on a single project only."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430759-how-to-accept-an-invitation-to-collaborate-on-webnode
    quotes:
      - "only the owner has complete access to all settings"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430814-how-to-move-premium-services
    quotes:
      - "This function is only available to the project owner"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000575904-how-to-change-the-owner-of-a-specific-project-on-an-account
    quotes:
      - "The project owner is understood to be the \"primary\" login email address for the given project"
      - "All automated emails related, for example, to the activation and expiration of premium services and domains for the given project will then be sent to this new email address."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430777-how-to-add-a-contact-form
    quotes:
      - "To view the entire message you then need to log in to your website, with an owner or administrator account."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430805-allowing-access-to-password-protected-pages
    quotes:
      - "it is not possible to divide locked pages into groups or give different permissions to different users"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000518975-bandwidth
    quotes:
      - "We will contact you in advance via email (project owner's email address) about an approaching bandwidth limit."
order: 3
---

Every Webnode site has one owner, and can also have administrators and editors.[^1] Only the owner can reach every setting.[^2] A role covers one site only. Someone who works on three of your sites needs three invitations.[^1]

| | Owner | Administrator | Editor |
|---|:---:|:---:|:---:|
| Edit page content[^1] | Yes | Yes | Yes |
| Read form messages in the site's administration[^5] | Yes | Yes | No |
| Create mailboxes, make backups, register domains[^1] | Yes | Yes | No |
| Buy paid services and download invoices[^1] | Yes | Yes | No |
| Invite other people[^1] | Yes | Yes | No |
| Move a paid plan or domain to another site[^3] | Yes | No | No |
| Delete the site[^1] | Yes | No | No |

An administrator can spend money and let other people in, so give that role only to someone you would trust with both. A copywriter needs **Editor**.

Webnode describes no role between the two, so we know of no way to make someone an editor of one page, or to give a bookkeeper the invoices alone.

## The owner is an email address

The owner is whoever holds the site's main login address. Webnode sends its messages about the activation and expiry of plans and domains to that address,[^4] and a warning when the site nears its [bandwidth limit](doc:webnode/troubleshoot/slow-loading#check-the-bandwidth-limit-first).[^7] If nobody reads that inbox, the first sign of trouble is a site that stops working.

If the owner is leaving, [hand the site to a new owner](doc:webnode/admin/add-users#hand-over-a-site) while they can still read that inbox.

## Visitors who log in are not collaborators

Pages can be locked so that only registered visitors see them. These members are separate from the roles above and have no levels: anyone you approve can open every locked page.[^6] If two groups of customers must not see each other's pages, Webnode's member area will not do it.
