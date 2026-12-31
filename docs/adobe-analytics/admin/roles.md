---
title: User permissions and admin roles
summary: Adobe Analytics user permissions come from product profiles in Adobe Admin Console. What each admin role can do, what goes in a profile, and the minimum a user needs to log in.
status: proven
checked: 2026-12-30
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/product-profile.md
    quotes:
      - "Product profiles are permission presets that product admins can assign to users within an organization."
      - "Product profile admins cannot adjust permissions items in their product profile."
      - "Product profile admins can assign or remove product profiles to user groups."
      - "Full access to Adobe Analytics is reserved for product admins."
      - "The minimum required permissions in a single product profile to access Adobe Analytics are the following"
      - "that user has access to event1 in all report suites in the product profile"
      - "are labeled 'Custom Conversion 1-250' to keep them independent of report suites"
      - "Developers are similar to users, except they are granted the ability to use the Experience Cloud APIs"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/admin-roles-in-analytics.md
    quotes:
      - "System-level admins do not have direct access to products; however, they can give themselves access by adding themselves as a product-level admin."
      - "These users have full access to everything in Adobe Analytics, including report suite settings and user permissions."
      - "adjust permissions items in their product profile"
      - "they have no additional privileges in the Analytics interface. Instead, they receive additional privileges when communicating with Adobe Customer Care."
      - "If **[!UICONTROL Auto-include]** is available, enable it. If **[!UICONTROL Auto-include]** is not available, click **[!UICONTROL Add all]**."
      - "Click **[!UICONTROL Experience Platform Launch]**, then click **[!UICONTROL New Profile]**."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/analytics-tools.md
    quotes:
      - "Analytics Tools permission items do not apply to a report suite, but rather to Adobe Analytics as a whole."
      - "**This permission item is required to use Adobe Analytics.**"
      - "Grants the ability to create and share segments across all Analytics capabilities."
      - "Grants the ability to grant read-only access to Analysis Workspace projects to people who don't have access to Adobe Analytics."
      - "Grants access to Admin > Report suites, but does not allow access to edit any settings or create report suites."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/report-suite-tools.md
    quotes:
      - "These permission items only apply to the report suites included in that same product profile."
      - "Grants access to General > Processing Rules and General > Bot Rules in the Report Suite Manager."
      - "Grants access to Tools > Data Warehouse in the Analytics top navigation."
      - "Grants access to Admin > Data Feeds in the Analytics top navigation."
      - "Grants access to Marketing Channels"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/latest.md
    quotes:
      - "The new [!UICONTROL MCP Read-only Access] permission item gives users access to all read-only tools"
      - "The existing [!UICONTROL MCP Access] permission item is renamed to [!UICONTROL MCP Full Access]."
      - "| | October 6, 2026 |"
  - url: https://helpx.adobe.com/enterprise/using/manage-product-profiles.html
    quotes:
      - "ensures the user receives the combined entitlements from all their profiles"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/curate-share/share-projects.md
    quotes:
      - "In Adobe Analytics, groups are defined by product profiles"
order: 2
---

Adobe Analytics user permissions are set with **product profiles** in Adobe Admin Console ([[fact:adobe-analytics#admin_console]]). There is no Viewer or Editor role to pick from. A profile is a preset bundle of permission items,[^1] and people get the combined rights of every profile they are in.[^6]

## Admin types

| Role | Can do |
|---|---|
| **System administrator** | Has no direct access to Analytics, but can add themselves as a product admin[^2] |
| **Product admin** | Full access to Analytics, including report suite settings and user permissions[^2] |
| **Product profile admin** | Adds and removes users in one profile, and assigns it to user groups[^1] |
| **Support administrator** | Nothing extra in Analytics. Gets extra standing with Adobe Customer Care[^2] |
| **Developer** | Uses the APIs, limited by the permissions of their profiles[^1] |

Adobe's pages disagree on whether a product profile admin can change the permissions in their profile: the page on profiles says no,[^1] the page on admin roles says yes.[^2] Test it before you rely on either.

Tags is a separate product, listed as **Experience Platform Launch**, with its own profiles.[^2] People who publish tags need access there.

## What goes in a profile

To open Analytics at all, a person needs one profile that holds both a report suite and **Workspace Project Access**.[^1]

| Category | Controls |
|---|---|
| **Report Suites** | Which suites the person can use |
| **Metrics** | Which metrics. Custom events are listed by number[^1] |
| **Dimensions** | Which dimensions. eVars are listed as "Custom Conversion 1-250"[^1] |
| **Report Suite Tools** | Features of the suites in the same profile:[^4] **Processing Rules** (which includes bot rules), **Channels** (marketing channels), **Classifications**, **Custom Data Warehouse Report**, **Data Feeds Manager** |
| **Analytics Tools** | Features of Analytics as a whole:[^3] **Workspace Project Access**, **Segment Creation**, **Calculated Metric Creation**, **Share Project Links with Anyone** |

Three things are easy to miss:

- **Numbers apply to every suite in the profile.** Granting Custom Event 1 grants `event1` in all of them.[^1] Keep sensitive metrics on the same number everywhere, so that one rule covers them.
- **Auto-include** exists on some categories; the others have **Add all**.[^2]
- **Access for AI tools is separate.** Since October 2026 the item once called MCP Access is **MCP Full Access**, and **MCP Read-only Access** lets people query without creating or changing anything.[^5]

Profiles are also the groups that [Workspace projects](doc:adobe-analytics/use/workspace) are shared with,[^7] so name them after teams.

## A sensible set

This is our advice, not Adobe's:

- **Analytics admins**: every category.
- **Analysts**: their report suites, all dimensions and metrics, Workspace Project Access, Segment and Calculated Metric Creation, Custom Data Warehouse Report.
- **Viewers**: one or two virtual report suites, the dimensions and metrics their reports use, and Workspace Project Access.
- **Agencies**: the same as viewers, but with a virtual report suite limited to their brand or campaigns, and without revenue metrics if they should not see them.
