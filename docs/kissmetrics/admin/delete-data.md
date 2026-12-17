---
title: Delete data
summary: You can delete one person from their profile or a whole site, but not individual events or properties; bad events can only be hidden, or exported, cleaned and reimported into a new site.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/docs/gdpr-compliance
  - https://support.kissmetrics.io/docs/deleting-data-from-your-site
  - https://support.kissmetrics.io/docs/how-to-stop-sending-events
  - https://support.kissmetrics.io/docs/removing-a-site-or-product-from-your-account
  - https://support.kissmetrics.io/docs/data-export
order: 5
---

## One person

Open the person's details page (from People search) and click **Delete Person** at the top right. Use this for erasure requests. Other privacy requests go to support@kissmetrics.io.

Deleting in Kissmetrics does not delete copies you exported to S3 or sent elsewhere.

## Events or properties

They cannot be deleted or edited. Your choices:

1. **Hide them.** In the Event Manager, under Tracked Events or Tracked Properties, toggle the item off. It disappears from report menus but **keeps being recorded and counted**.
2. **Stop sending them.** Remove the code, delete the Event Manager rule, or switch off the automatic event in the JavaScript settings.
3. **Rebuild.** Use the raw data export, remove the bad rows, rename what you keep, and reimport with the JSON import, usually into a new site.

A new site is also the only cure for wrongly merged people or a site that has hit the 65,535-name limit.

## A whole site

1. Remove the Kissmetrics code from your site and apps.
2. Go to **Settings → Product Settings → Edit site → Delete Site**.

This is permanent. View and Edit users can do it as well as owners.

## The whole account

Email billing@kissmetrics.io to cancel and close the account. Export first: the raw export reaches back only six months.
