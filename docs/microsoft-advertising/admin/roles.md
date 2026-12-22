---
title: Roles
summary: Microsoft Advertising has four user roles. Super Admin controls payment methods and all users, Standard manages campaigns and most users, Campaign runs ads, and Viewer reads.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_ssuserroles
    quotes:
      - "Manage users, account settings, billing, campaigns, and account-level operations."
      - "Create, manage, and optimize campaigns without broader account administration responsibilities."
      - "View account information, campaign performance, and reports without making changes."
      - "Standard users can add or remove Standard, Campaign, and Viewer users."
      - "Standard users can't edit, remove, or manage users assigned the Super role."
      - "Standard users can complete these billing tasks only when a valid payment method is available."
      - "Because Standard users cannot add or remove payment methods"
      - "Super users can only be added at the manager account level. They automatically have access to all current and future accounts."
      - "View payment methods ✓ ✓ ✓ ✓"
      - "View billing pages ✓ ✓ ✓ ✓"
      - "Add, edit, or delete payment methods ✓ — — —"
      - "Manage account details ✓ ✓ — —"
      - "Serve as Primary Contact ✓ ✓ — —"
      - "start with the lowest level of access needed"
  - url: https://learn.microsoft.com/en-us/advertising/guides/account-hierarchy-permissions?view=bingads-13
    quotes:
      - "Advertiser Campaign Manager"
      - "This role has permissions to view selected accounts and add, edit, or delete campaigns within the selected accounts."
      - "The Aggregator role is provisioned by special request"
      - "An aggregator or reseller builds a Bing Ads API application to manage the campaigns of their advertising clients"
      - "Super Admin permissions on linked customers are restricted if the link permission (CustomerLinkPermission) is"
      - "Their permissions are not restricted if the link permission is"
      - "the same accounts and user role permissions available in the Microsoft Advertising web application are available to the user programmatically through the API"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_usernamepermissions
    quotes:
      - "You can be a Super Admin, a Standard User, an Advertiser Campaign Manager, or a Viewer for each manager account you have access to."
order: 2
---

| Role | Can do | Cannot do |
|---|---|---|
| **Super** (Super Admin) | Everything: payment methods, all users, links between manager accounts | |
| **Standard** (Standard User) | Campaigns, account details, insertion orders, most payments, and adding or removing Standard, Campaign and Viewer users | Add or delete payment methods; touch Super users |
| **Campaign** (Advertiser Campaign Manager) | Create, edit and delete campaigns; run reports | Users, payments, account details |
| **Viewer** | See campaigns, reports and billing pages | Change anything |

The short names are from Microsoft's current help article;[^1] the long ones are still used in other help pages[^3] and the API.[^2] They are the same four roles.

Three details decide most cases:[^1]

- A Super user sees every current and future account in the manager account. You cannot limit one to a single account.
- Every role, Viewer included, can see payment methods and billing pages. There is no role that hides spending.
- Only Super and Standard users can be an account's primary contact.

Start people on the lowest role that works; it can be raised later without a new invitation.

## Keep two Super Admins

Only a Super Admin can manage payment methods and other Super Admins.[^1] If the only one leaves, nobody inside the account can appoint the next, so keep two.

## API access and agencies

A script or tool acts with the role of the person who authorized it.[^2] Give reporting tools a Viewer login.

Agency staff who come in through a [link](doc:microsoft-advertising/admin/account-structure#agencies) keep their role from the agency's side. A Super Admin there is restricted in your account when the link is *Standard*, and unrestricted when it is *Administrative*.[^2]

A fifth role, Aggregator, is for resellers who manage clients through the API. Microsoft grants it on request.[^2]
