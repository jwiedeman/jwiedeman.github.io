---
title: Timeline
summary: Dated changes to LinkedIn's ad platform that affect how it is measured and managed, from the Microsoft purchase in 2016 to the changes due in 2027.
status: proven
checked: 2026-12-22
sources:
  - url: https://techcrunch.com/2016/12/08/microsoft-officially-closes-its-26-2b-acquisition-of-linkedin/
    quotes:
      - "6:14 AM PST · December 8, 2016"
      - "Microsoft's $26.2 billion acquisition of LinkedIn, the social networking site, has officially closed"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/recent-changes
    quotes:
      - "Last October, we launched the Conversions API, allowing our partners and customers to seamlessly connect both online and offline conversions directly to LinkedIn, replacing the legacy Offline Conversions API."
      - "please migrate to the new Conversions API before October 15, 2024"
      - "Starting in February, LinkedIn made changes for members in the EEA and Switzerland to comply with new requirements imposed on us by the Digital Markets Act (DMA)."
      - "they may notice fewer conversions reported based on how we apply modeling to report conversions from members residing in the EEA and Switzerland"
      - "We recommend using QUALIFIED_LEAD as the conversion type, which has been available since version 202405."
      - "we'll no longer support MARKETING_QUALIFIED_LEAD and SALES_QUALIFIED_LEAD conversion types when creating a new conversion rule"
      - "They will no longer be required to create a developer application and apply to Conversions API."
      - "Conversions API: Support for 365-day Lookback Window."
      - "This allows fetching both owned conversions for the ad account and shared conversions across ad accounts within the same Business Manager."
      - "PLAINTEXT_IP_ADDRESS: IP address of the user in plain text format."
      - "A new optional user identifier SHA256_IP_ADDRESS is available"
      - "Starting with the 202608 version, the /conversions endpoint now supports MARKETING_QUALIFIED_LEAD and SALES_QUALIFIED_LEAD as granular conversion types"
      - "supports two new optional fields for matching: hashedFirstName and hashedLastName"
      - "Conversions API: New 180-day attribution window option"
      - "Starting with the 202611 version, the /conversionEvents endpoint supports SHA256_PHONE as a new idType"
  - url: https://www.linkedin.com/help/lms/answer/a426359
    quotes:
      - "As of April 2025, the click attribution window for event registration conversions increased from 7 to 30 days, and the view attribution window increased from 1 to 30 days."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/migrations
    quotes:
      - "version 202601 (January 2026) to migrate to the latest versions. January 15, 2027"
      - "version 202611 (November 2026) to migrate to the latest versions. November 16, 2027"
  - url: https://www.linkedin.com/help/lms/answer/a420536
    quotes:
      - "Starting January 2027, LinkedIn is updating how we collect and retain conversion signals."
      - "Conversion data from the Insight Tag, CSV, CAPI, and CRM integrations will now be retained for up to two years for longer B2B sales."
order: 1
recheck: 2027-01-15
---

| When | What happened |
|---|---|
| December 8, 2016 | Microsoft closed its $26.2 billion purchase of LinkedIn[^1] |
| October 2023 | The Conversions API launched, replacing the Offline Conversions API. Users of the old one were told to move by October 15, 2024[^2] |
| February 2024 | To meet the EU Digital Markets Act, members in the EEA and Switzerland got a choice over linking their account to LinkedIn's marketing products. LinkedIn warned of fewer reported conversions and smaller audiences there[^2] |
| May 2024 | `QUALIFIED_LEAD` became a conversion type (API version 202405)[^2] |
| August 2024 | Marketing and sales qualified lead types were withdrawn for new rules in favor of `QUALIFIED_LEAD` (202408)[^2] |
| March 2025 | Advertisers could create a Conversions API token in Campaign Manager, without a developer app[^2] |
| April 2025 | Event registration conversions moved from a 7-day click and 1-day view window to 30 days for both[^3] |
| May 2025 | 365-day windows opened to purchases, leads and similar Conversions API types[^2] |
| May 2026 | The Conversions API took IP addresses and Android advertising IDs. Version 202605 could also list rules shared within a Business Manager[^2] |
| July 2026 | Hashed IP addresses were accepted[^2] |
| August 2026 | Marketing and sales qualified lead types came back (202608)[^2] |
| September 2026 | Hashed names (202609) and a 180-day window were added[^2] |
| November 2026 | Hashed phone numbers were accepted (202611)[^2] |
| January 2027 | LinkedIn starts keeping conversion data for up to two years, longer than before[^5] |
| January 15, 2027 | API version 202601 is due to shut down. Version 202611 follows on November 16, 2027[^4] |

Each API version lasts about a year, so a direct integration needs a version bump at least that often.[^4]

We take October 2023 for the Conversions API from LinkedIn's September 2024 changelog, which says "last October".[^2]
