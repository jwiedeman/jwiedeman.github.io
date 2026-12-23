---
title: Roles and account structure
summary: A MediaMath user has a list of numbered roles, such as admin, manager or reporter plus separate edit and view rights, and access to chosen organizations, agencies and advertisers.
status: proven
checked: 2026-12-22
sources:
  - url: https://apidocs.mediamath.com/_bundle/apis/campaigns-api/openapi.yaml
    quotes:
      - '- 2: "admin", - 3: "manager", - 4: "reporter", - 5: "internal", - 6: "agency" , - 7: "edit_data_definition", - 8: "view_data_definition", - 9: "edit_segments", - 10: "view_segments"'
      - '- 11: "edit_campaigns", - 13: "edit_margins_and_performance", - 14: "view_organizations", - 15: "view_dmp_reports", - 16: "manage_contracts", - 17: "view_contracts".'
      - "Some values can't be used with each other, for example 3 and 4. For more information use \"/roles\" request."
      - 'The name of the organization with whom the contract is held.'
      - 'Each `pixel_id` must reference an event pixel that belongs to the campaign''s advertiser.'
      - 'user_permission_update: type: object required: - permissions properties: permissions: type: object properties: organization_ids:'
      - 'Cross-Advertiser Pixel Targeting allows Advertisers to target other Advertiser Event Pixels within their Agency and any other similarly enabled Agency under the same Organization.'
      - 'List all advertiser siblings when parent agency has allow_x_adv_pixels set to true'
      - 'summary: List User Permissions for a Strategy'
  - url: https://apidocs.mediamath.com/guides/mcp/getting-connected
    quotes:
      - 'require the appropriate role (e.g., Trader with edit access, Manager, or Admin)'
      - 'Read-only users will be able to discover and inspect entities but not modify them.'
      - 'The agent can only access organizations, agencies, and advertisers you have permission to view or edit.'
      - 'scoped to the same permissions as your MediaMath user account'
  - url: https://apidocs.mediamath.com/guides/mcp/tool-reference
    quotes:
      - 'Searches advertisers with filters for agency, organization, domain, identity, and compliance flags.'
      - 'Searches agencies with filters for organization, data sharing, MFA posture, and status.'
      - 'Creates a new campaign under a specified advertiser.'
      - 'merit pixel is set on the parent campaign'
order: 2
---

Two things decide what a person can do: their **roles**, and the part of the account they have been given.

## Account structure

The levels are organization, agency, advertiser, campaign and strategy, each inside the one before.[^3] The organization is whoever holds the contract.[^1]

The advertiser is the level to plan around. A campaign can only count conversions from event pixels of its own advertiser,[^1] so a brand that is split over two advertisers needs its pixels twice.

## Roles

The API stores roles as numbers.[^1]

| ID | Role | ID | Role |
|---|---|---|---|
| 2 | `admin` | 10 | `view_segments` |
| 3 | `manager` | 11 | `edit_campaigns` |
| 4 | `reporter` | 13 | `edit_margins_and_performance` |
| 5 | `internal` | 14 | `view_organizations` |
| 6 | `agency` | 15 | `view_dmp_reports` |
| 7 | `edit_data_definition` | 16 | `manage_contracts` |
| 8 | `view_data_definition` | 17 | `view_contracts` |
| 9 | `edit_segments` | | |

Some cannot be combined. `manager` and `reporter`, for example, exclude each other. `GET /roles` returns the list with more detail.[^1]

The public documentation does not define each role. It does say that creating campaigns and changing strategies takes a manager, an admin, or a trader with edit access, and that read-only users can look but not change.[^2] Ask support for the exact limits of `admin` before you hand it out.

`edit_margins_and_performance` and the two contract roles touch commercial terms, by their names. Keep them away from people who only build campaigns, and from clients who should not see your margin.

## Access

Access is granted by listing organizations, agencies and advertisers. The API request has no field for a single campaign or strategy, although you can look up who can reach one.[^1] The advertiser is therefore the narrowest thing you can hand to a client or freelancer through the API.

An AI assistant connected through the Agent Connector gets the same access as the user it signs in as.[^2] Give it its own reporting-only user until you trust it with budgets.

## Sharing pixels between advertisers

By default, plan for each advertiser's pixels to be separate. An agency setting (`allow_x_adv_pixels`) opens them to the other advertisers in that agency. An organization setting (`allow_x_agency_pixels`) extends this to other agencies that have it switched on too.[^1] Check both if the account holds competing clients, because one could target the other's visitors.
