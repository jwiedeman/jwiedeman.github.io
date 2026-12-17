---
title: Conversion feeds
summary: Send offline and server-side conversions as daily CSV or TSV files over SFTP, keyed by the ef_id captured at the click or by a transaction ID the pixel also recorded.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-efid.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-ef-id-data-requirements.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-file-requirements.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-transaction-id.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/tracking-about.md
order: 4
---

Adobe's public documentation describes server-side and offline conversions for Adobe Advertising only as **feed files**, processed several times a day by Adobe's Technical Services team. Feeds also cover campaigns on networks Search, Social, & Commerce does not sync: you send daily impression, click and cost files for those.

## EF ID feed (recommended)

1. Ask your team to set **EF Redirect**, redirect type **Token**, and **Auto Upload** on the accounts or campaigns, so every click URL gets an `ef_id`.
2. On the landing page, read `ef_id` and keep it with the visitor until they convert, in your own session or CRM record. Do not change its case.
3. Each day, write one row per conversion:

```text
EF ID,Transaction ID,Transaction Date,Revenue
XXXXXXXXXXXXXXXXXXXXXXXX:20261215093012:s,ORDER12345,2026-12-15,59.98
```

Columns are the EF ID, an optional but recommended transaction ID, the transaction date in one consistent format, and one column per conversion metric agreed with Adobe. Headers may be in any order, or left out if every file keeps the same order.

4. Upload it by SFTP on port 22, with a date in the file name in a fixed pattern such as `20261215.txt`. Adobe gives you the server and credentials and needs your public key. Upload soon after midnight local time so the data is in reports the next morning.

Conversions can be matched up to 180 days after the click. Rows whose EF ID matches no click come back as **orphan transactions**. Because each row has a transaction ID, you can resend a row to update it.

## Transaction ID feed

For businesses that start a transaction online and finish it offline (a quote, then a signed contract), put the Adobe conversion tag with `ev_transid` on the online step, then send the offline result in a feed with the same transaction ID. It depends on the pixel firing, which Safari blocks for the legacy pixel, and Adobe does not recommend it.

## Files

TXT, CSV or TSV; values separated by commas, tabs or another character, but not spaces. One transaction per line. Adobe requires IDs and metric values to be alphanumeric, so check that a spreadsheet has not reformatted them on the way out.
