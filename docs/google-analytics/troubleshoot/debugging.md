---
title: Debugging
summary: Find where an event is lost by checking four places in order, the browser, Tag Assistant, DebugView and reports. The first one that fails tells you the cause.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/7201382
    quotes:
      - "To enable debug mode for your personal device, use the Google Tag Assistant through tagassistant.google.com or preview mode."
      - "gtag('event', 'xyz', { 'debug_mode':true });"
      - "setting the parameter to false doesn't disable debug mode"
      - "if you've implemented consent mode and users have not given consent for Analytics cookies"
      - "go to Admin, then under Data display, click DebugView"
      - "The device-selector menu is in the upper left of the report, labeled DEBUG DEVICE."
      - "Click an event to see a list of associated parameters."
  - url: https://docs.metarouter.io/docs/google-analytics-4-collect
    quotes:
      - "tid Required String: Tracking/Measurement ID"
      - "cid Required String: Client ID"
      - "dl String: Page URL (document location)"
      - "en Required String: Event name"
      - "ep.debug_mode=true"
  - url: https://support.google.com/analytics/answer/14681508
    quotes:
      - "Open the Google tag settings."
      - "in the \"Tag quality\" section, select View diagnostics"
      - "Untagged landing pages may impact the performance of your measurement."
      - "This diagnostic appears when landing pages for ad creatives and Performance Max campaigns are untagged."
      - "if the Google tag was previously detected but hasn't been detected in the last 48 hours"
      - "blocking these resources may prevent your Google tag from loading or sending measurement data"
  - url: https://support.google.com/analytics/answer/11198161
    quotes:
      - "Data processing can take 24-48 hours. During that time, data in your reports may change."
  - url: https://developers.google.com/tag-platform/gtagjs/install
    quotes:
      - "Filter for requests to google-analytics.com or analytics.google.com"
      - "Click Add domain."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/event-parameters?client_type=gtag
    quotes:
      - "Without this registration, the parameter data is collected but isn't available for reporting."
  - url: https://developers.cloudflare.com/zaraz/advanced/google-consent-mode
    quotes:
      - "setting the value to G111 means the user has granted consent for both Marketing and Analytics"
      - "1 indicates consent, 0 indicates no consent"
  - url: https://developers.google.com/tag-platform/security/concepts/consent-mode?hl=en
    quotes:
      - "when the user doesn't consent, no data is transferred to Google at all"
      - "The gcs parameter is used to transmit the ad_storage and analytics_storage parameters"
      - "These fields may be subject to change as these services evolve."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot
    quotes:
      - "google-analytics.com/g/collect or analytics.google.com/g/collect"
      - "It shows you which tags are firing and the data being passed."
      - "A 200 OK or 204 No Content status code indicates a successful transmission."
      - "Some browser extensions can block Google Analytics scripts from running."
      - "Browser or server-side caching might serve older page versions without the tag."
      - "DebugView: Events appear within seconds."
      - "Realtime reports: Data appears within minutes."
      - "Standard reports: Allow 24-48 hours for full data processing and reporting."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting
    quotes:
      - "Developer Traffic filters exclude events where debug_mode or debug_event is set."
      - "Internal Traffic filters exclude events whose traffic_type parameter matches the filter's value."
  - url: https://developers.google.com/tag-platform/security/guides/consent-debugging
    quotes:
      - "Tag Assistant helps check the default consent state, consent updates after user interaction, tag behavior based on consent"
order: 1
---

Use a private window with no ad blocker, since blockers can stop the tag,[^9] and accept the consent banner. Then work down this list.

## 1. Does the browser send it?

1. Open developer tools (F12), then the **Network** tab. Tick **Preserve log**.
2. Type `collect` in the filter box and reload.
3. Look for requests to `google-analytics.com` or `analytics.google.com` whose path ends in `/g/collect`. Status 200 or 204 means it was sent.[^9]

Click one and read its address and payload. Google does not document most of these names. They come from the reference of MetaRouter, a vendor that sends the same requests:[^2]

| Field | Meaning |
|---|---|
| `tid` | Measurement ID. Must be yours |
| `en` | Event name |
| `cid` | Visitor ID |
| `ep.` and a name | One of your event parameters |
| `dl` | Page address |

`gcs` holds the consent state, and Google says its format can change.[^8] Cloudflare's documentation gives the values: `G1`, then one digit for advertising and one for analytics. `G100` is all denied, `G111` is all granted.[^7]

**Nothing there?** Search the Network tab for `googletagmanager.com`.

- **No such request:** the tag is not on the page. A cache may be serving an old copy.[^9]
- **The request is blocked:** an ad blocker, or a [Content Security Policy](doc:google-analytics/setup/install#content-security-policy).[^3]
- **It appears only after consent:** that is basic consent mode, where a visitor who refuses sends Google nothing at all.[^8]

## 2. Does Tag Assistant see it?

Go to [tagassistant.google.com](https://tagassistant.google.com), click **Add domain** and enter your address.[^5] It shows which tags fire and the data they send,[^9] which makes a second copy easy to spot. It also shows the default consent, any later change, and how each tag reacted.[^11]

## 3. Does GA4 receive it?

Leave Tag Assistant connected, which turns on debug mode for your device only. Open [[fact:google-analytics#debugview_path]].[^1] Events appear within seconds.[^9] Click one to see its parameters.

To switch on debug mode for a single event in code:

```javascript
gtag('event', 'book_demo_click', { debug_mode: true });
```

Remove it afterwards. `debug_mode: false` does **not** turn it off; the parameter must be absent.[^1]

**Empty DebugView?** Check that the right property is open, pick your device under **Debug device** at the top left, and check that analytics consent was granted. Without consent, events do not show here.[^1]

## 4. Does it reach reports?

Realtime takes minutes.[^9] Standard reports take [[fact:google-analytics#processing_time]].[^4] If an event is in DebugView but not in reports two days later:

- A [data filter](doc:google-analytics/setup/filter-traffic) removes your traffic. Developer and internal filters both do this to testers.[^10]
- The parameter is not [registered](doc:google-analytics/setup/custom-dimensions).[^6]
- A report filter or comparison is on.

### An event arrived without its parameter

Suppose `generate_lead` appears in DebugView, but the report shows `(not set)` for `form_id`. Keep the event name, test form and property fixed while checking each stage.

| Last place you saw the value | Next check |
|---|---|
| Site's form handler | In [Tag Manager Preview](doc:google-tag-manager/use/preview#trace-one-missing-lead), select the lead event and check the variable at that moment. |
| Tag Manager | Inspect the outgoing request for the right destination and parameter name. |
| DebugView | Check the [custom dimension](doc:google-analytics/setup/custom-dimensions) uses event scope and the exact key `form_id`. Compare the event date with the registration date. |
| A different event | Check whether the site sends the parameter with `generate_lead` itself. |

## Ongoing checks

**Tag Diagnostics** reports ad landing pages without a tag, and a tag that worked before but has not been detected for 48 hours. Open the stream's Google tag settings, then **Tag quality → View diagnostics**.[^3]

Add a check of your own as well: compare yesterday's GA4 orders with your shop's, and raise an alarm when the ratio changes suddenly.
