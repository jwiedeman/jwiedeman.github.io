---
title: Account structure
summary: An ad account holds campaigns, ad sets and ads, Business Manager can sit above several accounts, and the API calls the same levels campaign groups, campaigns and creatives.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.linkedin.com/help/lms/answer/a420420
    quotes:
      - "Billing setup, user roles, LinkedIn Page connection"
      - "High-level budget, schedule, and status control across ad sets"
      - "audience targeting, ad format, bidding strategies, budget, and schedule"
      - "The creative unit shown to your audience"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-campaign-groups
    quotes:
      - "Campaign groups provide advertisers a way to manage status, budget, and performance across multiple related campaigns."
      - "URN identifying the advertising account associated with the campaign."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-creatives
    quotes:
      - "A campaign can have a maximum of 100 creatives."
  - url: https://www.linkedin.com/help/lms/answer/a427167
    quotes:
      - "you'll need the correct permissions on your ad account and the Page"
  - url: https://www.linkedin.com/help/lms/answer/a415834
    quotes:
      - "Business Manager is a platform that allows organizations to centrally manage their ad accounts, LinkedIn Pages, and the people and businesses that work on them."
      - "Share Matched Audiences, allow lists, and block lists across ad accounts and with partners."
      - "Your existing ad campaigns, billing, and integrations won't be impacted."
  - url: https://www.linkedin.com/help/lms/answer/a417905
    quotes:
      - "If your ad account has been claimed or added to Business Manager, user access must be managed through Business Manager instead."
  - url: https://www.linkedin.com/help/lms/answer/a424432
    quotes:
      - "In the Data connection information section, click the Manage Insight Tag dropdown menu and select Manage sharing."
      - "You can only add accounts that don't have an Insight Tag."
      - "Restricts users on the account from granting any other accounts permission to use the Insight Tag."
      - "Allows the account you're sharing with to modify the Insight Tag permissions, accounts, and segments."
      - "Creative manager level access or higher on the account that the Insight Tag is being shared from."
      - "Viewer level or higher access on the ad account that's receiving access to the Insight Tag."
      - "Click Measure on the left menu, then click Signals manager."
  - url: https://www.linkedin.com/help/lms/answer/a7731099
    quotes:
      - "Conversions API must be your conversion rule data source."
      - "Click Conversions on the left menu."
      - "Click the Share conversions button in the upper-right corner."
      - "you can then associate them with ad sets"
order: 1
---

| Level | Holds[^1] | Name in the API[^2][^3] |
|---|---|---|
| **Ad account** | Billing, user roles, LinkedIn Page, conversion tracking | Sponsored account |
| **Campaign** | A set of ad sets, with overall budget, schedule and status | Campaign group |
| **Ad set** | Targeting, ad format, bidding, budget and schedule | Campaign |
| **Ad** | The creative people see | Creative |

The word "campaign" is the trap. In Campaign Manager it is the level above the ad set. In the Marketing API, and in tools that use its terms, it is the ad set itself.

## The Page matters too

Ads run for a **LinkedIn Page** (company page). To create them, a person needs a role on the ad account and a role on the Page.[^4] When someone "cannot create ads", check the [Page role](doc:linkedin-ads/admin/roles#page-roles-needed-for-ads).

## Business Manager

Business Manager is optional. It puts several ad accounts and Pages, and the people and agencies who work on them, in one place, and shares audiences and block lists between accounts. Adding an existing account does not change its campaigns, billing or integrations.[^5]

It does change where you manage people. Once an account is in Business Manager, access is managed there and not in Campaign Manager.[^6]

## Share the Insight Tag between accounts

LinkedIn lets several ad accounts use one tag, which is better than putting a second one on the site. You need Creative manager or higher on the account that owns the tag and at least Viewer on the one receiving it. The receiving account must not already have an Insight Tag of its own.[^7]

1. In the owning account, open **Measure → Signals manager → Insight Tag**.
2. Click **Manage Insight Tag → Manage sharing**.
3. Choose **use-only access**, or **full access** if the other account should also be able to edit and reshare the tag.
4. Search for the account by name or ID, and click **Save**.[^7]

## Share conversion rules

Rules fed by the Conversions API can be shared between ad accounts in Business Manager: open **Conversions**, select the rules, and click **Share conversions**. Insight Tag rules cannot be shared this way. In each receiving account, attach the shared rule to ad sets.[^8]
