---
title: Roles
summary: Apple Ads has five account-wide roles and six roles limited to campaign groups; only an Account Admin can add or remove users, and only API roles can use the Platform API.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.apple.com/app-store/help/get-started/0011-invite-users-to-your-account
  - https://ads.apple.com/app-store/help/campaigns/0022-use-the-apple-ads-platform-api
order: 2
---

## Account-wide roles

| Role | Can do |
|---|---|
| **Account Admin** | Everything: settings, reports, campaigns, users, billing, third-party API access |
| **Account Finance** | Billing and account settings |
| **Account Read Only** | View reports and data |
| **API Account Manager** | Read and write all campaigns and read reports through the API |
| **API Account Read Only** | Read reports and data through the API |

## Roles limited to campaign groups

| Role | Can do in the chosen campaign groups |
|---|---|
| **Campaign Group Manager** | Reports, campaigns, users, settings and third-party API access |
| **Read & Write** | Reports and campaigns |
| **Read Only** | Reports and data |
| **API Read & Write** | Reports, campaigns and settings, in the interface or the API |
| **API Read Only** | Reports and data, in the interface or the API |
| **Link Accounts** | Link an App Store Connect account to the campaign group |

## Choosing

Give agencies a campaign group role, not an account role, so they cannot see other groups or billing. Give finance staff Account Finance. Keep Account Admin to the people who own the account; they can remove everyone else.

A role that does not start with "API" cannot create API credentials. Changing someone from an API role to a non-API role revokes their API access. Apple also says that deleting a user revokes API access for the users associated with them.
