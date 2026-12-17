---
title: Server-side and offline conversions
summary: Run Floodlight tags in a server container, or send offline conversions to a Floodlight configuration through the Data Manager API, which added DV360 support in 2026.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/ads/blog/posts/2026/05/data-manager-api-now-supports-sending
  - https://developers.google.com/data-manager/api/devguides/events/google-ads/offline
  - https://support.google.com/displayvideo/answer/13681097
  - https://business.safety.google/adscookies/
  - https://support.google.com/analytics/answer/10439659
order: 4
---

## Server container

Server-side Google Tag Manager has Floodlight Counter and Floodlight Sales tags, and needs a Conversion Linker tag in the server container. The browser still runs a Google tag, which sends its events to your server; the server forwards them to Floodlight and can strip fields on the way. Cookies set this way carry `FP` names, such as `FPGCLDC`. Setup is in [Google Tag Manager: server-side](doc:google-tag-manager/setup/server-side).

This is not a way around consent. The same consent state travels with each event.

## Offline conversions through the Data Manager API

In May 2026, Google announced that the Data Manager API accepts offline conversion events for Google Marketing Platform products: Campaign Manager 360, Search Ads 360 and DV360. Each event names a Floodlight configuration as its destination and identifies the person or click through its ad identifiers, which now include `dclid`, `impressionId`, `matchId` and `encryptedUserIds`. Google did not give a start date for this support in the announcement.

The request pattern is the same as for [Google Ads offline conversions](doc:google-ads/setup/server-side#ways-to-send): build `destinations` and `events`, hash any contact data with SHA-256, send `events.ingest`, and check `requestStatus.retrieve`. Use `validateOnly` for a test that records nothing. We have not run this against a live Floodlight configuration.

To make this work you must store the `dclid` with the lead or order when it arrives. It is in the landing page URL only; nothing on your server sees it unless your site saves it.

## GA4 as the source

If your server already sends conversions to GA4, through the Measurement Protocol or Data Manager API, a [GA4 link](doc:display-video-360/use/attribution#bidding-on-ga4-conversions) passes them on for custom bidding. Check the offline source's health in the activity's **Data Source** section.
