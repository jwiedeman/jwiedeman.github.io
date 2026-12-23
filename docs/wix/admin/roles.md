---
title: 'Roles and access'
summary: 'Who can get into a Wix site and what the main roles allow: owner, co-owner, collaborators and site members, and access the roles page does not show.'
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/overview/auth-permissions/identities
    quotes:
      - 'A Wix user is a site owner or collaborator.'
      - "can belong to multiple Wix accounts, for example as a collaborator on another Wix user's site"
      - 'Sites, domains, and installed apps belong to an account'
      - 'A member is an authenticated identity.'
      - 'a site collaborator can appear as a member when browsing the site and as a Wix user when working in the dashboard or editor'
      - 'that member session carries an extra Admin role on top of their member roles'
  - url: https://dev.wix.com/docs/go-headless/project-management/invite-collaborators
    quotes:
      - 'Go to Settings > Roles & Permissions.'
      - "Adding someone as a collaborator gives them access to your project's dashboard and settings, but not to your frontend code."
      - "Standard roles don't include access to your project's Headless Settings."
  - url: https://dev.wix.com/docs/api-reference/business-solutions/cms/collection-management/data-permissions/sample-flows.md
    quotes:
      - 'Can manage and access all aspects of sites, including billing and domains, plus invite other people and set their permissions.'
      - 'Can manage and edit all sites and apps in the account, including billing, domains and inviting people, but cannot close account.'
      - 'Can edit text, links, and media sources for this site and collections in the CMS. Can also publish site.'
  - url: https://dev.wix.com/docs/api-reference/account-level/studio-workspace/skills/hand-over-a-site-to-a-client
    quotes:
      - "it can manage the site's settings and apps in the dashboard but can't edit the site"
      - "don't suggest Admin (Co-Owner), which gives full control"
      - "Only the site owner can transfer a site. A Co-Owner can't."
  - url: https://dev.wix.com/docs/overview/site-features-tools/secrets-manager
    quotes:
      - 'Only collaborators with the Admin (Co-Owner) or Website Manager roles can view or manage secrets in the dashboard.'
  - url: https://dev.wix.com/docs/api-reference/business-solutions/blog/introduction
    quotes:
      - 'Can fully manage a blog, but not other areas of a site.'
      - 'Can create and publish their own posts on a blog.'
      - "Can create posts, but can't publish them."
  - url: https://dev.wix.com/docs/api-reference/account-level/about-account-level-apis
    quotes:
      - 'Wix provides several predefined roles, such as co-owner, website manager, and website designer. Account owners and co-owners can also define custom roles.'
  - url: https://dev.wix.com/docs/velo/apis/wix-pricing-plans-backend/introduction
    quotes:
      - 'The following roles are predefined with'
      - 'Owner Admin (Co-Owner) Website Manager Website Designer Back Office Manager'
  - url: https://dev.wix.com/docs/develop-websites-sdk/code-your-site/developer-environments/editors/collaboration/about-site-collaboration
    quotes:
      - 'collaborators must be assigned a role with Edit Site permissions'
      - 'without it, they cannot publish changes or test features on the live site'
  - url: https://dev.wix.com/docs/api-reference/account-level/user-management/sites/contributors/introduction
    quotes:
      - 'Contributors can be assigned to specific locations to limit their access and management capabilities to only those locations.'
  - url: https://dev.wix.com/docs/api-reference/account-level/user-management/sites/contributors/change-role
    quotes:
      - "Updates all of a contributor's roles for the specified site, overriding any existing roles."
  - url: https://dev.wix.com/docs/overview/auth-permissions/authentication-methods
    quotes:
      - 'Account owners and co-owners can create keys.'
      - 'all sites in the account, or specific sites only'
order: 1
---

A Wix site belongs to an account, and so do its domains and installed apps.[^1] Everyone else who works on it is a collaborator with a role, set under **[[fact:wix#roles_path]]**.[^2] Each person has their own Wix login, which can work on sites owned by many different people.[^1]

Give people the lowest role that covers their work. For a client who runs the business side, that is usually Back Office Manager. For someone who only updates text and pictures, it is Content Writer.

## What each role can do

| Role | Can | Cannot |
|---|---|---|
| Owner | Everything, including billing, domains and other people's roles[^3] | |
| Admin (Co-Owner) | Full control of the site[^4] | Transfer the site[^4] |
| Website Manager | View and manage the site's stored secrets,[^5] which a co-owner can do too | |
| Back Office Manager | Manage settings and apps in the dashboard[^4] | Edit the site[^4] |
| Content Writer | Edit text, links, media and CMS collections, and publish the site[^3] | |
| Blog editor | Manage the whole blog[^6] | Touch other areas of the site[^6] |
| Blog writer | Create and publish their own posts[^6] | |
| Guest writer | Create posts[^6] | Publish them[^6] |

This is not the full list. We could confirm only these rows in documents that are open to check. Wix also has a Website Designer role,[^7] and apps can bring rights of their own: installing Pricing Plans gives five roles, Website Designer among them, the right to manage plans.[^8] Read the description beside each role before you send the invitation.

Despite its name, Content Writer is not a drafting role. Agree who publishes before you hand it out.

## Site access and account access

A role can cover one site or the whole account. A co-owner of the account manages every site in it, with billing and domains, but cannot close the account.[^3] An agency that wants to give a client one site should invite them to that site and not to the account.

Only the owner can transfer a site.[^4] If an agency or a former employee owns it, the business depends on that person to get it back. Make the business the owner and invite the agency. If it is already the wrong way round, [transfer the site](doc:wix/admin/add-users#transfer-the-site-to-someone-else).

## Developers need Edit Site, and usually Publish

Changing a site's code takes a role with the **Edit Site** permission. **Publish** is separate. Without it, a developer cannot test anything that works only on the live site,[^9] which includes [custom code and most tracking](doc:wix/troubleshoot/common-problems#it-works-in-preview-and-not-on-the-live-site-or-the-reverse).

## Custom roles

Owners and co-owners can define their own roles.[^7] You need one when a standard role is too broad, or for areas the standard roles leave out, such as Headless Settings.[^2] In a business with several branches, a person can also be limited to certain locations.[^10]

If you change roles by API, send the complete list each time. The call replaces every role the person has on the site.[^11]

## Site members are not collaborators

A site member is a visitor with a login on the published site.[^1] An owner or collaborator who logs in there is a member with an extra Admin role,[^1] so some things can work for them that fail for other members. Test a members-only page with a separate member account that has no role on the site.

## Access that is not on the roles page

- **API keys.** Owners and co-owners can create keys that reach one site or every site in the account.[^12] Review them when a co-owner leaves.
- **Code outside Wix.** For a Headless site, a role opens the dashboard and not the frontend code,[^2] which lives in your own repository.
- **Marketing tools.** A role on the site gives no access to the Google Analytics property or Meta pixel connected to it. Those have their own users.
