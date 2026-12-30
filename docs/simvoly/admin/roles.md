---
title: Roles and permissions
summary: An admin can be given a whole project, one website or one funnel, with chosen permissions. We found no published list of what each permission covers.
status: proven
checked: 2026-12-30
sources:
  - url: https://docs.blankblocks.com/blankblocks-platform/website-builder/dashboard-overview.md
    quotes:
      - 'Set your **admin permissions** and simply type in the email address of your admin'
      - 'This enables you to give permissions on other projects or funnels'
  - url: https://docs.google.com/document/d/1gRtNFySABEDMNlDA-5KRDY6UPRRcvLKhqwnzfo_q1yo/mobilebasic
    quotes:
      - "To add an admin to a project or a single site or funnel in a project"
      - "If websiteId is empty, the customer will receive access to all websites/funnels in the project"
  - url: https://simvoly.com/terms-and-conditions
    quotes:
      - "The email used for the registration of the account is considered as the owner of the account and has the right to request assistance from us regarding the account."
  - url: https://help.easyfunnels.io/en-us/article/inviting-a-contributorteam-member-to-a-website-as-an-admin-zniawh/
    quotes:
      - 'You can do that by going to Dashboard -> Admins.'
      - 'By clicking on Add An Admin you can invite a new person to the website.'
      - 'you can select the various levels of access you want the person to have'
      - 'They will receive an invite only to the website you invite them to.'
      - 'they will receive an email with an invitation link to register and get access to the website'
      - 'As a website owner you can always remove someone from the contributor''s list.'
  - url: https://simvoly.com/white-label
    quotes:
      - "Easily organize your customers in projects with access levels between your team members."
  - url: https://help.funnelrun.com/page-restrictions/
    quotes:
      - 'only members of a specific group would have access to that page'
  - url: https://simvoly.com/pricing
    quotes:
      - "Each customer gets their own project, with their own websites and funnels."
order: 3
---

Simvoly calls people who can work on a project admins. For each one you choose how much they can reach and what they can do there. We found no table of roles from Simvoly. Where its own guides are silent, this page relies on [resellers' help centers](doc:simvoly#where-these-pages-get-their-facts).

| Choice | Options |
|---|---|
| Scope | The entire project, one website, or one funnel[^2] |
| Permissions | Levels of access that you select when you invite the person.[^1][^4] The help centers do not list them |

The scopes come from Simvoly's own API guide for resellers, which has no setting for permissions.[^2] A single funnel is the safest choice for a freelancer who builds one campaign.

We found no statement of which permission covers custom code, billing or customer data. Before you give access to someone outside the company, invite a second address of your own with the same settings and look at what it can open.

## The owner

Simvoly treats the email address that registered the account as its owner, and that person can ask support for help with it.[^3] Register with a company address, not a contractor's. Otherwise the contractor is the one support will listen to.

## Members and resellers' customers are something else

- **Members** are visitors who sign in to see restricted pages. Their groups decide [which pages open](doc:simvoly/admin/add-users#members-of-your-website), not who can edit.[^6]
- **Customers of a reseller** each have their own project.[^7] The reseller sets access levels for its own team across those projects.[^5]

Then [invite or remove the person](doc:simvoly/admin/add-users).
