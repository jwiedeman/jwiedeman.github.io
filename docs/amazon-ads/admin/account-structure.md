---
title: Account structure
summary: Advertiser accounts hold campaigns, manager accounts sit above them for agencies and multi-brand companies, and only a manager account can share Ad Tag or Events API data with other accounts.
status: proven
checked: 2026-12-22
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/account-setup-and-data-sharing.md
    quotes:
      - "A manager account can own multiple advertiser accounts. It can be owned by the advertiser or by an agency"
      - "To share data across accounts, use Ads data manager in a manager account."
      - "select the account name in the top right"
      - "Select Create a manager account."
      - "Data sharing links do not cascade and are not inherited."
      - "Yes. This is the minimum permission required to share a dataset."
      - "This permission only allows viewing Amazon DSP reports."
      - "Navigate to Administration > Account access & settings > Accounts."
      - "Advertiser account creation is not instantaneous. The form is submitted for internal Amazon approval"
      - "Each brand keeps control of its own datasets and sharing permissions"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/account-management/dsp-advertiser-account-migration.md
    quotes:
      - "An advertiser account is a single global account that an advertiser uses to create and run campaigns across Amazon Ads products"
      - "buys in several countries through one DSP advertiser account per region"
      - "each one becomes a separate advertiser account. Two DSP advertiser accounts can't be combined into one advertiser account."
      - "its DSP advertiser ID does not change and continues to work with existing Amazon DSP APIs"
      - "(NA, EU, FE; shown in the Amazon Ads console as Americas, EMEA, APAC)"
      - "the country is chosen on each campaign and audience"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/account-management/account-linking/overview.md
    quotes:
      - "Access always flows from the parent Manager Account to the child account, no matter who created the invitation."
      - "Standard roles apply to Manager Accounts and Sponsored Ads accounts. Amazon DSP accounts use custom permissions instead."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/account-management/authorization/manager-accounts.md
    quotes:
      - "Any Amazon user account can create a manager account."
      - "Manager accounts can accept linked accounts in any marketplace or combination of marketplaces."
      - "The API returns a maximum of 50 linked accounts for each manager account."
      - "you can create additional manager accounts for the same user account"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag.md
    quotes:
      - "You can create one tag per account, whether that is a manager account or an advertiser account."
  - url: https://advertising.amazon.com/library/guides/advertiser-account
    quotes:
      - "agencies can choose between bill to partner (manager account level) or bill to advertiser (individual advertiser level) billing options"
order: 1
---

| Level | What it is |
|---|---|
| **Manager account** | Sits above advertiser accounts. An advertiser or an agency can own it[^1] |
| **Advertiser account** | One advertiser, worldwide, for every Amazon Ads product. Inside it are sponsored ads accounts per country and one display, video and audio (DSP) account per region[^2] |
| **Campaign** | Where the country is chosen for display, video and audio[^2] |

The regions are NA, EU and FE in the API, and Americas, EMEA and APAC in the console.[^2]

## Decide where the tag goes first

Each account gets [[fact:amazon-ads#tags_per_account]] [Ad Tag](doc:amazon-ads/setup/install),[^5] and only a manager account can share the data it collects.[^1] If more than one advertiser account will ever need your site's conversions, create the manager account first and the tag inside it. Typical cases are an agency with several brands, a brand with both a self-service and an Amazon-managed account, and separate national and local teams.

A link between the accounts is not enough. Its permission has to allow sharing:[^1]

| Permission on the link | Can datasets be shared? |
|---|---|
| Data sharing | Yes, and it is the minimum |
| Admin | Yes |
| ADSP Reports | No, it only shows DSP reports |

Links are not inherited either. If manager accounts are stacked, the one that holds the dataset must be linked directly to the advertiser account.[^1]

## Create and link accounts

1. Select the account name at the top right, then **Create a manager account**. Any Amazon user can do this.[^1][^4]
2. For a new advertiser account, go to **Administration → Account access & settings → Accounts**. Amazon reviews the form, so do it well before launch day.[^1]
3. Link the two. Accounts from any marketplace can be linked.[^4]

Access runs one way, from the manager account down, whoever sent the invitation.[^3] Linked sponsored ads accounts take ordinary [roles](doc:amazon-ads/admin/roles). Linked DSP accounts take the custom permissions above.[^3]

Agencies choose whether the manager account or each advertiser is billed.[^6] We advise linking the client's own advertiser account rather than running the client inside the agency's: if the agency leaves, the client keeps its account, history and tag.

## Old DSP accounts

Amazon is upgrading country-level DSP accounts to advertiser accounts. The DSP advertiser ID stays the same and keeps working. If you had one DSP account for the US and one for Canada, you get two advertiser accounts, and they cannot be merged.[^2]

The `GET /managerAccounts` API lists at most 50 linked accounts per manager account. To work with more through that API, Amazon suggests creating another manager account.[^4]
