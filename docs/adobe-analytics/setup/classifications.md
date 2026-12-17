---
title: Classifications
summary: Classifications attach attributes such as product name or campaign channel to values you already collect, by upload or by rule, and apply to past data.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/classifications-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/sets/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/sets/data-files.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/sets/manage/rules.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
order: 15
---

A classification is a lookup table on a dimension. You collect a short key, such as product `SKU-1001` or tracking code `em:summer:2026`, and attach columns to it: name, brand, color, or campaign channel and season. Each column becomes a new dimension in Workspace.

Classifications are the main way to change Adobe Analytics data after the fact. They do not touch stored hits, so they apply to all past data and can be corrected and re-uploaded freely. That makes them the right place for anything descriptive. Collect IDs, classify names.

## Classification sets

Adobe now manages classifications through **classification sets**, under **Components → Classification sets**. A set defines:

- **Subscriptions**: which report suite and key dimension pairs it applies to. One set can serve `Product` in one suite and an eVar holding SKUs in another.
- **Schema**: the classification columns, such as Category and Color.
- **Data**: uploaded files, or files pulled automatically from a cloud location.
- **Rules**: patterns that classify new values as they arrive.

You need to be a product admin, or in a product profile with **Report Suite Tools → Classifications**, to open them.

The older tools are being retired. The classification importer (and classification upload by standard FTP) was due for deprecation after August 31, 2026, and the classification rule builder after February 28, 2027. Existing classifications migrate to sets; Adobe offers **Consolidations** to merge sets that the migration duplicated.

## Upload data

1. Open the set, go to its schema and download the **template**.
2. Fill one row per key. The key column is called `Key`; the other columns use the classification names.
3. Upload the file in the browser, or send it through the Classifications API.

```
Key,Category,Color
SKU-1001,Men,Black
SKU-2002,Equipment,Blue
```

Files can be CSV, TSV, `.tab` (browser only) or JSON Lines saved with a `.json` extension. Use UTF-8 without a byte-order mark. Each value is limited to 255 bytes; a duplicated key takes the last row.

## Classify by rule

Rules classify keys by pattern, which suits values that keep appearing, such as campaign codes. Functions include **Starts with**, **Ends with**, **Contains**, **Matches** and **Regular expression**, which can fill several columns from capture groups:

```
Key:            em:summer:FY2026
Regex:          ^(.+):(.+):FY(.+)$
Channel = $1    Campaign = $2    Year = $3
```

Choose whether rules **Overwrite any existing values** or **Overwrite only unset values**, and set a **Lookback** of one to six months to classify keys already seen. Test with sample keys before activating.

## Gotchas

- **"Unspecified" means different things.** In Workspace it means keys with no classification. In Data Warehouse it means keys you classified with the literal value "Unspecified".
- **Classify what you control.** A classification key must match the collected value exactly. A product name that changes spelling becomes a new key.
- **Marketing channel** classifications apply to first and last touch together.
