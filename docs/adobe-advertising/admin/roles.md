---
title: Roles and permissions
summary: "Search, Social, & Commerce has four fixed Admin Console product profiles, while Advertising DSP keeps its own user list where new people start read-only."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/user-administration.md
    quotes:
      - "You can't edit the product permissions for the default product profiles or delete the default product profiles."
      - "For users who need visibility into portfolios, simulations, and campaigns without any edit or create capabilities."
      - "For power users who need full portfolio settings access including advanced expert-level controls."
      - "Don't assign this right to anyone unless you have a proper business justification."
      - "| Ads Edit | | ✓ | | ✓ |"
      - "| Edit Bulksheets | ✓ | ✓ | ✓ | ✓ |"
      - "| View Bulksheets | | ✓ | | ✓ |"
      - "| View Conversions | | ✓ | | ✓ |"
      - "| View Spend Recommendations | | ✓ | | ✓ |"
      - "| Edit Scheduled Reports | | ✓ | | ✓ |"
      - "Each product profile for an organization must have a unique name."
      - "Super user who manages all products for the organization"
      - "Manages access to a specific [!DNL Adobe] product"
      - "Permission to view a feature doesn't by itself allow a user to create, edit, or delete its data."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-efid.md
    quotes:
      - "*Agency account manager, [!DNL Adobe] account manager, and administrator user roles only*"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/user-invite.md
    quotes:
      - "Administrator users can invite a new user for the account."
      - "New users have read-only access by default."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/advertiser-create.md
    quotes:
      - "*Not Available to Read-only Users*"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/introduction/billing/account-funding.md
    quotes:
      - "Only DSP users with the [!UICONTROL General] and [!UICONTROL Admin] user roles can see the [!UICONTROL Usable Funds]."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/legacy-ui/admin/role-about.md
    quotes:
      - "Only users with [!DNL Adobe] account manager and administrator roles can assign roles to users."
order: 2
---

## Search, Social, & Commerce

The new interface takes its permissions from Adobe Admin Console. There are four default product profiles, which you cannot edit or delete:[^1]

| Profile | Can do | Give it to |
|---|---|---|
| **Read-Only Optimization** | See portfolios, simulations and campaigns | Stakeholders, finance |
| **Basic Optimization** | Edit campaigns, ad groups, objectives and basic portfolio settings | Day-to-day managers |
| **Expert Optimization** | Also edit ads, conversions, scheduled reports, accounts and expert portfolio settings, and use spend recommendations | Senior search specialists |
| **[Optimization] Admin** | Everything, including creating client instances | Almost nobody. Adobe says to have a business reason |

Some limits are not obvious from the names. Basic users cannot edit ads or even see the conversions list. And Adobe's permission table ticks **Edit Bulksheets** for all four profiles, including Read-Only, but **View Bulksheets** only for Expert and Admin.[^1] Bulksheets change campaigns in bulk, so test what a read-only user can really do before you hand out that profile.

You can build custom profiles. View and edit rights are separate, so grant both. A profile name can be used only once in the organization, so put the client instance in it, such as `Simulations_Only_JP`.[^1]

Two kinds of administrator matter. A **system admin** manages every Adobe product in the organization. A **product admin** manages users and profiles for this product.[^1]

The older interface has its own roles, which only administrators and Adobe account managers can assign.[^6] Setting up a conversion feed, for example, is limited to administrators, agency account managers and Adobe account managers.[^2]

## Advertising DSP

DSP keeps its own user list, under [[fact:adobe-advertising#dsp_users_path]]. New users are read-only, and only administrators can invite people.[^3] Read-only users cannot create advertisers.[^4] The **General** and **Admin** roles can see how much money is left in the account.[^5] Adobe publishes no full table of DSP roles, so ask your account team before you rely on one.
