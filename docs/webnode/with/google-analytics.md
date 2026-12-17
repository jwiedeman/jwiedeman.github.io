---
title: Google Analytics on Webnode
summary: Webnode has its own GA4 field, and puts its own Google Analytics and Tag Manager IDs on your site as well.
status: reviewed
checked: 2026-12-16
sources:
  - https://webnode.freshdesk.com/en/support/solutions/articles/101000430807-how-to-add-your-google-analytics-code
  - https://webnode.freshdesk.com/en/support/solutions/articles/101000477281-how-to-add-your-google-tag-manager-code
---

1. In the editor, click **Settings**.
2. On the **Website Settings** tab, click **Connect Account** in the Google Analytics row.
3. Enter the GA4 Measurement ID, save, and publish.

This needs a Standard, Profi or Business plan.

## The IDs you did not add

Every Webnode site also loads two tags that belong to Webnode: Google Analytics `G-92DTJYQXGQ` and Google Tag Manager `GTM-542MMSL`. Webnode says they detect technical problems and do not need cookie consent.

They matter in three situations:

- **Checking your installation.** Google Tag Assistant and the Network panel show Webnode's IDs next to yours. Seeing a Google tag on the page does not mean yours is there. Look for your own ID.
- **Cookie audits.** A scanner reports Google tags even if you have connected nothing. Webnode documents no way to remove them, so describe them in your cookie notice. Whether they are exempt from consent is Webnode's view; take your own advice on it.
- **Sharing a page with another container.** Two containers share `dataLayer` unless one is renamed, so assume Webnode's container can see events you push there. Do not put personal data in it.

## Counted twice

Webnode also has a **Connect Account** button for Google Tag Manager. If your container includes a GA4 tag, leave the Google Analytics field empty.
