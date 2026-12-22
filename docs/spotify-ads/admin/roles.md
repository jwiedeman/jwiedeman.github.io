---
title: Roles
summary: 'Spotify Ads Manager has two business roles (business admin, business member) and three ad account roles (ad account admin, contributor, viewer).'
status: reviewed
checked: 2026-12-22
sources:
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/updateBusinessMemberRole
    quotes:
      - 'Allowed values: "BUSINESS_ADMIN", "BUSINESS_MEMBER"'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/updateAdAccountMemberRole
    quotes:
      - 'Allowed values: "AD_ACCOUNT_ADMIN", "AD_ACCOUNT_CONTRIBUTOR", "AD_ACCOUNT_VIEWER"'
  - url: https://adshelp.spotify.com/s/article/Update-business-or-ad-account-roles-US?language=en_US
  - url: https://adshelp.spotify.com/s/article/Remove-a-business-or-ad-account-member-US?language=en_US
order: 2
---

Everyone has one business role, plus a role on each ad account they are assigned to.

## Business roles

| Role | In the Ads API[^1] | Can do |
|---|---|---|
| **Business admin** | `BUSINESS_ADMIN` | Edit business details; see and create all ad accounts; see all people; invite people and set roles; edit billing, tax and payment; receive all transactional emails |
| **Business member** | `BUSINESS_MEMBER` | See their own details, the business admins and the ad accounts assigned to them |

Spotify recommends having more than one business admin, so access is not lost when someone leaves.

## Ad account roles

| Role | In the Ads API[^2] | Can do |
|---|---|---|
| **Ad account admin** | `AD_ACCOUNT_ADMIN` | Everything a contributor can, plus set members' roles, edit billing, tax and payment, and receive the account's transactional emails |
| **Contributor** | `AD_ACCOUNT_CONTRIBUTOR` | View, create, edit and delete campaigns and their assets. Cannot see billing, invoices or ad credits |
| **Viewer** | `AD_ACCOUNT_VIEWER` | View campaigns and their assets. Cannot see billing, invoices or ad credits |

Give agencies **Contributor** on the ad accounts they run, and keep business admin and ad account admin within your own company.

## Changing roles

- Business role: **People**, the gear icon next to the person. Business admins only.
- Ad account role: open the ad account's page and click the person's current role. Business admins and ad account admins.
