---
title: How access works
summary: One account owns each Wix site, collaborators get a role on it, and site members are visitors with a login and no access to the dashboard.
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/overview/auth-permissions/identities
    quotes:
      - "A Wix user is a site owner or collaborator."
      - "can belong to multiple Wix accounts, for example as a collaborator on another Wix user's site"
      - "Sites, domains, and installed apps belong to an account"
      - "A member is an authenticated identity."
      - "a site collaborator can appear as a member when browsing the site and as a Wix user when working in the dashboard or editor"
      - "that member session carries an extra Admin role on top of their member roles"
  - url: https://dev.wix.com/docs/go-headless/project-management/invite-collaborators
    quotes:
      - "Go to Settings > Roles & Permissions."
      - "Adding someone as a collaborator gives them access to your project's dashboard and settings, but not to your frontend code."
  - url: https://dev.wix.com/docs/api-reference/account-level/studio-workspace/skills/hand-over-a-site-to-a-client
    quotes:
      - "Only the site owner can transfer a site. A Co-Owner can't."
  - url: https://dev.wix.com/docs/api-reference/business-solutions/cms/collection-management/data-permissions/sample-flows.md
    quotes:
      - "Can manage and edit all sites and apps in the account, including billing, domains and inviting people, but cannot close account."
  - url: https://dev.wix.com/docs/overview/auth-permissions/authentication-methods
    quotes:
      - "Account owners and co-owners can create keys."
      - "all sites in the account, or specific sites only"
order: 1
---

A Wix site belongs to an account, and so do its domains and installed apps.[^1] Everyone else who works on it is a collaborator with a role. Each person has their own Wix login, and one login can work on sites owned by many different people.[^1]

## Three kinds of people

| Who | What they are | Where you manage them |
|---|---|---|
| Owner | The account the site belongs to | [Transfer the site](doc:wix/admin/add-users#transfer-the-site-to-someone-else) to change it |
| Collaborator | A Wix user with a role on the site | [[fact:wix#roles_path]] [^2] |
| Site member | A visitor who has a login on the published site[^1] | Not on the roles page |

The same person counts as a Wix user in the dashboard and as a member on the live site. An owner or collaborator who logs in to the live site is a member with an extra Admin role, so some things work for them that fail for other members.[^1] Test a members-only page with a separate member account that has no role on the site.

## Site access and account access

A role can cover one site or the whole account. An Account Admin (Co-Owner) manages every site in it, with billing and domains.[^4] An agency that wants to give a client one site should invite them to that site and not to the account.

## What the owner alone can do

Only the owner can transfer the site; a co-owner cannot.[^3] An account co-owner cannot close the account either.[^4] If an agency or a former employee owns the site, the business depends on that person to get it back. Make the business the owner, and invite the agency.

## Access that is not on the roles page

- **API keys.** Owners and co-owners can create keys that reach one site or every site in the account.[^5] Review them when a co-owner leaves.
- **Code outside Wix.** For a Headless site, a role opens the dashboard and not the frontend code, which lives in your own repository.[^2]
- **Marketing tools.** A role on the site gives no access to the Google Analytics property or Meta pixel connected to it. Those have their own users.
