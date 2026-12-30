---
title: Business and ad account roles
summary: Choose a business role first, then grant campaign or billing access on each ad account the person needs.
status: reviewed
checked: 2026-12-29
sources:
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/updateBusinessMemberRole
    quotes:
      - "PATCHhttps://api-partner.spotify.com/ads/v3/businesses/{business_id}/members/{member_id}/role"
      - 'Allowed values: "BUSINESS_ADMIN", "BUSINESS_MEMBER"'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/updateAdAccountMemberRole
    quotes:
      - "PATCHhttps://api-partner.spotify.com/ads/v3/ad_accounts/{ad_account_id}/members/{member_id}"
      - 'Allowed values: "AD_ACCOUNT_ADMIN", "AD_ACCOUNT_CONTRIBUTOR", "AD_ACCOUNT_VIEWER"'
  - url: https://adshelp.spotify.com/HelpCenter/s/article/Update-business-or-ad-account-roles-UK?language=en_GB
order: 2
---

A business role governs access to the business. Each assigned ad account also has its own role.[^3] For example, an agency analyst can review one campaign account without needing permission to manage the business.

## Business roles

| Role | In the Ads API[^1] | Permissions[^3] |
|---|---|---|
| **Business admin** | `BUSINESS_ADMIN` | Edit business details; see and create all ad accounts; see all people; invite people and set roles; edit billing, tax and payment; receive all transactional emails |
| **Business member** | `BUSINESS_MEMBER` | See their own details, the business admins and the ad accounts assigned to them |

Spotify recommends having more than one business admin, so access is not lost when someone leaves.[^3]

## Ad account roles

| Role | In the Ads API[^2] | Permissions[^3] |
|---|---|---|
| **Ad account admin** | `AD_ACCOUNT_ADMIN` | Everything a contributor can, plus set members' roles, edit billing, tax and payment, and receive the account's transactional emails |
| **Contributor** | `AD_ACCOUNT_CONTRIBUTOR` | View, create, edit and delete campaigns and their assets. Cannot see billing, invoices or ad credits |
| **Viewer** | `AD_ACCOUNT_VIEWER` | View campaigns and their assets. Cannot see billing, invoices or ad credits |

## Which role should an agency get?

Suppose an agency runs campaigns for two brands and prepares a quarterly review for a third. Give each person **Business member** access. Assign **Contributor** on the accounts they manage and **Viewer** on the one they review. Leave unrelated accounts unassigned.[^1][^2][^3]

If the reviewer cannot find an invoice, switching from Viewer to Contributor will let them delete campaigns and still leave the invoice hidden.[^3] Ask an account admin to provide the invoice.

## Changing roles

To change a business role, a business admin opens **People** and selects the gear beside the person's name. For an ad account, a business admin or ad account admin opens **Ad accounts**, chooses the gear beside the account and clicks the member's current role.[^3]

## Change a role through the Ads API

The two v3 routes end differently. Only the business route ends in `/role`.[^1][^2]

| Scope | Method and path relative to `/ads/v3` |
|---|---|
| Business | `PATCH /businesses/{business_id}/members/{member_id}/role`[^1] |
| Ad account | `PATCH /ad_accounts/{ad_account_id}/members/{member_id}`[^2] |

If the person has no membership yet, [invite or assign them first](doc:spotify-ads/admin/add-users).
