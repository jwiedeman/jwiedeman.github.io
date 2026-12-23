---
title: Classifications
summary: Classifications attach attributes such as product name or campaign channel to values you already collect, by upload or by rule, and apply to past data.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/classifications-overview.md
    quotes:
      - 'Classifications can be used on most custom dimensions'
      - 'Each of these attributes would be a separate classification dimension belonging to the same parent dimension.'
      - 'This functionality will be deprecated after February 28, 2027.'
      - 'This functionality will be deprecated after August 31, 2026. With the deprecation, you will no longer be able to import classifications using standard FTP.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
    quotes:
      - 'The underlying report suite data is not changed, so you can freely edit or overwrite classification data.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/sets/overview.md
    quotes:
      - 'One or more subscriptions, which is the combination of a report suite'
      - 'you must be a product admin or belong to a product profile containing the permission item'
      - 'A list of classifications'
      - 'One or more rules'
      - 'through the use of a cloud location'
      - 'to classify incoming data and data from the past automatically'
      - 'In the classification data file, you refer to the key dimension for each report suite'
      - 'If you have multiple similar classification sets as a result from a migration'
      - 'Reduced processing time (from 72 hours back to 24 hours).'
      - 'is always enabled'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/sets/data-files.md
    quotes:
      - 'Tab-separated values files with the `.tab` extension (browser upload only; not supported by the API)'
      - 'use the `.json` file extension for all uploads'
      - 'Use UTF-8 without byte-order marks.'
      - 'Individual classification values have a maximum limit of 255 bytes.'
      - 'If duplicate keys are present, the last occurrence is used.'
      - 'in specific fields to delete only those classification values'
      - '50MB is the maximum file size for browser and API uploads.'
      - 'The first column header must be exactly `Key`'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/sets/manage/rules.md
    quotes:
      - 'Sets one or more classifications based on a regular expression applied to the key dimension value.'
      - 'Overwrites only a value that is not set (unset).'
      - 'Select an option (from 1 month to 6 months) from the drop-down menu.'
      - 'Use sample key dimension values to test the classifications'
      - 'The last rule determines the value for the classification if'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse.md
    quotes:
      - 'When segmenting on classified values, Analysis Workspace and Data Warehouse treat'
      - '''Unspecified'' in Workspace refers to values that are not classified, whereas ''Unspecified'' in Data Warehouse refers to values that you classified as "Unspecified"'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/marketing-channels/classifications-mchannel.md
    quotes:
      - 'when you create classifications for either first touch or last touch reports, they are automatically applied to both'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/sets/manage/schema.md
    quotes:
      - 'if you want to overwrite the current classification data with the new imported data'
order: 15
---

A classification is a lookup table on a dimension. You collect a short key, such as product `SKU-1001` or tracking code `em:summer:2026`, and attach columns to it: name, brand, color, or campaign channel and season. Each column becomes a new dimension in reports.[^1]

Classifications can correct what reports show after the data is collected. They do not touch stored hits, so you can edit and overwrite them freely,[^2] and rules can classify past data as well as new data.[^3] That makes them the right place for anything descriptive. Collect IDs, classify names.

## Classification sets

Adobe now manages classifications through **classification sets**, under **Components → Classification sets**. A set defines:[^3]

- **Subscriptions**: which report suite and key dimension pairs it applies to. One set can serve the product ID in one suite and an eVar holding SKUs in another.
- **Schema**: the classification columns, such as Category and Color.
- **Data**: uploaded files, or files pulled automatically from a cloud location.
- **Rules**: patterns that classify new values as they arrive.

You need to be a product admin, or in a product profile with **Report Suite Tools → Classifications**, to open them.[^3]

The older tools are being retired. Adobe set August 31, 2026 as the end date for the classification importer and for import by standard FTP, and February 28, 2027 for the classification rule builder.[^1] If migration left you with several similar sets, **Consolidations** merges them.[^3]

## Upload data

1. Open the set, go to its schema and download the **template**.[^3]
2. Fill one row per key. The first column must be called exactly `Key`;[^4] the others use the classification names.
3. Upload the file in the browser, or send it through the Classifications API.[^4]

```
Key,Category,Color
SKU-1001,Men,Black
SKU-2002,Equipment,Blue
```

Files can be CSV, TSV, `.tab` (browser only) or JSON Lines saved with a `.json` extension, up to 50 MB. Use UTF-8 without a byte-order mark. Each value is limited to 255 bytes, and a duplicated key takes the last row.[^4] The browser upload has an **Overwrite data on conflict?** option for keys that already have values.[^8] Adobe's overview says overwriting is always on for browser and automated imports,[^3] so do not count on an unticked box to protect existing values. Adobe gives a processing time of 24 hours.[^3] To clear one value, put `~empty~` in its field.[^4]

## Classify by rule

Rules classify keys by pattern, which suits values that keep appearing, such as campaign codes. Functions are **Starts with**, **Ends with**, **Contains**, **Matches**, **Split** and **Regular expression**, which can fill several columns from capture groups:[^5]

```
Key:            em:summer:FY2026
Regex:          ^(.+):(.+):FY(.+)$
Channel = $1    Campaign = $2    Year = $3
```

If two rules set the same column, the last one wins, so put the most important rule at the bottom. Choose whether rules **Overwrite any existing values** or **Overwrite only unset values**, and perform a **Lookback** of one to six months to classify keys already seen. Test with sample keys before activating.[^5]

## Gotchas

- **"Unspecified" means different things when you segment on classified values.** In Workspace it means keys with no classification. In Data Warehouse it means keys you classified with the literal value "Unspecified".[^6]
- **Classify what you control.** The table is keyed on the collected value, so a product name that changes spelling becomes a new, unclassified key.
- **Marketing channel** classifications apply to the first-touch and last-touch reports together. You cannot classify only one.[^7]
