---
title: Roles and account structure
summary: MediaMath users have a type, a role (admin, manager or reporter) and access scoped to organizations, agencies, advertisers, campaigns or strategies, plus flags for margins, segments and data.
status: reviewed
checked: 2026-12-16
sources:
  - https://apidocs.mediamath.com/apis/campaigns-api/openapi
order: 2
---

## Structure

| Level | Holds |
|---|---|
| Organization | Your company's whole MediaMath account, with contracts and fees |
| Agency | A group of advertisers, often one per agency team or business unit |
| Advertiser | Pixels, audiences and creatives for one brand |
| Campaign | Budget, flight dates, goal and merit pixels |
| Strategy | Targeting, inventory and bidding inside a campaign |

## Roles

The API stores these on each user. Infillion does not publish a description of each, so the "can do" column below is our reading of the names.

| Role | Likely meaning |
|---|---|
| `admin` | Manages users and settings within their scope |
| `manager` | Builds and changes campaigns |
| `reporter` | Reads reports only |

Users also have a type, such as `internal` (MediaMath or Infillion staff) or `agency`, and flags that widen or narrow access:

| Flag | Allows |
|---|---|
| `edit_campaigns` | Changing campaigns |
| `edit_margins_and_performance` | Changing margins and performance settings |
| `view_organizations` | Seeing organization-level settings |
| `edit_segments`, `view_segments` | Managing or seeing audience segments |
| `edit_data_definition`, `view_data_definition` | Managing or seeing pixel data definitions |
| `view_dmp_reports` | Data platform reports |
| `manage_contracts`, `view_contracts` | Contracts and fees |

## Scope

Access is granted per organization, agency, advertiser, campaign or strategy. Give agency staff the advertisers they run and nothing above. Keep `edit_margins_and_performance` and contract flags to the people who own commercial terms; margins decide what clients are charged.
