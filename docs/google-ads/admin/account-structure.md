---
title: Account structure
summary: How Google Ads accounts, manager accounts, campaigns and ad groups nest, who controls what, and how budgets are spent.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/6139186
    quotes:
      - "A manager account is a Google Ads account that lets you view and manage multiple Google Ads accounts - including other manager accounts - from a single location."
      - "Use a single sign in to access all client Google Ads accounts"
      - "users with administrative access to those accounts can terminate the relationship with the manager account at any time"
      - "Your manager account can also be given ownership of a client account. This allows you to manage user access for the client account."
      - "In the Managers section, ensure your MCC is listed as the Owner."
      - "up to 20 Google Ads accounts (including manager accounts) can be associated with a single email address"
      - "A manager account is required for Ads accounts using monthly invoicing."
      - "Users with access to the Google Ads account you sent a link request to will receive emails inviting them to link to your account."
      - "Select Link existing account."
  - url: https://developers.google.com/google-ads/api/docs/concepts/api-structure
    quotes:
      - "Each customer contains one or more active campaigns."
      - "Each campaign contains one or more ad groups, used to group your ads into logical collections."
      - "a Performance Max campaign contains asset groups"
      - "such as keywords, age ranges, and locations. Criteria defined at the campaign level affect all other resources within the campaign."
      - "you can attach assets at the account, campaign, ad group, or asset group level"
      - "You can also specify budgets as well as start and end dates and times for campaigns"
  - url: https://support.google.com/google-ads/answer/1704344
    quotes:
      - "Your customer ID is a unique number used to identify your Google Ads account."
      - "Your customer ID will be listed under your account name."
      - "Click your profile picture in the top right corner."
  - url: https://support.google.com/google-ads/answer/3030657
    quotes:
      - "Created and managed in an individual account (non-manager)"
      - "A Google Ads account can use account-specific conversions or cross-account conversions. It can't use both."
      - "Client accounts will be able to see, but not make changes to, cross-account conversion actions."
      - "campaigns targeting a specific conversion action will switch to using the MCC account's default conversion goals"
      - "Smart Bidding will learn across all conversion actions reported in the Conversions column"
      - "This includes campaigns in different accounts which share conversion tracking."
  - url: https://support.google.com/google-ads/answer/7456530
    quotes:
      - "it won't have administrative ownership of the client account by default"
      - "An individual Google Ads account can't be linked to more than one manager account in the same MCC hierarchy."
      - "A manager account can't be directly managed by more than 1 other manager account."
      - "Your client account structure can be no greater than 6 levels deep."
      - "These accounts are automatically linked to your manager account"
      - "the original client account remains unchanged and its account history remains intact"
  - url: https://support.google.com/google-ads/answer/9978556
    quotes:
      - "Can accept and reject manager account link requests"
      - "Can view users, managers, and product links"
      - "Can view billing information"
      - "Google Ads users can't directly add or remove users from the payments profile or change existing user permissions."
      - "Start and complete Advertiser Verification"
  - url: https://support.google.com/google-ads/answer/16891189
    quotes:
      - "Multi-party approval (MPA) is enforced to safeguard both accounts"
  - url: https://support.google.com/google-ads/answer/2375423
    quotes:
      - "your campaign might spend up to twice your average daily budget"
      - "At the end of the month, you will have spent no more than 30.4 times your average daily budget."
      - "you'll never actually pay more than your spending limits"
  - url: https://developers.google.com/google-ads/api/docs/best-practices/system-limits
    quotes:
      - "There is no restriction on the number of campaigns that can share a budget."
  - url: https://support.google.com/adspolicy/answer/9703665
    quotes:
      - "all advertisers will eventually be required to complete advertiser verification"
      - "Google Ads will notify you via an in-account notification or an email when you need to complete advertiser verification and what your deadline will be."
      - "When your account is selected for verification, some of your ads may be restricted."
      - "In some cases, Google Ads will pause your account until you complete advertiser verification."
      - "Updating the legal name on a billing profile immediately triggers the need for a new advertiser verification."
  - url: https://support.google.com/google-ads/answer/10486637
    quotes:
      - "Your daily spending limit (2 times your average daily budget for most campaigns)"
      - "The limit uses the highest average daily budget you chose for that day."
      - "Your monthly spending limit (30.4 times your average daily budget for most campaigns)"
      - "your new average daily budget times the number of calendar days left in the month."
      - 'If you set up a "Pay for Conversions" campaign type or a Performance Max campaign with pay-per-lead goals, there''s no daily spending limit but the campaign stays within the monthly spending limits'
order: 1
---

| Level | Holds |
|---|---|
| **Manager account** (MCC) | Other accounts, including other manager accounts, and users who can work in them[^1] |
| **Account** | Campaigns,[^2] conversion actions,[^4] billing, users and product links.[^6] Identified by a customer ID, shown under the account name when you click your profile picture[^3] |
| **Campaign** | A budget, start and end dates, targeting that covers everything inside it, and ad groups[^2] |
| **Ad group** | The ads, and targeting such as keywords[^2] |

Performance Max campaigns hold asset groups instead of ad groups and ads. Assets, such as phone numbers and promotions, can be attached to the account, a campaign, an ad group or an asset group.[^2]

## Manager accounts

Agencies, and companies with several accounts, use a manager account to work in all of them with one sign-in. One email address can be tied to at most 20 accounts, and monthly invoicing requires a manager account.[^1]

To link an existing account, the manager sends a request with **Link existing account**.[^1] An Admin of the account must accept it.[^6] Google's help page also lists a [second administrator's approval](doc:google-ads/admin/roles#multi-party-approval) as required when a manager links an account that was created independently.[^7]

- **Linking is not ownership.** A linked manager does not own the account by default.[^5] Ownership adds rights such as [adding and removing Admins](doc:google-ads/admin/roles#access-from-outside-the-account). To see which manager is the owner, look at the **Managers** section of [[fact:google-ads#access_path]].[^1]
- **One manager per hierarchy.** An account cannot be linked to two managers in the same hierarchy, a manager account can have only one manager directly above it, and a hierarchy is at most six levels deep.[^5] How many accounts one manager can hold depends on spend: see [limits](doc:google-ads/reference/limits#manager-accounts).
- **Leaving is up to the account.** Its Admins can unlink the manager at any time.[^1] Before you part with an agency, make sure your own people have Admin access to the account directly.

## Who should own the account

Create the account yourself and link the agency to it. Linking leaves the account and its history unchanged, while an account created from inside a manager account starts out linked to that manager.[^5] If the agency has the only Admins, you depend on it to get your history back.

Payment details sit in a separate **payments profile**. Its [list of users](doc:google-ads/admin/roles#access-from-outside-the-account) cannot be changed from Google Ads.[^6] Make sure someone at your company is on it.

## Conversion actions shared from a manager

Conversion actions normally live in the account. A manager account can instead own them and share them with the accounts below it. Those accounts can see the shared actions but not change them, and cannot use their own at the same time.[^4]

Switching has two side effects. Campaigns that targeted a specific conversion action move to the manager's default goals, and Smart Bidding then learns from conversions across all the accounts that share them.[^4] Check campaign [goals](doc:google-ads/setup/track-events#primary-or-secondary) after the switch, and keep unrelated businesses on separate conversion tracking.

## Budgets and spend

An average daily budget is a planning amount. Google distinguishes the cost of ads served from the amount billed. You do not pay for delivery above the applicable spending limits.[^8] Campaigns can also share a budget.[^9]

For most campaigns with a $25 average daily budget held constant for a full month, the daily billing limit is $50 and the monthly limit is $760. The monthly calculation uses 30.4 even in a 31-day month.[^11]

| Situation | Which limit applies? |
|---|---|
| The budget changes more than once in a day | The daily limit uses the highest average daily budget chosen that day.[^11] |
| The budget changes during the month | For the remaining period, multiply the new average daily budget by the number of calendar days left. Account for earlier spend separately.[^11] |
| Pay for Conversions or Performance Max with pay-per-lead goals | The monthly limit still applies. These campaigns have no daily spending limit.[^11] |

## Advertiser verification

All advertisers will eventually have to verify who they are. Google sends a notice in the account or by email, with a deadline. Some ads may be restricted from the moment the account is selected, and in some cases Google pauses the account until verification is done.[^10] Only an Admin can start and complete it.[^6] Changing the legal name on the billing profile triggers a new round,[^10] so plan a rename or merger with that in mind.
