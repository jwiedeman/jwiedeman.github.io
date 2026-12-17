---
title: Meta Ads on Shift4Shop
summary: The Facebook Commerce module connects the pixel and the product catalog; it replaced the older Facebook Ads module.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.3dcart.com/Knowledgebase/Article/View/1047
---

1. In the Online Store Manager, open **Modules** and search for **Facebook Commerce**.
2. Click **Settings → Initiate Onboard Process** and sign in with the Facebook account that manages the business.
3. Choose or create the business account, pixel and catalog.
4. Back in the module settings, tick **Enable Module** and **Enable Pixel Tracking**.

The module is available on all plans.

## What to know

- **Two modules exist.** Facebook Commerce replaced the earlier Facebook Ads module. It is hidden while the old one is connected. Disconnecting the old one clears its settings, and you go through onboarding again.
- **Products are not included automatically.** Choose the categories, then turn on **Enhanced Catalog for Feeds** for each product. Products with options also need **Advanced Options**.
- **The catalog updates about once a day.** Use **Fetch Now** after a price or stock change that cannot wait.
- **The pixel's events are not documented.** Shift4Shop's article does not say which events the pixel sends, or whether any go through the Conversions API. Place a test order with Events Manager open to find out before adding code of your own, because a second pixel snippet repeats whatever the module already sends.
