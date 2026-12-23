---
title: Roles
summary: Apple Ads has five account-wide roles and six limited to campaign groups; only an Account Admin can remove users, and creating your own API credentials takes an API role.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.apple.com/app-store/help/get-started/0011-invite-users-to-your-account
    quotes:
      - 'manage all app promotions or campaigns, users, billing, and third-party API integration'
      - 'Manage billing and access account settings'
      - 'View reporting and data across the Apple Ads account'
      - 'Manage all campaigns across the Apple Ads account with read and write capabilities, and view reporting through the API'
      - 'View reporting, manage all campaigns, users, and settings in a campaign group, and manage third-party API integration'
      - 'View reporting and manage all campaigns in a campaign group'
      - 'with read and write capabilities through Apple Ads or the API'
      - 'View reporting and data for the campaign group through Apple Ads or the API'
      - 'Link an App Store Connect account to a campaign group'
      - 'you must be the Apple Ads Account Admin to cancel invitations or remove users from your account'
      - "Users can't perform actions across the entire account."
  - url: https://ads.apple.com/app-store/help/campaigns/0022-use-the-apple-ads-platform-api
    quotes:
      - 'API Account Manager, API Account Read Only, Limited Access API Read & Write, or API Read Only'
      - "if a user's role changes from an API user to a non-API user, their API access will be revoked"
      - 'your Apple Ads Account Admin or Campaign Group Manager can grant them access'
  - url: https://ads.apple.com/app-store/help/get-started/0012-link-app-store-connect-accounts
    quotes:
      - 'The client will not be able to view reports or manage campaigns or settings in a campaign group.'
order: 2
---

## Account-wide roles

Apple describes them this way:[^1]

| Role | Can do |
|---|---|
| **Account Admin** | Settings, reports, campaigns, users, billing and third-party API access |
| **Account Finance** | Billing and account settings |
| **Account Read Only** | View reports and data |
| **API Account Manager** | Read and write all campaigns, and read reports through the API |
| **API Account Read Only** | Read reports and data |

## Roles limited to campaign groups

These are the "Limited Access" roles. They give nothing outside the chosen campaign groups:[^1]

| Role | Can do in the chosen campaign groups |
|---|---|
| **Campaign Group Manager** | Reports, campaigns, users, settings and third-party API access |
| **Read & Write** | Reports and campaigns |
| **Read Only** | Reports and data |
| **API Read & Write** | Reports, campaigns and settings, in Apple Ads or the API |
| **API Read Only** | Reports and data, in Apple Ads or the API |
| **Link Accounts** | Link an App Store Connect account to the campaign group, and nothing else[^3] |

## Choosing

Give agencies a campaign group role, not an account role, so they cannot act on other groups. Give finance staff Account Finance. Send Link Accounts to a client who only needs to connect their App Store Connect account to yours. Keep Account Admin to the people who own the account: only that role can remove users.[^1]

To create API credentials of your own, a user needs one of the four API roles, and moving them to a non-API role revokes the access.[^2] Give a script its own API user, so that a change to someone's job does not break it. Third-party tools work differently: an Account Admin or Campaign Group Manager [authorizes them](doc:apple-ads/reference/apis#third-party-tools).[^2]
