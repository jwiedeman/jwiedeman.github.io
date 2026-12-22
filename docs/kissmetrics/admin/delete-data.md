---
title: Delete data
summary: You can delete one person or a whole site, but not individual events or properties; bad events can only be hidden, or exported, cleaned and reimported.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/docs/gdpr-compliance
    quotes:
      - "You can go to the user's Person Details Page and select the \"Delete Person\" button in the top-right corner."
  - url: https://support.kissmetrics.io/docs/deleting-data-from-your-site
    quotes:
      - "there is not currently a way to simply edit, delete, or purge data for specific events or properties"
      - "Simply toggle the switch next to the event or property name to hide that event or property from relevant drop-down lists in reports."
      - "Hidden events and properties continue tracking, and hidden events continue counting toward total event count."
      - "Rename the events/properties you wish to re-import."
      - "Complete the re-importing process with our JSON import integration."
      - "correcting aliasing, or when things are so bad that your account doesn't work anymore (too many property names)"
  - url: https://support.kissmetrics.io/docs/how-to-stop-sending-events
    quotes:
      - "These are removed by clicking \"Delete\" in your Event Manager."
      - "you can turn them off at Product Settings page"
  - url: https://support.kissmetrics.io/docs/data-export
    quotes:
      - "you'll be able to export data for the period of last 6 months up to yesterday"
  - url: https://kissmetrics.io/product/workflows/data-import
    quotes:
      - "Kissmetrics does not import past data on its own."
      - "our migration service moves it for you as a paid project"
  - url: https://support.kissmetrics.io/docs/removing-a-site-or-product-from-your-account
    quotes:
      - "In the top navigation, click on Settings - > Product Settings"
      - "Then, click Delete Site to permanently delete your site."
      - "To completely close your account, please contact us"
  - url: https://support.kissmetrics.io/docs/team-permissions
    quotes:
      - "Ability to delete site"
  - url: https://kissmetrics.io/terms
    quotes:
      - "Active customers may cancel with 30-day notice to billing@kissmetrics.io."
      - "historical data becomes unavailable"
  - url: https://kissmetrics.io/privacy
    quotes:
      - "For privacy-related inquiries, please contact us"
      - "privacy@kissmetrics.io"
order: 5
---

## One person

Open the person's details page and click **Delete Person** at the top right.[^1] Use this for erasure requests. For other privacy requests, write to privacy@kissmetrics.io.[^9]

Deleting someone in Kissmetrics cannot reach copies you exported or sent to other tools. Delete those yourself.

## Events or properties

They cannot be deleted or edited.[^2] Your choices:

1. **Hide them.** In the Event Manager, under Tracked Events or Tracked Properties, switch the item off. It leaves the report menus, but hidden events are still recorded and still count toward your total.[^2]
2. **Stop sending them.** Remove the code, delete the Event Manager rule, or switch off the automatic event in product settings.[^3]
3. **Rebuild.** Export the raw data, remove the bad rows, rename what you keep, and bring it back with the JSON import, into a new site if need be.[^2]

Two things limit a rebuild. The raw export covers only the last six months, up to yesterday.[^4] And while the help center documents the JSON import, the product site now says Kissmetrics does not import past data on its own and sells migration as a paid service.[^5] Ask support which applies to your account before you count on it.

Kissmetrics suggests starting a new site when people were merged wrongly or the site has too many names to work.[^2]

## A whole site

1. Remove the Kissmetrics code from your site and apps.
2. Go to **Settings → Product Settings**, click **Edit site**, then **Delete Site**.[^6]

This is permanent.[^6] People with View and Edit access can do it, not only owners.[^7]

## The whole account

Contact Kissmetrics to close it.[^6] The terms of use name billing@kissmetrics.io, ask paying customers for 30 days' notice, and say historical data becomes unavailable on termination.[^8] Export first.
