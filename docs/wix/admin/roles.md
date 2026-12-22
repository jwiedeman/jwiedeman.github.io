---
title: Roles and permissions
summary: "What Wix's main roles can do, which ones can reach secrets, and why editing and publishing are separate permissions."
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/api-reference/business-solutions/cms/collection-management/data-permissions/sample-flows.md
    quotes:
      - "Can manage and access all aspects of sites, including billing and domains, plus invite other people and set their permissions."
      - "Can manage and edit all sites and apps in the account, including billing, domains and inviting people, but cannot close account."
      - "Can edit text, links, and media sources for this site and collections in the CMS. Can also publish site."
  - url: https://dev.wix.com/docs/api-reference/account-level/studio-workspace/skills/hand-over-a-site-to-a-client
    quotes:
      - "it can manage the site's settings and apps in the dashboard but can't edit the site"
      - "don't suggest Admin (Co-Owner), which gives full control"
      - "Only the site owner can transfer a site. A Co-Owner can't."
  - url: https://dev.wix.com/docs/overview/site-features-tools/secrets-manager
    quotes:
      - "Only collaborators with the Admin (Co-Owner) or Website Manager roles can view or manage secrets in the dashboard."
  - url: https://dev.wix.com/docs/api-reference/business-solutions/blog/introduction
    quotes:
      - "Can fully manage a blog, but not other areas of a site."
      - "Can create and publish their own posts on a blog."
      - "Can create posts, but can't publish them."
  - url: https://dev.wix.com/docs/api-reference/account-level/about-account-level-apis
    quotes:
      - "Wix provides several predefined roles, such as co-owner, website manager, and website designer. Account owners and co-owners can also define custom roles."
  - url: https://dev.wix.com/docs/develop-websites-sdk/code-your-site/developer-environments/editors/collaboration/about-site-collaboration
    quotes:
      - "collaborators must be assigned a role with Edit Site permissions"
      - "without it, they cannot publish changes or test features on the live site"
  - url: https://dev.wix.com/docs/api-reference/account-level/user-management/sites/contributors/introduction
    quotes:
      - "Contributors can be assigned to specific locations to limit their access and management capabilities to only those locations."
  - url: https://dev.wix.com/docs/api-reference/account-level/user-management/sites/contributors/change-role
    quotes:
      - "Updates all of a contributor's roles for the specified site, overriding any existing roles."
  - url: https://dev.wix.com/docs/velo/apis/wix-pricing-plans-backend/introduction
    quotes:
      - "The following roles are predefined with"
      - "Owner Admin (Co-Owner) Website Manager Website Designer Back Office Manager"
  - url: https://dev.wix.com/docs/go-headless/project-management/invite-collaborators
    quotes:
      - "Standard roles don't include access to your project's Headless Settings."
order: 3
---

Give people the lowest role that covers their work. For a client who runs the business side, that is usually Back Office Manager. For someone who only updates text and pictures, it is Content Writer.

| Role | Can | Cannot |
|---|---|---|
| Owner | Everything, including billing, domains and other people's roles[^1] | |
| Admin (Co-Owner) | Full control of the site[^2] | Transfer the site[^2] |
| Website Manager | View and manage the site's stored secrets[^3] | |
| Back Office Manager | Manage settings and apps in the dashboard[^2] | Edit the site[^2] |
| Content Writer | Edit text, links, media and CMS collections, and publish the site[^1] | |
| Blog editor | Manage the whole blog[^4] | Touch other areas of the site[^4] |
| Blog writer | Create and publish their own posts[^4] | |
| Guest writer | Create posts[^4] | Publish them[^4] |

This is not the full list. We could confirm only these rows in documents that are open to check. Wix also has a Website Designer role,[^5] and apps can bring rights of their own: installing Pricing Plans gives five roles, Website Designer among them, the right to manage plans.[^9] Read the description beside each role before you send the invitation.

**Content Writer can publish.**[^1] The name suggests a drafting role, so agree who publishes before you hand it out. On a blog, a Guest writer can draft and cannot publish.[^4]

**A co-owner of the account is not a co-owner of one site.** The account version covers every site in it, with billing and domains.[^1]

## Developers need Edit Site, and usually Publish

Changing a site's code takes a role with the **Edit Site** permission. **Publish** is separate. Without it, a developer cannot test anything that works only on the live site,[^6] which includes [custom code and most tracking](doc:wix/troubleshoot/common-problems#it-works-in-preview-and-not-on-the-live-site-or-the-reverse).

## Custom roles

Owners and co-owners can define their own roles.[^5] You need one when a standard role is too broad, or for areas the standard roles leave out: access to Headless Settings, for example, is in none of them.[^10]

In a business with several branches, a person can also be limited to certain locations.[^7]

## Change a role by API

The call that changes a role replaces every role the person has on the site.[^8] Send the complete list each time, not only the new one.
