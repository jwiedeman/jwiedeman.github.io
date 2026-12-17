---
title: Roles
summary: Snap roles exist at the Organization level (admin, business admin, data admin, agency admin, member) and the ad account level (admin, general, creative, audience, reports, agency member).
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Ads-API/roles
  - https://developers.snap.com/api/marketing-api/Ads-API/members
  - https://developers.snap.com/api/marketing-api/Conversions-API/GetStarted
order: 2
---

Role names here are as Snap's Marketing API gives them. Ads Manager may label them differently.

## Organization roles

| Role | Can do |
|---|---|
| `admin` | Everything in the Organization and all its ad accounts, including adding members and assigning roles. Generates Conversions API tokens |
| `business_admin` | Payment methods, roles, Organization details; create and delete ad accounts. Cannot manage campaigns inside them. Needed to delete an ad account |
| `data_admin` | Reporting on all ad accounts, nothing else |
| `agency_admin` | Like admin, but cannot change business details and can manage only agency members |
| `member` | No access by itself. Required before someone can have any ad account role |

## Ad account roles

| Role | Can do | Give it to |
|---|---|---|
| `admin` | Everything in the ad account | The account owner |
| `general` | Create and manage campaigns, ad squads and ads | Media buyers |
| `creative` | Manage creatives and media; read everything else | Designers |
| `audience` | Manage audiences | Whoever uploads customer lists |
| `reports` | Read-only reporting | Analysts, reporting tools |
| `agency_member` | Ad account details, payment methods and collateral, on assigned accounts only | Agency staff |

Catalogs have their own roles, `catalog_admin` and `catalog_advertiser`.

Give `member` plus an ad account role by default. Keep Organization `admin` for two or three people, so that one leaving does not lock you out.
