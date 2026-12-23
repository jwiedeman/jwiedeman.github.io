---
title: How access works
summary: Zyro logins are gone; a moved site is controlled by one Hostinger account, which can share the whole hosting plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.hostinger.com/support/8596186-zyro-user-migration-to-hostinger/
    quotes:
      - "Once your account is migrated to Hostinger, you won't be able to use Zyro anymore."
      - "If you already have a Hostinger account, use your Hostinger account's login credentials"
      - "you'll be able to log in using your Zyro account's login credentials"
      - "All your websites will be connected to a single AI Builder & Web Hosting plan"
  - url: https://www.hostinger.com/support/1583777-how-to-share-access-to-your-account-at-hostinger/
    quotes:
      - "Account Sharing grants access to an entire hosting plan, not to a single domain or website."
      - "Sharing a hosting plan gives the other user access to all websites under that plan."
  - url: https://www.hostinger.com/support/1583535-how-to-create-multiple-logins-to-your-account-at-hostinger-for-friends-or-customers/
    quotes:
      - "FTP file access and MySQL database access are not available for websites created using Hostinger AI Builder."
      - "This option is available only on Agency hosting plans and allows you to grant access to a single website without sharing the entire hosting plan."
  - url: https://www.hostinger.com/support/10656950-hostinger-agency-hosting-plans-how-to-add-a-collaborator-to-my-website/
    quotes:
      - "Per-website access sharing is available for WordPress sites, Node.js sites, custom sites, and sites built with Hostinger AI Builder manual mode."
      - "Sites built with Hostinger AI Builder agentic mode support access sharing at the order level only, not per website."
order: 1
---

Nobody can sign in to Zyro anymore. A moved site belongs to a Hostinger account: the one its owner already had, or one opened with the old Zyro login.[^1] Hostinger's rules now decide who else can edit it.

## Sharing covers the plan, not the site

Hostinger's Account Sharing works on a whole hosting plan. Anyone you add can reach every website under it.[^2]

That matters for former Zyro customers in particular. If you had several Zyro plans, the move put all of your sites on a single Hostinger plan.[^1] A freelancer invited to fix one of them gets the rest as well.

## Limit someone to one site

- **Agency hosting plan:** this is the only plan type that can share a single website.[^3] It works for sites in the builder's manual mode, but not for sites built in its AI chat ("agentic") mode.[^4]
- **FTP or database accounts:** Hostinger suggests these for limited access on other sites, but they are not available for sites made with its builder.[^3]

On any other plan, sharing the hosting means sharing every site on it. If someone only needs numbers, give them access in Google Analytics instead.

## Next steps

[Roles and permissions](doc:zyro/admin/roles) compares the two roles. [Add and remove users](doc:zyro/admin/add-users) has the steps.
