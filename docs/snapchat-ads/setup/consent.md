---
title: Consent and opt-outs
summary: Load the Snap Pixel only after consent, and mark server events from people who opted out with data_processing_options ["LMU"] on the web or advertiser_tracking_enabled 0 in apps.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Conversions-API/UsingTheAPI
  - https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
  - https://c15t.com/docs/integrations/snapchat-pixel
order: 6
---

## The pixel

We found no consent function for the Snap Pixel in Snap's developer documentation. The usual approach is to load the base code only after the visitor agrees, through your consent tool or a tag manager rule. Consent tools that support Snap do exactly this: until consent, the `snaptr` function does not exist and nothing loads from Snap. If consent is withdrawn later, the pixel already on the page keeps running until the page reloads, so guard your own `snaptr` calls with a consent check.

## The Conversions API

Snap lets each server event carry the visitor's choice:

| Event source | Field | Opted out |
|---|---|---|
| Web | `data_processing_options` | `["LMU"]`. Otherwise leave the field out |
| App | `advertiser_tracking_enabled` | `0`; `1` for opted in. On iOS 14.5 and later, send the App Tracking Transparency status |

Snap's parameter reference also lists `DELETE` as an accepted value of `data_processing_options`, without explaining it. Older integrations used `data_use` for opt-outs on all event types; Snap still accepts it for apps but asks for the newer fields.

If a visitor refused tracking under a law that requires consent, do not send their events at all. LMU marks an event for limited use; it does not make sending it lawful.
