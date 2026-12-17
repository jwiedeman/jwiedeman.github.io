---
title: Google Analytics on Google Sites
summary: "The Analytics setting takes an ID and nothing else, and no other method can measure the whole site."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/sites/answer/97459
  - https://support.google.com/sites/answer/90569
---

1. Open the site in Google Sites on a computer.
2. Click **Settings** at the top right and choose **Analytics**.
3. Enter the Measurement ID (`G-XXXXXXXXXX`), then publish the site.

Data can take up to 24 hours to appear.

## Limits that come from the combination

- The setting takes an ID only. There is nowhere to set parameters or send custom events, because Sites does not let you add code to the page.
- Tag Manager cannot replace it. Sites has no place to install a container.
- Google says that visitors who reject tracking cookies may be missing, so totals can be lower than actual use.
- Renaming a page or setting a custom path creates a new URL. The page's history in Analytics stays under the old one.

For an intranet site, remember that every visit is a colleague's. Check your organization's policy before you turn it on.
