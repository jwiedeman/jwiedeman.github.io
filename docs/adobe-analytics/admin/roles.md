---
title: Roles and permissions
summary: Access comes from Admin Console product profiles that list report suites, dimensions, metrics and tools, and every user needs at least one report suite plus Workspace Project Access.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/home.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/admin-roles-in-analytics.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/product-profile.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/analytics-tools.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/report-suite-tools.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/user-management/user-management.md
order: 2
---

Adobe Analytics has no fixed roles like Viewer or Editor. Access is built from **product profiles** in Adobe Admin Console ([[fact:adobe-analytics#admin_console]]). A profile is a bundle of permission items; a user gets the combined permissions of every profile they are in.

## Admin types

| Role | Can do | Give it to |
|---|---|---|
| **System administrator** | Everything in Admin Console for the organization, but no product access until they add themselves | IT owner of Adobe licenses |
| **Product admin** (Analytics) | Everything in Analytics, including report suite settings and all users' assets | Two or three people who own the implementation |
| **Product profile admin** | Add and remove users in one profile, and assign it to user groups. Cannot change its permissions | Team leads |
| **Support admin** | Opens tickets with Customer Care with extra standing; no extra product rights | The Analytics owner who deals with Adobe support |
| **Developer** | API access through Adobe Developer Console, limited to the profile's permissions | Engineers building integrations |
| **User** | Whatever their profiles allow | Everyone else |

Tags (Data Collection) is a separate product in Admin Console, listed as Experience Platform Launch, with its own profiles. People who publish tags need access there, not in Analytics.

## What goes in a profile

| Category | Controls |
|---|---|
| **Report Suites** | Which suites, including virtual ones, the user can see. At least one is required |
| **Metrics** | Which metrics. Custom events are listed as "Custom Event 1–1000" and apply to that number in every suite in the profile |
| **Dimensions** | Which dimensions. eVars are listed as "Custom Conversion 1–250", props as custom traffic variables |
| **Report Suite Tools** | Per-suite features: Processing Rules (which also covers bot rules), Classifications, Channels (marketing channels), Custom Data Warehouse Report, Data Feeds Manager, traffic and conversion variable settings |
| **Analytics Tools** | Company-wide features: **Workspace Project Access** (required to use Analytics), Segment Creation, Calculated Metric Creation, Annotation Creation, Segment Publishing, Code Manager, Logs, Web Services, Activity Map, MCP access and more |

Most categories have an **Auto-include** switch, which also grants items added in the future (new report suites, new eVars). Use it for admin profiles, and leave it off where you want tight control.

## A sensible set

- **Analytics admins**: all categories, auto-include on.
- **Analysts**: their report suites, all dimensions and metrics, Workspace Project Access, Segment and Calculated Metric Creation, Custom Data Warehouse Report.
- **Viewers**: one or two virtual report suites, Workspace Project Access, nothing else. They can open projects shared with them.
- **Agencies**: a virtual report suite limited to their brand or campaigns. Leave out revenue metrics if they should not see them.

Because custom events and eVars are granted by number, hiding `event5` hides it in every suite in the profile. Keep sensitive metrics on the same numbers across suites so one rule covers them.

Before the move to Admin Console, users were managed inside Analytics. That legacy screen survives as **Analytics users & admin**, used for asset transfer and old logins; see [remove a user](doc:adobe-analytics/admin/remove-users).
