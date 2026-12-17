---
title: Limits
summary: The numeric limits of Adobe Analytics in one table, from variable lengths and counts to unique values, processing rules, retention, latency and API rate limits.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/prop.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/evar.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/list.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/products.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/events-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-serialization.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/purchaseid.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/contextdata.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/new-rs/t-create-a-report-suite.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/low-traffic.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/processing-rules/pr-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/bot-removal/bot-rules.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/rollup-report-suite.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/c-success-events/success-event.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/visits.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/data-retention.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/create-feed.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/sets/data-files.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
  - https://developer.adobe.com/analytics-apis/docs/2.0/guides/faq/
order: 5
---

Counts marked "up to" depend on your contract.

## Collection

| Item | Limit |
|---|---|
| Props | Up to [[fact:adobe-analytics#max_props]], [[fact:adobe-analytics#prop_bytes]] each, including list props |
| eVars | Up to [[fact:adobe-analytics#max_evars]], [[fact:adobe-analytics#evar_bytes]] each |
| Custom events | Up to [[fact:adobe-analytics#max_events]] |
| List variables | 3; up to 250 stored values each; 255 bytes per value |
| `pageName`, `channel`, `server` | 100 bytes |
| `campaign`, `referrer` | 255 bytes |
| `products`, `events` | 64 KB each |
| Product name, category | 100 bytes each |
| `purchaseID`, event serialization ID | 20 bytes |
| Context data on one hit | 32 KB, keys and values together |
| Report suite ID | 40 bytes, letters and numbers, cannot be renamed |

Values over a limit are truncated without an error.

## Processing and reporting

| Item | Limit |
|---|---|
| Unique values per dimension | [[fact:adobe-analytics#unique_threshold]] before new values go to "Low-Traffic"; heavier filtering above 2,100,000. Adobe can raise this per dimension |
| Processing rules | [[fact:adobe-analytics#processing_rules_limit]] |
| Bot rules in the interface | 500; more by file import |
| Events with participation | 100 |
| Visit | Ends after 30 minutes idle, 12 hours, 2,500 hits, or 100 hits in the first 100 seconds |
| Visitor profile | Deleted after [[fact:adobe-analytics#profile_inactivity]] idle |
| `purchaseID` memory | [[fact:adobe-analytics#purchaseid_expiry]] |
| Real-time reports | 3 per report suite |
| Rollup report suites | 40 child suites, 100 events |
| Classification values and keys | 255 bytes |
| Data latency | [[fact:adobe-analytics#latency]]; longer for timestamped data |
| Data retention | [[fact:adobe-analytics#retention_default]] by default; up to 10 years 1 month by contract |

## Export and API

| Item | Limit |
|---|---|
| Data Warehouse delivery | Up to [[fact:adobe-analytics#dw_delivery]]; email attachments 10 MB |
| Data feed file chunks | 2 GB uncompressed with **Multiple files** |
| Analytics 2.0 API | [[fact:adobe-analytics#api_rate_limit]]; HTTP 429 when exceeded |
| 1.4 API and WSSE authentication | Shut down August 31, 2026 |
