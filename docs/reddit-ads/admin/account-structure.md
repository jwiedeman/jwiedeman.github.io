---
title: Account structure
summary: A Reddit business holds members, ad accounts, pixels and profiles; each ad account holds campaigns, ad groups and ads, and pixels are shared to ad accounts by a business admin.
status: proven
checked: 2026-12-22
recheck: 2027-02-08
sources:
  - url: https://business.reddithelp.com/articles/Knowledge/business-manager
    quotes:
      - "Business Manager centralizes the management of your business's assets, user roles, and ad accounts."
      - "(Managed businesses only) Set up an ad account"
      - "Only managed businesses can create additional profiles."
      - "Select your time zone and currency."
      - "These can't be changed later."
      - "A profile is the username shown on your Reddit ad. This may be shared across multiple ad accounts."
  - url: https://business.reddithelp.com/articles/Knowledge/Create-and-manage-your-Reddit-Ads-account
    quotes:
      - "you’ll need a Reddit account first"
      - "The country and currency for your ad account can’t be changed later."
      - "Set your username, which will appear on your ads if you choose this account as a posting profile."
      - "Ads can’t be run on accounts set to Not Safe For Work (NSFW)."
      - "When your Reddit account gets suspended, we automatically suspend your access to Reddit Ads."
  - url: https://business.reddithelp.com/articles/Knowledge/How-much-do-Reddit-Ads-cost
    quotes:
      - "With campaign budget optimization (CBO), you set a campaign budget and Reddit automatically allocates spend across ad groups based on performance."
      - "It also affects the setup of your ad group, ad setup, and bidding strategy."
      - "You choose it at the campaign or ad group level, depending on your setup."
  - url: https://business.reddithelp.com/articles/Knowledge/pixel-sharing
    quotes:
      - "You can manage your Pixels in Business > Assets > Pixels"
      - "It may be shared across multiple ad accounts and partner businesses"
      - "a business admin in that business must assign it to eligible ad accounts before it can be used"
      - "The Pixel chosen for a campaign cannot be changed once the campaign is saved."
      - "Once created, a Pixel can't be deleted from the owner business."
      - "Removing access will stop affected ad groups from serving"
      - "Sharing does not provide business-level attribution or cross-account conversion deduplication."
  - url: https://ads-api.reddit.com/docs/blog/conversion-pixel-id-requirement-notice
    quotes:
      - "Starting July 13th, 2026, all ad groups and campaign budget optimization (CBO) campaigns require a conversion_pixel_id to be set."
  - url: https://ads-api.reddit.com/docs/blog/pixel-creation-changes
    quotes:
      - "We will stop automatically creating a Pixel for each new Reddit ad account on February 8, 2027."
      - "An ad account may have zero, one, or multiple available Pixels."
      - "Accept the p2_ prefix used by new Pixels. Do not restrict valid Pixel IDs to a2_ or t2_ prefixes."
      - "Do not substitute the ad account ID for a missing Pixel ID."
  - url: https://business.reddithelp.com/articles/Knowledge/partner-sharing
    quotes:
      - "Share profiles, ad accounts, credit lines, custom audiences, and Pixels between businesses on the Partners page."
      - "Provide your partner's business ID."
      - "The maximum ad account role can’t be modified after saving."
      - "An ad account can only be shared with one partner at a time."
      - "You can have up to 15 partnerships per business."
      - "The Audience Manager and Billing interface for shared ad accounts are disabled for members of the partner business"
      - "Disbanding a partnership will revoke access to all shared assets and turn off ads that use a shared profile, credit line, custom audience, or ad account."
  - url: https://business.reddithelp.com/articles/Knowledge/Set-up-a-Reddit-Ads-Campaign
    quotes:
      - "This lets you target, schedule, and granularly price your ads."
      - "campaign budget, scheduling, optimization goal selection, and bid strategies are set at the campaign level"
      - "Although you may choose to not enable a Pixel, we recommend enabling a Pixel"
order: 1
---

| Level | Holds | Set here |
|---|---|---|
| **Business** (Business Manager) | Members, ad accounts, pixels, profiles, credit lines[^1] | Who may use which asset |
| **Ad account** | Campaigns | Country, currency[^2] and time zone.[^1] None can be changed later |
| **Campaign** | Ad groups | Objective and optional spend cap.[^3] With campaign budget optimization on, also the budget, schedule, optimization goal and bid strategy[^8] |
| **Ad group** | Ads | Targeting,[^8] the conversion pixel,[^5] and the budget if campaign budget optimization is off[^3] |
| **Profile** | A Reddit username | The name shown on your ads. Several ad accounts can share one[^1] |

Only managed businesses, those with a Reddit ads expert, can create a second ad account or an extra profile.[^1] A self-serve advertiser who picks the wrong currency at sign-up cannot fix it with a new account in the same business.

## Accounts start from a Reddit username

Signing up needs an ordinary Reddit account. Its username appears on ads if you use it as the posting profile, and cannot be changed. An account marked Not Safe For Work cannot run ads, and if the Reddit account is suspended, its access to Reddit Ads goes too.[^2] Create a dedicated brand account rather than using someone's personal one.

## Pixels are business assets

A business admin manages pixels under [[fact:reddit-ads#pixels_path]] and grants each one to ad accounts or to a partner business, whose own admin then assigns it. One pixel can serve several ad accounts, but sharing does not deduplicate conversions across them.[^4]

Choose the pixel with care. It cannot be changed once a campaign is saved, and a pixel cannot be deleted. Taking a pixel away from an ad account stops the ad groups that use it.[^4]

Two dates matter:

- Since **July 13, 2026**, the Ads API requires a conversion pixel on every ad group and on every campaign that uses campaign budget optimization.[^5] Reddit's Ads Manager guide still calls the pixel optional for awareness campaigns.[^8]
- From **February 8, 2027**, Reddit stops creating a pixel automatically for each new ad account. An account may have none, one or several, and IDs may start with `t2_`, `a2_` or the new `p2_`. Never use the ad account ID in place of the pixel ID.[^6]

## Agencies

Businesses work together through a partnership, set up under **Business → Partners** with the other side's business ID. It can share ad accounts, profiles, pixels, custom audiences and credit lines.[^7]

- An ad account can be shared with one partner at a time, and a business can have 15 partnerships.[^7]
- You set the highest role the partner may give its staff. It cannot be edited after saving, only removed and assigned again.[^7]
- Partners cannot see billing or the Audience Manager on a shared ad account.[^7]
- Ending the partnership turns off ads that use its shared profiles, audiences, credit lines or ad accounts.[^7] Replace the shared assets in those ads first.
