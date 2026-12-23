---
title: Server-side and offline conversions
summary: Send conversions from your server with the Conversions API, or import offline sales by file, schedule or API, matched on the click ID or a hashed email, within 90 days of the click.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
    quotes:
      - "Microsoft recommends using CAPI with Universal Event Tracking (UET) whenever possible."
      - "In the Set up tagging section, select Use Conversions API."
      - "Include your specific UET tag ID in the URL format /v1/{tagId}/events."
      - "Host: capi.uet.microsoft.com"
      - "Callers with access to a shared tag can retrieve an existing token, but they can't generate a new one."
      - "Include at least one supported identifier: anonymousId, externalId, em, ph, msclkid, idfa, or gaid."
      - "eventTime must be within the last 90 days."
      - "Events must fall within the configured attribution window to be eligible for attribution."
      - "The maximum number of events per batch upload is 1,000."
      - "if any event in a batch has a validation error, the API returns HTTP 400 and doesn't process any events in the batch"
      - "The API removes each field that produced a warning and processes the event without that field."
      - "By default, all events are processed with the consent state set to granted."
      - "use the same UET tagId, eventId, and eventName to support deduplication"
      - "It is required for dynamic remarketing"
      - "Implement ID Sync as a client-side pixel, not a server-side call"
      - "Send ID Sync events to https://c.bing.com/c.gif with the required parameters."
      - "should match the anonymousId sent in CAPI events"
      - "Red3 (required): Microsoft-assigned customer ID in the format BACID_<CID>."
      - "VID (required): Guest user anonymous ID, preferably a GUID."
      - "CAPI supports restate/retract when there is a transactionId."
      - "Current partner integrations"
      - "Real-time event delivery is preferred."
      - "specify msclkid without hyphens (-)"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2offlineconversion
    quotes:
      - "Configure your website code to capture and store the MSCLKID in a cookie."
      - "A common practice is to add a hidden field in the web-to-lead gen form for MSCLKID"
      - "you must wait 2 hours before uploading conversions for that conversion goal"
      - "select Offline uploads"
      - "using HTTPS, HTTP, SFTP, or FTP"
      - "Select File and select Publish to the web."
      - "A maximum of 100,000 rows are allowed for each upload."
      - "If a conversion is uploaded more than 90 days after the last click, it will not be imported."
      - "It can take up to six hours to view uploaded conversion data."
      - "After an ad click you should wait an hour before uploading offline conversions."
      - "If more than one is attempted, the first instance will be used and the others will be ignored."
      - "will still appear as having been uploaded successfully because the format is valid"
      - "we recommend uploading offline conversions daily"
      - "All uploads through the API need to be in Greenwich Mean Time (GMT)."
      - "You must use a period for decimals (as in 12.34), not a comma (as in 12,34)."
      - "Retract: This lets you delete the conversion from the conversion count"
      - "Advertisers using one of the following supported call-tracking providers can import their call conversion data"
      - "No matching click was found using the Microsoft Click ID or hashed PII."
      - "Make sure that the conversion time is after the click time."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_enhancedconversions
    quotes:
      - "For offline conversions, both formatting and hashing the data is mandatory"
      - "If it doesn't contain an msclkid, the file will be rejected."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2howctworks
    quotes:
      - "Restate/retract for online conversions is in pilot."
order: 5
---

| | Conversions API (CAPI) | Offline conversion import |
|---|---|---|
| Sends | Page loads and events from websites, CRMs, apps or stores | Finished sales |
| Matches on | `msclkid`, hashed email or phone, visitor ID, device ID[^1] | `msclkid`, or hashed email or phone[^2] |
| Use it for | Purchases the browser tag misses | Sales closed by phone or in a CRM |
| Timing | Real time preferred[^1] | A file a day[^2] |

## Conversions API

Microsoft recommends running it beside the UET tag, not instead of it.[^1]

1. **Get a token.** Edit the UET tag, select **Save and next**, choose **Use Conversions API** under **Set up tagging**, and select **Copy Token**. For a tag shared with you, you can only fetch a token its owner has already made.[^1]
2. **Send events** as JSON:

```bash
curl -X POST "https://capi.uet.microsoft.com/v1/TAG_ID/events" \
  -H "Authorization: Bearer API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"data":[{
    "eventType": "custom",
    "eventName": "purchase",
    "eventId": "ORDER-1234",
    "eventTime": 1797940800,
    "adStorageConsent": "G",
    "userData": { "msclkid": "dd4afcccb1c94a4cad9544dd7e5006ab" },
    "customData": { "value": 49.90, "currency": "USD", "transactionId": "ORDER-1234" }
  }]}'
```

The sample is built from Microsoft's field list and has not been run. `eventTime` is in seconds, and `userData` needs at least one identifier.[^1]

3. **Read the response,** even when it is 200. An optional field that fails its check, such as a badly hashed email, is dropped with only a warning.[^1]

| Rule[^1] | Value |
|---|---|
| Events per request | 1,000 |
| Event age | 90 days at most, and inside the goal's own window to be credited |
| One invalid event | Rejects the whole batch, unless you send `continueOnValidationError: true` |
| No `adStorageConsent` | Counts as granted |

**Duplicates.** If the tag and the API send the same purchase, use the same tag ID, event name and event ID (`event_id` in the tag, `eventId` here). Keep the ID the same when you retry.[^1]

**ID Sync.** Remarketing from server events needs one more piece: a pixel to `c.bing.com/c.gif` in the browser, at least once per session, that ties your visitor ID to Microsoft's. It takes two required parameters: `Red3`, your customer ID (not the tag ID) written as `BACID_<CID>`, and `VID`, which must equal `anonymousId` in your events.[^1] Without it, conversions can work while audiences stay empty.

Segment, Tealium, HubSpot, Stape and others have ready connectors.[^1] You still supply the tag, token, goals and consent.

## Import offline conversions

1. **Save the click ID.** On landing, copy `msclkid` from the address into a first-party cookie. On the lead form, put it in a hidden field and store it with the lead. Microsoft's [offline article](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2offlineconversion) has scripts for both.[^2]
2. **Create an Offline goal** under [[fact:microsoft-advertising#goals_path]]. Wait two hours before the first upload.[^2]
3. **Upload** under [[fact:microsoft-advertising#offline_path]]: a file by hand, or a schedule that fetches one over HTTPS, HTTP, SFTP or FTP. The API works too.[^2]

A schedule can read a Google Sheet that is published to the web.[^2] Anyone with the link can then open it, so do not use this for customer data.

Each row has the click ID, the goal name, the time of the sale and, if you like, value and currency. Leads without a click ID can be matched on a hashed email or phone, if the goal has [enhanced conversions](doc:microsoft-advertising/setup/enhanced-conversions) on.[^3]

What goes wrong most often:[^2]

- **Too old.** Nothing is imported more than 90 days after the click.
- **Too soon.** Wait an hour after the click. Results take up to six hours to show.
- **Wrong time zone.** A sale dated before its click is not counted. API uploads must be in GMT.
- **False success.** Old click IDs, or IDs from another account, still show as uploaded. They never become conversions, so compare counts.
- **Repeats.** The same click ID, goal and time is imported once.
- **Gaps.** Upload daily; gaps hurt automated bidding.

A file holds up to 100,000 rows. Call-tracking services such as CallTrackingMetrics and Invoca can send phone sales for you.[^2]

## Correct a conversion

After a refund, upload an adjustment: **Restate** changes the value, **Retract** removes the conversion. For an offline sale, repeat the click ID, goal name and time exactly.[^2] For an online one you need the transaction ID that was sent with it;[^1] Microsoft describes this part as a pilot.[^4]
