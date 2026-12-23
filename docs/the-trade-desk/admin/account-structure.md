---
title: Account structure
summary: The Trade Desk is organized as partner, advertiser, campaign and ad group. The advertiser owns pixels, audiences, creatives and the attribution settings, and its currency cannot be changed later.
status: proven
checked: 2026-12-22
sources:
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/EntityRelationships
    quotes:
      - 'an advertiser owns key entities such as creatives, seeds, data, audiences, and campaigns'
      - 'Owned entities automatically inherit certain properties or settings from their parent entities, with the option to override inherited attributes.'
      - 'each campaign can only belong to one advertiser'
      - 'the advertiser can assign creatives to multiple ad groups'
      - 'from the partner to the ad-group level'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/AdvertiserCreate
    quotes:
      - 'If you select a different currency when creating an advertiser, you will not be able to change it and will have to create a new advertiser.'
      - 'If you must change it, contact your Technical Account Manager.'
      - 'By default, your advertiser''s currency code is set to the United States Dollar (USD)'
      - 'an advertiser ID, which is required for many tasks, including creating campaigns, tracking tags, seeds, and data elements'
      - 'preferences for attribution and deduplication windows'
      - 'To create an advertiser, you must have a partner ID'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/AdGroup
    quotes:
      - 'it must be associated with a campaign and have at least one approved creative'
      - 'You can manage budgets, goals, creatives, site lists, inventory, and viewability, as well as targeting options'
  - url: https://open.thetradedesk.com/provider/docsApp/GuidesProvider/retail/doc/TrackingTagsEvents
    quotes:
      - 'the unique identifier assigned by The Trade Desk to each merchant during the onboarding process'
  - url: https://open.thetradedesk.com/advertiser/docsApp/Foundations/resources/doc/UserManagementPlatform
    quotes:
      - 'the brand and agency maintain separate organizations while collaborating through shared access'
      - 'Retains full ownership and final control.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/ApiPlatformGetStarted
    quotes:
      - 'you need to provide your name, email address, phone number, company name and address, and other information to your Account Manager or Technical Account Manager'
      - 'Your API credentials do not provide access to the platform UI.'
      - 'API services typically require a setup fee.'
      - 'If you don''t have one assigned, contact us and fill out the form.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/AdvertisersOpenTTD
    quotes:
      - 'Create the most accurate representation of your most valuable converted customers'
      - 'This sandbox has the same data and users as our production environment and is wiped clean weekly.'
      - 'To access this sandbox environment, use your production Public API keys.'
      - 'REST remains essential for accessing legacy functionality, such as Solimar budgets, while GraphQL offers streamlined access to new Kokai-exclusive features'
  - url: https://open.thetradedesk.com/advertiser/docsApp/AdvertiserNews/news/doc/UpgradeSupport
    quotes:
      - 'Effective March 19, 2027, Kokai will be the only supported way to use The Trade Desk APIs.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/DataConversionEventsApi
    quotes:
      - 'A merchant ID is required only for advertisers who want to use a product catalog.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/Campaigns
    quotes:
      - 'You can set your campaigns to run with a set budget for a set period of time'
order: 1
---

| Level | What it holds |
|---|---|
| **Partner** | Advertisers. You need a partner ID to create one[^2] |
| **Advertiser** | Campaigns, creatives, audiences, data and seeds.[^1] A seed describes your most valuable customers.[^7] Tracking tags are created under its ID[^2] |
| **Campaign** | A budget for a period of time.[^10] It belongs to one advertiser[^1] |
| **Ad group** | Targeting, goals and creatives.[^3] It cannot be enabled without an approved creative[^3] |

Settings pass down from parent to child, and a child can override them. Creatives belong to the advertiser and can be assigned to several ad groups.[^1]

A **merchant ID** is separate. The Trade Desk assigns it during onboarding,[^4] and you need one only to use a product catalog.[^9]

## Settle these when you create the advertiser

- **Currency.** The default is US dollars. If you pick another, you cannot change it later; you have to create a new advertiser.[^2]
- **Time zone.** You cannot change it through the API after creation. Your technical account manager has to do it.[^2]
- **Attribution and deduplication windows.** They are set on the advertiser.[^2] Changing them later makes old and new reports hard to compare. See [attribution](doc:the-trade-desk/use/attribution).

## When an agency runs a brand's seat

The brand and the agency are separate organizations with shared access, and the brand keeps ownership.[^5] A brand that wants to be able to change agencies should have this arrangement in writing, because pixels and audiences stay with the advertiser that owns them.

## Opening an account

You give your details to an account manager. If you do not have one, there is a contact form.[^6]

API access is arranged the same way and typically carries a setup fee. API credentials do not open the platform interface.[^6]

## Which API

There are two, REST and GraphQL. New Kokai features come to GraphQL; REST still covers older functions such as Solimar budgets.[^7] Those Solimar functions end on [[fact:the-trade-desk#solimar_api_end]].[^8]

The partner sandbox copies production data and users, accepts your production keys and is wiped every week.[^7] Do not keep test setups there that you want to see again.
