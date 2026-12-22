---
title: Roles
summary: Reddit gives each member a business role (Member or Business admin) and a role on each ad account (Analyst, Creator or Administrator), with optional catalog, profile and partner roles.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.reddithelp.com/articles/Knowledge/Add-users-to-a-Reddit-Ads-account
    quotes:
      - "While they can interact with the business, they do not have permission to manage its assets."
      - "A member with full control over your business. They can manage all assets, members, and settings."
      - "Manage pending members, profiles, and credit lines"
      - "A member that can view and edit catalogs in the business."
      - "They can view and download performance metrics from the dashboard, but can't create or edit campaigns and creatives."
      - "Someone who can design and manage ad campaigns."
      - "They can create and edit campaigns, toggle them on or off, manage billing information, and manage members of your business who have access to your ad account."
      - "Campaigns, ad groups, and ads ✔ ✔ AI Copywriter ✔ ✔ ✔ Billing ✔ ✔ Conversions ✔ ✔ ✔ Audiences ✔ ✔ Reporting, history, and analytics ✔ ✔ ✔ Inventory type ✔ View catalog ✔ ✔ ✔"
      - "Partner roles aren't able to: Create or edit sales campaigns that have a catalog Manage billing Edit or assign business assets Access the Audience Manager"
      - "A member who can view the profile in Business Manager and Reddit Pro."
      - "manage trend keywords in Reddit Pro"
      - "A member who can create organic posts on the profile."
      - "Only managed accounts can create more ad accounts."
  - url: https://business.reddithelp.com/articles/Knowledge/pixel-sharing
    quotes:
      - "Only business admins can manage Pixels."
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/capi/direct-integration
    quotes:
      - "This can be created by a business admin associated with your business."
  - url: https://business.reddithelp.com/articles/Knowledge/partner-sharing
    quotes:
      - "This lets you set your partner's maximum allowed role"
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/business/system-users
    quotes:
      - "they cannot be assigned the Business Admin role"
order: 2
---

## Business roles

| Role | Can do |
|---|---|
| **Member** | View members, edit own details, use the ad accounts they were given. Cannot manage business assets[^1] |
| **Business admin** | Everything: members and invitations, profiles, credit lines, business details and assets[^1] |

**Catalog manager** is an extra role that lets a member edit product catalogs.[^1] Some measurement work cannot be delegated: only business admins manage pixels,[^2] and a business admin has to create the [conversion access token](doc:reddit-ads/setup/server-side#before-you-send).[^3]

## Ad account roles

From Reddit's table and role descriptions:[^1]

| Permission | Analyst | Creator | Administrator |
|---|---|---|---|
| Reporting, history, analytics | Yes | Yes | Yes |
| Conversions, view catalog | Yes | Yes | Yes |
| Campaigns, ad groups and ads | | Yes | Yes |
| Audiences | | Yes | Yes |
| Billing | | Yes | Yes |
| Inventory type | | | Yes |
| Manage members' access to the ad account | | | Yes |

Give Analyst to people who read results and Creator to people who run campaigns. The table gives Creator billing too, although Reddit's description of the role does not mention it, so assume a Creator can reach your billing. Keep Administrator to those who manage access.

## Partner roles

People from a partner business get a partner role on your ad account, up to the maximum you set.[^4] No partner role can manage billing, create or edit sales campaigns that use a catalog, assign business assets, or open the Audience Manager.[^1]

## Profile roles

Profiles are the Reddit usernames ads post from. **Observer** can view the profile in Business Manager and Reddit Pro. **Editor** and **Administrator** can also manage Reddit Pro keywords. The extra **Collaborator** permission allows organic posting.[^1]

## System Users

A System User is an identity for software, not a person. It gets a business role and ad account permissions like anyone else, but cannot be a Business admin.[^5] See [add a user](doc:reddit-ads/admin/add-users#software-and-agencies).
