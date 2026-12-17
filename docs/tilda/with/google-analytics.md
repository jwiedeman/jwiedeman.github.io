---
title: Google Analytics on Tilda
summary: Tilda's GA4 field records forms, buttons and pop-ups as virtual page views, not as GA4 events.
status: imported
sources:
  - https://help.tilda.cc/statistic/google-analytics
  - https://help.tilda.cc/statistics-goal
---

1. Open **Site Settings > Analytics** and enter the GA4 Measurement ID.
2. Click **Settings** beside it, select **Enable gtag.js** and save. IP masking and cross-domain tracking are in the same place.
3. Republish every page.

If a [Tag Manager](doc:google-tag-manager) container already sends page views to the same property, leave this field empty. Tilda warns that both together count visits twice.

## Actions arrive as page views

Tilda reports actions by sending a page view for an address that does not exist:

| Action | Address sent | On by default |
|---|---|---|
| Form submitted | `/tilda/form31751802/submitted` | Yes |
| Button clicked | `/tilda/click/rec31742916/button1` | No. Turn it on in the block's settings, for each button. |
| Pop-up opened | `/tilda/popup/rec31654896/opened` | No. Turn it on in the block's settings. |

The numbers are the block's own. Copy the exact address from the block's **Settings** panel.

This has two effects in GA4:

- **Page counts are inflated.** Views, views per session and engagement include these addresses. Filter out paths that start with `/tilda/` in reports and explorations.
- **There is no lead event to mark as a key event.** In GA4, create an event from `page_view` where the page address contains `/tilda/form` and ends in `/submitted`, then mark the new event as a key event.

A copied block gets a new number. Match on the pattern rather than one address, or the goal stops working when the form is rebuilt.
