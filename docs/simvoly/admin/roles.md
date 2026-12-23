---
title: Roles and permissions
summary: An admin can be given a whole project, one website or one funnel, with chosen permissions. We found no published list of what each permission covers.
status: proven
checked: 2026-12-22
sources:
  - url: https://intercom.help/swift-websites-ai/en/articles/11788330-admins-adding-a-team-member-or-contributor-to-a-project-site-funnel
    quotes:
      - "Entire project (all websites and funnels)"
      - "Specific website only"
      - "Specific funnel inside a project"
      - "Decide what permissions they should have (e.g., builder access, admin settings, ability to add more sites)."
  - url: https://docs.google.com/document/d/1gRtNFySABEDMNlDA-5KRDY6UPRRcvLKhqwnzfo_q1yo/mobilebasic
    quotes:
      - "To add an admin to a project or a single site or funnel in a project"
      - "If websiteId is empty, the customer will receive access to all websites/funnels in the project"
  - url: https://simvoly.com/terms-and-conditions
    quotes:
      - "The email used for the registration of the account is considered as the owner of the account and has the right to request assistance from us regarding the account."
  - url: https://intercom.help/swift-websites-ai/en/articles/11788446-move-website-or-funnel-to-another-project
    quotes:
      - "Make sure you are the owner of both projects by checking the \"Admins\" tab in the Dashboard."
      - "If not, the transfer may not be possible."
  - url: https://simvoly.com/white-label
    quotes:
      - "Easily organize your customers in projects with access levels between your team members."
  - url: https://intercom.help/swift-websites-ai/en/articles/11788653-page-restrictions
    quotes:
      - "only members of a specific group (of your choosing) would have access to that page"
  - url: https://simvoly.com/pricing
    quotes:
      - "Each customer gets their own project, with their own websites and funnels."
order: 3
---

Simvoly calls people who can work on a project admins. For each one you choose how much they can reach and what they can do there. We found no table of roles from Simvoly, so the permissions below come from [a reseller's help center](doc:simvoly#where-these-pages-get-their-facts).

| Choice | Options |
|---|---|
| Scope | The entire project, one website, or one funnel[^1] |
| Permissions | Switches such as builder access, admin settings and adding more sites[^1] |

Simvoly's own API guide for resellers confirms the three scopes, but has no setting for permissions.[^2] A single funnel is the safest choice for a freelancer who builds one campaign.

We found no statement of which permission covers custom code, billing or customer data. Before you give access to someone outside the company, invite a second address of your own with the same settings and look at what it can open.

## The owner

Simvoly treats the email address that registered the account as its owner, and that person can ask support for help with it.[^3] Register with a company address, not a contractor's. Otherwise the contractor is the one support will listen to.

Ownership also limits moves. To move a website or funnel to another project, you should be marked **Owner** in the **Admins** tab of both.[^4]

## Members and resellers' customers are something else

- **Members** are visitors who sign in to see restricted pages. Their groups decide [which pages open](doc:simvoly/admin/add-users#members-of-your-website), not who can edit.[^6]
- **Customers of a reseller** each have their own project.[^7] The reseller sets access levels for its own team across those projects.[^5]

Then [invite or remove the person](doc:simvoly/admin/add-users).
