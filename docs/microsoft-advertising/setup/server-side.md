---
title: Server-side and offline conversions
summary: Send conversions from your server with the Conversions API, or import offline sales keyed on the MSCLKID by file, schedule or API, within 90 days of the click.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2offlineconversion
order: 5
---

| | Conversions API (CAPI) | Offline conversion import |
|---|---|---|
| Sends | Page loads and custom events, from websites, CRMs, apps or stores | Conversions against a click ID |
| Matches on | `msclkid`, hashed email or phone, visitor ID, device ID | `msclkid` only |
| Use for | Events the browser tag misses; server-confirmed purchases | Sales closed by phone, in a CRM, or later |
| Corrections | Restate or retract, if the conversion has a transaction ID | Restate or retract by file |

## Conversions API

Microsoft recommends running it alongside the UET tag, not instead of it.

1. **Get a token.** Edit the UET tag, choose **Use Conversions API** in **Set up tagging**, and **Copy Token**. The API can also issue one (`UetTagAuthKey/Query`).
2. **Send events** as JSON to `https://capi.uet.microsoft.com/v1/{tagId}/events` with `Authorization: Bearer <token>`.
3. **Check the response.** 200 means accepted, 400 lists invalid fields by event index, 401 is a bad token.

Each event needs `eventType` (`pageLoad` or `custom`), `eventTime` in Unix seconds within the last 90 days, and a `userData` object with at least one identifier. For custom events add `eventName` to match the goal, and `customData` with `value`, `currency` and `transactionId` as needed. A full field list is in Microsoft's guide.

| Limit or rule | Value |
|---|---|
| Events per request | 1,000 |
| Event age | Within 90 days; it must also fall inside the goal's window to be credited |
| One bad event | Rejects the whole batch, unless `continueOnValidationError: true` |
| Invalid optional field | Removed with a warning; the event is still accepted |
| Consent | `adStorageConsent: "D"` excludes the event from attribution and retargeting. Without it, events count as granted |

**Deduplication.** If the tag and the API send the same purchase, use the same tag ID, the same event name and the same ID: `event_id` in the tag, `eventId` in the API. Keep the ID stable through retries.

**ID Sync.** For remarketing, and to improve matching, Microsoft wants a client-side pixel to `c.bing.com/c.gif` that links your visitor ID (`anonymousId`) to Microsoft's. It must fire in the browser, at least once per session.

Partners including Segment, Tealium, HubSpot, Stape and server-side Google Tag Manager templates can send to CAPI for you. You still need the tag, token, goals and consent in place.

## Offline conversion import

1. **Capture the click ID.** On landing, read `msclkid` from the URL into a first-party cookie for 90 days; on the lead form, copy it into a hidden field and store it with the lead. Microsoft's help page has sample scripts. The ID exists only on the landing page URL.
2. **Create an Offline conversion goal** under [[fact:microsoft-advertising#goals_path]]. This also switches on auto-tagging. Wait 2 hours before the first upload.
3. **Upload** under [[fact:microsoft-advertising#offline_path]]: a one-off file (Excel or CSV template), a scheduled file from HTTPS, SFTP, FTP or a published Google Sheet, or the API.

Each row needs the Microsoft Click ID, the goal name, the conversion time (after the click, with a time zone; API uploads must be in GMT), and optionally value and currency. Up to 100,000 rows per file.

- Conversions more than 90 days after the click are not imported.
- Wait at least an hour after the click; data takes up to six hours to show.
- The same click ID, goal name and time is imported once; later copies are ignored.
- Old or foreign click IDs still show as uploaded successfully, then never appear. Check counts, not just upload status.
- Upload daily; Microsoft warns that gaps hurt automated bidding.

Call-tracking providers such as CallTrackingMetrics, Invoca and ResponseTap can import call conversions directly.
