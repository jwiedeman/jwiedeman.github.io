---
title: Data retention and deletion
summary: Adobe keeps Analytics data for 25 months by default, longer by contract, and deletes or anonymizes a person's data through Privacy Service once your variables are labeled.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/data-retention.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/privacy/privacy-workflow.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/privacy/privacy-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/privacy-labeling/labels.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/id/overview.md
order: 5
---

## How long data is kept

The default retention is [[fact:adobe-analytics#retention_default]], counted back from today. It applies to the data itself, so Workspace, Data Warehouse and the APIs all lose the same days at the same time. Adobe deletes expired data, usually on a rolling monthly basis, and it cannot be recovered.

Ask your Adobe account team to change it. Shortening it is free. Extensions are sold one year at a time, up to eight, for a maximum of 10 years and 1 month. To keep data beyond your term without paying, export it with [data feeds](doc:adobe-analytics/use/data-feeds) while it still exists.

Separately, a visitor profile on Adobe's servers, which holds persisted eVar values, is deleted after [[fact:adobe-analytics#profile_inactivity]] of inactivity, so an eVar set to expire **Never** still stops crediting a visitor who stays away that long.

## Delete or access one person's data

Adobe handles GDPR, CCPA and similar requests through **Privacy Service**, part of Adobe Experience Platform. It only works for Analytics once you have prepared:

1. **Set a retention policy.** Adobe requires one before it will process requests.
2. **Label every variable** in each report suite, under the data governance settings:
   - **Identity labels**: I1 for values that directly identify a person (an email), I2 for indirect ones (a customer ID).
   - **Sensitive data label**: S1 and S2 for location data.
   - **Data governance labels**: ACC-ALL, ACC-PERSON for what to return in access requests; DEL-DEVICE, DEL-PERSON for what to anonymize in delete requests; ID-DEVICE, ID-PERSON for variables you will search by.
3. **Submit requests** with the Privacy Service API or interface, using the IDs you labeled (ECID, a cookie ID, or a custom ID in a prop or eVar).

Analytics does not delete hits for a delete request. It anonymizes the labeled values in them, so visit and visitor counts in old reports can shift slightly afterwards. Repeat the labeling whenever a new report suite or variable goes live; an unlabeled eVar holding emails is not cleaned.

## Change stored data for other reasons

Stored hits are close to permanent. The **Data Repair API** can delete or edit some columns across a date range, for example to remove personal data sent by mistake. Everything else, such as classifications and virtual report suites, changes how data is shown without changing it. See [processing rules](doc:adobe-analytics/setup/processing-rules#changing-data-after-processing).
