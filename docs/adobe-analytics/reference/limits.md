---
title: Limits
summary: The numeric limits of Adobe Analytics in one table, from variable lengths and counts to unique values, processing rules, retention, latency and API rate limits.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/prop.md
    quotes:
      - "Up to 75 props are available if your contract with Adobe supports it"
      - "values longer than 100 bytes are automatically truncated"
      - "List props are still subject to the 100-byte maximum length"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/evar.md
    quotes:
      - "Up to 250 eVars are available if your contract with Adobe supports it"
      - "values longer than 255 bytes are automatically truncated"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/pagename.md
    quotes:
      - "It has a maximum value of 100 bytes; longer values are truncated"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/purchaseid.md
    quotes:
      - "values longer than 20 bytes are truncated"
      - "expire after 37 months"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/events-overview.md
    quotes:
      - "The variable allows up to 64k bytes"
      - "The number of available events depends on your organization's Analytics contract"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/list.md
    quotes:
      - "There are only three list vars available"
      - "Up to 250 values are supported"
      - "each individual value has a maximum limit of 255 bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/channel.md
    quotes:
      - "It has a maximum value of 100 bytes; longer values are truncated"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/server.md
    quotes:
      - "It has a maximum value of 100 bytes; longer values are truncated"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/campaign.md
    quotes:
      - "values longer than 255 bytes are automatically truncated when sent to Adobe"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/referrer.md
    quotes:
      - "values larger than 255 bytes are truncated"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/products.md
    quotes:
      - "The maximum length for the entire `products` string is 64k bytes"
      - "The product category. The maximum length for this field is 100 bytes"
      - "The name of the product. The maximum length for this field is 100 bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-serialization.md
    quotes:
      - "the system truncates it to the first 20 bytes"
      - "De-duplication does not expire"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/visitorid.md
    quotes:
      - "Valid values include alphanumeric characters up to 100 bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/transactionid.md
    quotes:
      - "Valid values include alphanumeric characters up to 100 bytes in length"
      - "Adobe remembers all transaction ID values (linked and unlinked) for up to 25 months"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/contextdata.md
    quotes:
      - "The maximum size of all context data variables combined (including keys and values) is 32 KB"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/new-rs/t-create-a-report-suite.md
    quotes:
      - "A report suite ID has a maximum length of 40 bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/new-rs/new-report-suite.md
    quotes:
      - "Specifies a unique ID that can contain only alphanumeric characters. This ID cannot be changed after it is created"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/low-traffic.md
    quotes:
      - "By default, a threshold of **2,000,000 unique values** is set per dimension, per report suite, per calendar month"
      - "Each dimension has a second threshold set to a value of 2,100,000 unique values by default"
      - "Threshold limits can sometimes be changed on a per-dimension basis"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/processing-rules/pr-overview.md
    quotes:
      - "Each report suite can contain up to 150 rules. Each rule can contain up to 30 conditions"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/bot-removal/bot-rules.md
    quotes:
      - "The user interface allows for 500 rules to be manually defined"
      - "rules must be managed in bulk through the Import File"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/c-success-events/success-event.md
    quotes:
      - "You can enable participation for up to 100 custom events"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/visits.md
    quotes:
      - "If more than 30 minutes lapse between hits, a new visit begins"
      - "for more than 12 hours, a new visit automatically starts"
      - "a new visit is counted after 2500 image requests"
      - "more than 100 hits that occur in the first 100 seconds of the visit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/id/overview.md
    quotes:
      - "Profiles are deleted after at least 13 months of inactivity"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
    quotes:
      - "Provides up to three configurable real-time reports in Analysis Workspace"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/sets/data-files.md
    quotes:
      - "Individual keys cannot exceed 255 bytes"
      - "Individual classification values cannot exceed 255 bytes"
      - "50MB is the maximum file size for browser and API uploads"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
    quotes:
      - "You can typically expect to see complete data in reports 2 hours after data is collected"
      - "Older hits can take longer, increasing each day up to a cap of approximately 24 hours"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/data-retention.md
    quotes:
      - "The default data retention policy for Adobe Analytics is 25 months"
      - "Up to eight extensions can be purchased, for a total of 10 years 1 month"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse.md
    quotes:
      - "can take up to 72 hours to process"
      - "The maximum email attachment size is 10 MB"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/create-feed.md
    quotes:
      - "This option paginates your data into uncompressed 2GB chunks"
  - url: https://developer.adobe.com/analytics-apis/docs/2.0/guides/faq
    quotes:
      - "The enforced rate limit for API calls is 12 requests every 6 seconds per user"
      - "API calls return a 429 HTTP response code"
      - "currently time out at 60 seconds"
  - url: https://helpx.adobe.com/legal/product-descriptions/adobe-analytics.html
    quotes:
      - "Adobe Analytics supports up to 5 concurrent report requests unless additional reporting capacity is licensed separately"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2024.md
    quotes:
      - "Roll-up report suites"
      - "Effective **January 17, 2024**, Adobe discontinued"
order: 5
---

How many props,[^1] eVars[^2] and custom events[^5] you have depends on your contract. Adobe cuts off values that are too long for a prop,[^1] eVar,[^2] page name[^3] or purchase ID,[^4] so check lengths before you send.

## Collection

| Item | Limit |
|---|---|
| Props | Up to [[fact:adobe-analytics#max_props]], [[fact:adobe-analytics#prop_bytes]] each, including list props[^1] |
| eVars | Up to [[fact:adobe-analytics#max_evars]], [[fact:adobe-analytics#evar_bytes]] each[^2] |
| Custom events | Up to [[fact:adobe-analytics#max_events]][^5] |
| List variables | 3; up to 250 stored values each; 255 bytes per value[^6] |
| `pageName` | 100 bytes[^3] |
| `channel` | 100 bytes[^7] |
| `server` | 100 bytes[^8] |
| `campaign` | 255 bytes[^9] |
| `referrer` | 255 bytes[^10] |
| `events` | 64 KB[^5] |
| `products` | 64 KB in total; product name and category 100 bytes each[^11] |
| `purchaseID` | 20 bytes[^4] |
| Event serialization ID | 20 bytes[^12] |
| `visitorID` | 100 bytes, letters and numbers[^13] |
| `transactionID` | 100 bytes for all IDs on the hit[^14] |
| Context data on one hit | 32 KB, keys and values together[^15] |
| Report suite ID | 40 bytes,[^16] letters and numbers, cannot be changed later[^17] |

## Processing and reporting

| Item | Limit |
|---|---|
| Unique values | [[fact:adobe-analytics#unique_threshold]], then new values go to "Low-Traffic"; stricter filtering above 2,100,000. Adobe can sometimes raise both[^18] |
| Processing rules | [[fact:adobe-analytics#processing_rules_limit]][^19] |
| Bot rules in the interface | 500; more only by file import[^20] |
| Events with participation | 100[^21] |
| Visit | Ends after 30 minutes idle, 12 hours, 2,500 hits, or more than 100 hits in the first 100 seconds[^22] |
| Visitor profile | Deleted after at least [[fact:adobe-analytics#profile_inactivity]] idle[^23] |
| `purchaseID` memory | [[fact:adobe-analytics#purchaseid_expiry]][^4] |
| Event serialization memory | No expiry[^12] |
| `transactionID` memory | 25 months[^14] |
| Real-time reports | 3[^24] |
| Classification keys and values | 255 bytes each; upload files up to 50 MB[^25] |
| Data latency | [[fact:adobe-analytics#latency]]; up to about 24 hours for hits with old timestamps[^26] |
| Data retention | [[fact:adobe-analytics#retention_default]] by default; up to 10 years 1 month if you buy extensions[^27] |

## Export and API

| Item | Limit |
|---|---|
| Data Warehouse delivery | [[fact:adobe-analytics#dw_delivery]]; email attachments 10 MB[^28] |
| Data feed files | Split into 2 GB pieces (uncompressed) with **Multiple files**[^29] |
| Analytics 2.0 API | [[fact:adobe-analytics#api_rate_limit]]; HTTP 429 when exceeded; 60-second timeout[^30] |
| Report requests running at once | 5, unless you license more. Beyond that, reports may slow down[^31] |

Rollup report suites still appear in old lists of limits. They were retired with Reports & Analytics on January 17, 2024.[^32]
