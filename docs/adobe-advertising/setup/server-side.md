---
title: Conversion feeds
summary: "Send online and offline conversions as daily files over SFTP, keyed by the ef_id captured at the click or by a transaction ID the pixel also recorded."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-efid.md
    quotes:
      - "[!UICONTROL EF Redirect],\" the redirect type of \"[!UICONTROL Token],\" and \"[!UICONTROL Auto Upload]\""
      - "then you must regenerate all applicable tracking URLs"
      - "Don't alter the ef_id or change its case."
      - "*Agency account manager, [!DNL Adobe] account manager, and administrator user roles only*"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-file-requirements.md
    quotes:
      - "Conversion data feeds are processed multiple times a day."
      - "Upload the daily feed as soon as possible after 12:00 midnight local time"
      - "Send the file via the SFTP transfer protocol, using Port 22. You'll need to provide your public key information."
      - "The file name must include the date and be consistent."
      - "with values separated by tabs, commas, or another character (but not spaces)"
      - "The values of all IDs and conversion metrics must be alphanumeric."
      - "then you must determine the click ID and the tracking ID to which to attribute the transaction"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-ef-id-data-requirements.md
    quotes:
      - "(Optional but recommended) The advertiser-generated transaction ID."
      - "The format must be consistent for each transaction."
      - "The headers can be in any order as long as the data in the subsequent rows follows the same order."
      - "EF ID,Client Transaction ID, Transaction Date,Product,Revenue"
      - "Discuss the conversions to be included with the Adobe Advertising implementation team before starting the feed."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
    quotes:
      - "Conversions can be tracked for up to 180 days (per Adobe Advertising) or according to the limits of the advertiser's system."
      - "which [!DNL Safari] blocks from firing, then the ID isn't captured to use for offline data"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/faqs-tracking.md
    quotes:
      - "Orphan transactions are transaction events that can't be associated with a specific keyword or ad."
      - "This usually occurs because of a formatting issue or when tracking IDs are abbreviated in the feed."
      - "This may be because the click data isn't available for the conversion's click date"
      - "Contact Customer Care with the corrected data file."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/feed-transaction-id.md
    quotes:
      - "the advertiser generates the same transaction ID that was used in the online portion of the transaction to include in the feed file"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/tracking-about.md
    quotes:
      - "then you must provide data for those campaigns by sending a daily feed file with the impression, click, and cost data"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/goals/conversions/conversions-upload-offline-enhanced-conversions.md
    quotes:
      - "including hashed email addresses and telephone numbers"
      - "to map to your existing"
      - "All uploaded data is synced in real-time to the ad network."
order: 4
---

A feed is a file of sales that you upload every day. It suits offline sales, approvals that come days after a form, and any site that loses too many conversions to browser limits.

## EF ID feed

1. Have the tracking options set to **EF Redirect**, redirect type **Token**, and **Auto Upload**, so each click URL gets an `ef_id`. Only administrators and account managers can do this. Decide early: changing between Standard and Token later means regenerating the tracking URLs.[^1]
2. On the landing page, read `ef_id` and keep it with the visitor until the sale, in your own session or CRM record. Do not change its case.[^1]
3. Each day, write one row per sale:

```text
EF ID,Transaction ID,Transaction Date,Revenue
XXXXXXXXXXXXXXXX:20261215093012:s,ORDER12345,2026-12-15,59.98
```

4. Upload the file by SFTP on port 22, with the date in its name, such as `20261215.txt`. Adobe supplies the server and login and needs your public key.[^2]

The transaction ID is optional, but include it. Keep one date format throughout, and agree the conversion columns with Adobe first. Columns can be in any order if there is a header row.[^3] Adobe's own example calls the second column `Client Transaction ID` while its table says `Transaction ID`,[^3] so confirm the name with your team.

Send the file soon after midnight, local time, so the sales are in reports the next morning.[^2] Adobe matches conversions for up to 180 days after the click.[^4]

If a buyer clicked several ads, you choose which click gets the sale.[^2] Adobe's [attribution](doc:adobe-advertising/setup/attribution) settings do not do it for you.

## When rows do not match

A sale that cannot be tied to an ad is called an **orphan transaction**. In an EF ID feed it means that Adobe cannot find the click. The click data may simply not have arrived yet, and the sale is matched when it does. IDs that were reformatted or cut short on their way into a feed also fail to match.[^5] Spreadsheets can do that, so build the file with code. To fix data already sent, give Adobe's Customer Care a corrected file.[^5]

## Transaction ID feed

Use this when a sale starts online and finishes offline, such as a quote that becomes a signed contract. The Adobe conversion tag records `ev_transid` online, and your file sends the final result with the same ID.[^6] It fails wherever the tag is blocked, as the older pixel is in Safari.[^4] Prefer the EF ID feed.

## Other uploads

- **Campaigns on networks that do not sync:** send a daily file of impressions, clicks and cost.[^7]
- **Enhanced conversions for Google Ads and Microsoft Advertising:** if you already have these set up in the ad network, upload hashed emails or phone numbers with the sale, and Adobe passes them on at once.[^8] This improves the network's own numbers and needs no `ef_id`.

## File rules

Files can be TXT, CSV or TSV. Separate values with tabs, commas or another character, but not spaces. IDs and values must be alphanumeric.[^2]
