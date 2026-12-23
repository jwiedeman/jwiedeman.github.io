---
title: Authorized sellers and ads.txt
summary: DV360 checks publishers' ads.txt and app-ads.txt files, never bids on sellers missing from them, and lets you choose whether to buy from resellers and from publishers with no file.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/displayvideo/answer/7509551
    quotes:
      - "does not currently impact TV apps without an app-ads.txt file"
      - "access the ads.txt file from the root domain at mydomain.com/ads.txt"
      - "You can access the app-ads.txt file on the developer's website"
      - "DIRECT: The seller directly owns the inventory being monetized"
      - "RESELLER: The seller resells inventory owned by another entity"
      - "checks that every seller, including intermediaries, identified in the SupplyChain object is authorized by the publisher"
      - "An empty SupplyChain object is considered unauthorized"
      - "Undeclared sellers are deemed unauthorized and are blocked to protect you"
      - "Authorized Direct Sellers only: Only authorized sellers that directly own the inventory being monetized"
      - "Authorized Direct Sellers and Resellers: All authorized sellers"
      - "Authorized and Non-Participating Publishers: All authorized sellers, including publishers that have not posted an ads.txt and/or app-ads.txt file"
      - "This is the default option for new Display & Video 360 campaigns"
      - "(Default**) Authorized Direct Sellers only"
      - "The default value is set at the partner level"
      - "targeting options for new entities inherit the settings applied on the parent entity"
      - "targeting options at the partner, campaign, insertion order or line item level"
      - "Navigate to insertion order or line item details. Under Inventory source: For Quality: Choose an authorized seller targeting option"
      - "Go to Resources > Brand controls"
      - "Choose Actions > Download to export the SDF file"
      - "update the Inventory Source Targeting - Authorized Seller Options column"
      - "CTV devices that don't support app-ads.txt are treated as non-participating and will bid regardless of the advertiser's targeting criteria"
      - "Digital out-of-home inventory isn't covered by ads.txt or app-ads.txt specification"
      - "Consider only setting this temporarily for private deals"
      - "you can use the Authorized Seller state dimension to report on the ads.txt and app-ads.txt participation or authorization status of inventory bought"
      - "can also be estimated using the Inventory Availability report"
      - "file must be discoverable by the Google crawler and be posted according to the IAB Tech Lab specification"
      - "Include a valid developer website in the Google Play or App Store listing"
  - url: https://developers.google.com/display-video/api/deprecations
    quotes:
      - "In SDF, targeting columns in Insertion Order and Campaign files will no longer be populated on download and be required to be empty on upload"
      - "On February 23, 2026, Display & Video 360 will sunset insertion order and campaign targeting"
      - "Inventory Source Targeting - Authorized Seller Options"
order: 2
---

Publishers list the companies allowed to sell their ad space in `ads.txt` on their site, or `app-ads.txt` on the app developer's site. Each entry is `DIRECT` (the seller owns the space) or `RESELLER`. DV360 checks every seller in the chain against that file, including intermediaries, and does not bid if one is missing or if the chain is empty.[^1] This keeps you from paying for space that the seller has no right to.

## The setting

You cannot turn the check off. You choose what else to accept:[^1]

| Option | Bids on |
|---|---|
| **Authorized Direct Sellers only** | Sellers listed as `DIRECT` |
| **Authorized Direct Sellers and Resellers** | Sellers listed as `DIRECT` or `RESELLER` |
| **Authorized and Non-Participating Publishers** | The above, plus publishers that have no file at all. Sellers missing from a file that exists are still blocked |

Google's help contradicts itself on the default. It calls Direct Sellers and Resellers the default for new campaigns, then marks Direct Sellers only as the default in its bidding table. It adds that the default is set at the partner.[^1] Look up the value in your partner settings.

## Where to set it

Set it on the partner as a default, and on line items to change it. New items inherit it from their parent. On a line item it is under **Inventory source → Quality**.[^1]

The same help page also offers the setting on campaigns and insertion orders.[^1] Google announced February 23, 2026, as the end of targeting at those two levels, and the authorized seller column is among those that must now be empty in their bulk files.[^2] Do not rely on a value set there.

For many line items at once:[^1]

1. In the advertiser, open **Resources → Brand controls** and choose **View breakdown**.
2. Choose **Actions → Download** to get the structured data file.
3. Edit the **Inventory Source Targeting - Authorized Seller Options** column.
4. Upload it with **Actions → Upload**.

## Gaps in the protection

- **Connected TV.** Devices that do not support `app-ads.txt` count as non-participating, and DV360 bids on them whatever you chose. TV apps with no `app-ads.txt` file are not affected by the check either.[^1]
- **Digital out-of-home** is not covered by the standard, so the setting may not appear on those line items.[^1]
- **Non-participating publishers.** Accepting them opens up more space at a higher risk. Google suggests doing so only temporarily, for private deals.[^1]

## See what it costs you in reach

Use the **Authorized Seller state** dimension in a report to see what you bought from direct sellers, resellers and non-participating publishers. The Inventory Availability report estimates the reach of each option.[^1]

## If you are the publisher

If DV360 treats you as non-participating although you have a file, check that Google's crawler can reach it and that it follows the IAB Tech Lab specification. For apps, the store listing must also name a valid developer website.[^1]
