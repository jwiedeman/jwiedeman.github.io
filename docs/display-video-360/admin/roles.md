---
title: Roles
summary: DV360 has ten user roles in five families, given per partner or advertiser. Admin exists only at partner level and is the only role that manages users and billing.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/displayvideo/answer/2723011
  - https://developers.google.com/display-video/api/guides/getting-started/overview
order: 2
---

| Role | Level | Can do |
|---|---|---|
| **Admin** | Partner only | Everything: campaigns, creatives, audiences, inventory, Floodlight, reports, users, advertisers, billing, approving links and list sharing |
| **Standard** | Partner or advertiser | The same campaign and reporting work, sees users but cannot change them, no billing |
| **Read only** | Partner or advertiser | View data and build reports |
| **Reporting only** | Partner or advertiser | Create and manage reports |
| **Planner** | Partner or advertiser | View campaigns, creatives, Floodlight and reports with costs; change plans and inventory |
| **Planner – limited** | Partner or advertiser | Planner without cost data; cannot start, accept or negotiate deals |
| **Reporting only – limited** | Partner or advertiser | A restricted set of client-safe reports, with client cost metrics |
| **Creative** | Partner or advertiser | Manage creatives; view media plans without costs |
| **Creative admin** | Partner or advertiser | Creative, plus managing other creative users |
| **Partner client** | Partner or advertiser | A view that hides linked accounts, billable cost and platform fees |

## Rules

- A person has one role per partner or advertiser, and all their roles must come from the same family: standard, client-safe, creative, planning-limited or partner client. You cannot make someone Standard on one advertiser and Creative on another.
- Only Admin, Standard and Read only can use the [API](doc:display-video-360/reference/apis).

## What to give

Standard at advertiser level for traders, Read only or Reporting only for analysts, the limited roles for clients who should not see your fees, and Admin for two or three people at the partner. Access to Campaign Manager 360, GA4 and Search Ads 360 is granted separately in each.
