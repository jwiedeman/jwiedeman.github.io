---
title: "Roles"
summary: "Snap roles exist at the Organization level (admin, business admin, data admin, agency admin, member) and the ad account level (admin, general, creative, audience, reports, agency member)."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.snap.com/api/marketing-api/Ads-API/roles
    quotes:
      - "Admin access to everything in the Organization and all Ad Accounts including creating, updating, deleting entities, adding new Members, assigning Roles."
      - "deleting an entire Ad Account requires the business_admin role"
      - "but cannot manage the entities within individual ad accounts or catalogs"
      - "this Role has reporting access only to all Ad Accounts in the Organization"
      - "cannot change business details and can only add/manage Agency Members"
      - "Required for all Members who do not have the admin role, also a prerequisite for Ad Account Roles"
      - "Has full control of sub-Ad Account level entities (Campaigns, Ad Squads, Ads)"
      - "Has full control of Creative and Media entities, and read access to all other entities."
      - "Has full control of Audience entities"
      - "Has read-only access to the Ad Account for reporting purposes."
      - "Can manage ad account details, payment methods, and advertiser collateral but cannot manage assets or members."
      - "In order to be assigned a Catalog role the Member in question first needs the Organization role type member."
      - "Catalog Admins can edit and view existing catalogs"
      - "Catalog Advertisers can create ads from catalogs which they have been assigned to"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/GetStarted
    quotes:
      - "Please note that you must be a Organization Admin to view this section of the page."
  - url: https://developers.snap.com/api/marketing-api/Ads-API/changelog
    quotes:
      - "2026-07-01\nUpdated the Roles section with two new roles agency_admin and agency_member"
  - url: https://www.leadsie.com/blog/how-to-give-and-get-access-to-snapchat-ads
    quotes:
      - "Campaign Manager: manages campaigns"
      - "Data Manager: can upload or manage target audience segments."
      - "Data Analyst: can review advertising collateral and view performance metrics"
      - "Creative Manager: works on creating/managing ad content."
      - "Account Admin: manages account details"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/faq
    quotes:
      - "Manager where the role is referred to as Data Manager."
order: 2
---

Role names here are the ones Snap's Marketing API uses.

## Organization roles

Everyone in the Organization has one of these.[^1]

| Role | Can do |
|---|---|
| `admin` | Everything in the Organization and all its ad accounts, including adding members and assigning roles. Cannot delete a whole ad account |
| `business_admin` | Payment methods, roles and Organization details; create, update and delete ad accounts. Cannot manage what is inside them |
| `data_admin` | Reporting on all ad accounts, nothing else |
| `agency_admin` | Close to admin, but cannot change business details and can manage only agency members |
| `member` | Required for everyone who is not `admin`, and before any ad account role |

Only an Organization admin can see and generate Conversions API tokens.[^2]

## Ad account roles

These apply to one ad account at a time.[^1]

| Role | Can do | Label in Ads Manager |
|---|---|---|
| `admin` | Everything in the ad account | Account Admin |
| `general` | Create and manage campaigns, ad squads and ads | Campaign Manager |
| `creative` | Manage creatives and media; read everything else | Creative Manager |
| `audience` | Manage audiences | Data Manager |
| `reports` | Read-only reporting | Data Analyst |
| `agency_member` | Ad account details, payment methods and collateral, on assigned accounts only | Not confirmed |

The labels come from a third-party guide, matched to the API names by what each can do.[^4] Snap's own FAQ calls the `reports` role "Data Manager" instead,[^5] so read the description on screen before you assign either one.

The two agency roles were added to Snap's documentation on July 1, 2026.[^3] Older guides and tools will not mention them.

Catalogs have separate roles: `catalog_admin` can edit the catalogs assigned to it and advertise from them, and `catalog_advertiser` can only advertise from them. Both need the Organization `member` role first.[^1]

## Which to give

Give `member` plus one ad account role by default. Keep Organization `admin` for two or three people, so that one leaving does not lock you out.
