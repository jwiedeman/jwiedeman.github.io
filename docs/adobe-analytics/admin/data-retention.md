---
title: Data retention and deletion
summary: Adobe keeps Analytics data for 25 months by default, longer by contract, and anonymizes a person's data through Privacy Service once your variables are labeled.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/data-retention.md
    quotes:
      - "The default data retention policy for Adobe Analytics is 25 months."
      - "it affects all Analytics reporting capabilities (Analysis Workspace, reporting API, etc)"
      - "There is no charge for reducing the default data retention period."
      - "Up to eight extensions can be purchased, for a total of 10 years 1 month"
      - "Adobe retains the right to delete it with no option for recovery"
      - "Data is typically deleted on a rolling monthly basis."
      - "Adobe can provide a historical data dump of raw, hit-level data."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/id/overview.md
    quotes:
      - "These visitor profiles are what allow persistence on variables such as"
      - "Profiles are deleted after at least 13 months of inactivity regardless of any visitor ID cookie expiration."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/privacy/privacy-workflow.md
    quotes:
      - "A data retention policy is required for Adobe to service Data Privacy data access/delete requests."
      - "Assign identity, sensitivity, and data governance labels to each variable in a report suite."
      - "Labeling needs to be reviewed each time a new report suite is created or when new variable is enabled within an existing report suite."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/privacy-labeling/view-settings.md
    quotes:
      - "**[!UICONTROL Data configuration & collection]** > **[!UICONTROL Data Governance]**"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/privacy-labeling/labels.md
    quotes:
      - "Data that can specifically identify or enable direct contact with an individual, such as a name or an email address."
      - "Precise geo-location data related to latitude and longitude"
      - "Values in this field should be included in all Data Privacy access requests."
      - "values in this field should be anonymized only for requests where a specified ID-PERSON is present in the hit"
      - "This will result in the counts changing for reports that compute unique counts on this field."
      - "Use this label if you will submit Data Privacy requests using IDs stored in this variable"
      - "List props can contain multiple values and are not allowed as privacy identifiers."
      - "Multi-valued variables (mvVars)"
      - "leaving non-identifiable data in place so that reported values remain consistent"
      - "You need to set one of these other labels only if this field contains an ID that you will use when submitting access or delete requests"
      - "Other personal information (favorites, browsing/purchase history, health conditions, etc.) does not need to be deleted"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
    quotes:
      - "Data in Adobe Analytics is mostly permanent"
      - "Edit certain columns or delete desired rows of data."
      - "The underlying report suite data is not changed"
  - url: https://helpx.adobe.com/legal/product-descriptions/adobe-analytics.html
    quotes:
      - "Data Repair API Add-on"
      - "Customer may use up to 1.2 billion Data Rows Scanned per year."
order: 5
---

## How long data is kept

The default is [[fact:adobe-analytics#retention_default]], counted back from today. It applies to the data itself, so every report and the API lose the same days together. Expired data is usually deleted month by month, and Adobe offers no way to recover it.[^1]

Your Adobe account team can change the period. Shortening it is free. Extensions are sold one year at a time, up to eight, for a maximum of 10 years and 1 month.[^1] The other way to keep history is to export it with [data feeds](doc:adobe-analytics/use/data-feeds) before it expires.

A visitor's profile has a separate clock. Adobe's servers delete it after at least [[fact:adobe-analytics#profile_inactivity]] without a visit, and eVar persistence depends on that profile.[^2] An eVar set to expire **Never** therefore still stops getting credit for a visitor who stays away that long.

## Delete or return one person's data

Requests under GDPR, CCPA and similar laws go through Adobe's **Privacy Service**. It works for Analytics only after some preparation:[^3]

1. **Have a retention policy set.** Adobe will not process requests without one.
2. **Label every variable** in each report suite, under **Admin → All admin → Data configuration & collection → Data Governance**.[^4]
3. **Submit requests** through the Privacy Service API or its interface, using the IDs you labeled.[^5]

| Labels[^5] | Purpose |
|---|---|
| I1, I2 | The value identifies a person directly (an email) or in combination with other data (a customer number) |
| S1, S2 | Precise location, or a broad area |
| ACC-ALL, ACC-PERSON | Return the value in access requests |
| DEL-DEVICE, DEL-PERSON | Anonymize the value in delete requests |
| ID-DEVICE, ID-PERSON | The variable holds an ID that you will search by |

A delete request does not remove hits. It anonymizes the labeled values, which cuts the link to the person; browsing and purchase history stay. Reports that count unique values of a labeled field can change afterwards.[^5]

Never put an email or customer ID in a list prop, list variable or merchandising eVar. None of them accepts a delete label.[^5] Review the labels whenever a suite or variable is added,[^3] because a value nobody labeled is not cleaned.

## Change stored data for other reasons

Stored data is mostly permanent. The **Data Repair API** can edit certain columns or delete rows, for example after personal data was collected by mistake.[^6] It is a paid add-on, or included in the Ultimate package up to a yearly amount.[^7] Classifications change how data is grouped without touching it.[^6] See [processing rules](doc:adobe-analytics/setup/processing-rules#changing-data-after-processing).
