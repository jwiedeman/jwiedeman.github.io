---
title: Authorized sellers and ads.txt
summary: DV360 checks publishers' ads.txt and app-ads.txt files and, depending on a targeting setting, refuses to bid on inventory from sellers the publisher has not authorized.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/displayvideo/answer/7509551
  - https://support.google.com/displayvideo/answer/9527132
order: 2
---

Publishers list the companies allowed to sell their ad space in an `ads.txt` file on their site, or `app-ads.txt` on the developer site linked from an app store. Each entry is `DIRECT` (the publisher's own account) or `RESELLER`. DV360 compares every bid request with those files, so you avoid paying for space sold by someone with no right to it.

## The setting

| Option | Bids on |
|---|---|
| **Authorized Direct Sellers only** | Sellers listed as `DIRECT` |
| **Authorized Direct Sellers and Resellers** | Sellers listed as `DIRECT` or `RESELLER` |
| **Authorized and Non-Participating Publishers** | The above, plus publishers that have no ads.txt file at all. Sellers missing from a file that exists are still blocked |

Google's own help is inconsistent about the default: it calls Direct Sellers and Resellers the default for new campaigns in one place, and Direct Sellers only in another. It also says the default comes from the partner. Check the value in your partner settings rather than assuming.

## Where to set it

At partner, campaign, insertion order or line item level; new items inherit it from their parent. On an insertion order or line item, it is under **Inventory source → Quality**. For many line items at once, download the structured data file from **Resources → Brand controls** and edit the **Inventory Source Targeting - Authorized Seller Options** column.

## Exceptions

- Connected TV devices without an `app-ads.txt` file are treated as non-participating and bid on whatever the setting.
- Choosing non-participating publishers opens up more inventory, at your own risk of buying spoofed space.

If you are a publisher wanting DV360 buyers, the work is on your side: publish an `ads.txt` that lists each exchange account selling your space.
