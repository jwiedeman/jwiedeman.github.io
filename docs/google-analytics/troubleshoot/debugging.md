---
title: Debugging
summary: Find where an event is lost by checking four places in order, the browser, Tag Assistant, DebugView and reports. The first one that fails tells you the cause.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/7201382
  - https://support.google.com/analytics/answer/9271392
  - https://support.google.com/analytics/answer/14681508
  - https://support.google.com/analytics/answer/11198161
  - url: https://developers.google.com/tag-platform/gtagjs/install
    quotes:
      - "Filter for requests to google-analytics.com or analytics.google.com"
      - "Click Add domain."
      - "tag coverage summary for an overview of your site's tagging status"
  - https://developers.google.com/tag-platform/gtagjs/reference
  - url: https://developers.cloudflare.com/zaraz/advanced/google-consent-mode
    quotes:
      - "setting the value to G111 means the user has granted consent for both Marketing and Analytics"
  - url: https://developers.google.com/tag-platform/security/concepts/consent-mode?hl=en
    quotes:
      - "when the user doesn't consent, no data is transferred to Google at all"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot
    quotes:
      - "google-analytics.com/g/collect or analytics.google.com/g/collect"
      - "DebugView: Events appear within seconds."
      - "Realtime reports: Data appears within minutes."
      - "Standard reports: Allow 24-48 hours for full data processing and reporting."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting
    quotes:
      - "Developer Traffic filters exclude events where debug_mode or debug_event is set."
order: 1
---

Use a private window with no ad blocker, and accept the consent banner. Then work down this list.

## 1. Does the browser send it?

1. Open developer tools (F12), then the **Network** tab. Tick **Preserve log**.
2. Type `collect` in the filter box and reload.
3. Look for requests to `google-analytics.com` or `analytics.google.com` whose path ends in `/g/collect`.[^9]

Click one and read its address and payload:

| Field | Meaning |
|---|---|
| `tid` | Measurement ID. Must be yours |
| `en` | Event name |
| `cid` | Visitor ID |
| `ep.` and `epn.` | Your text and number parameters |
| `dl` | Page address |
| `gcs` | Consent state. `G100` is all denied, `G111` is granted |

Google can change these names without notice, so treat them as a guide. The consent values come from Cloudflare's documentation, not Google's.[^7] Several events may share one request; they are then listed in the request body.

**Nothing there?** Type `gtag` in the console. "Not defined" means the tag is not on the page. If it is defined, look for blocked requests: an ad blocker, a [Content Security Policy](doc:google-analytics/setup/install#content-security-policy), or a consent tool holding the tag back. With basic consent mode, a visitor who refuses sends Google nothing at all.[^8]

## 2. Does Tag Assistant see it?

Go to [tagassistant.google.com](https://tagassistant.google.com), click **Add domain** and enter your address.[^5] It lists every Google tag, the events in order, and the consent state for each. It also finds a second copy of the tag, which is easy to miss in the Network tab.

## 3. Does GA4 receive it?

Leave Tag Assistant connected, which turns on debug mode for your browser only. Open [[fact:google-analytics#debugview_path]]. Events appear within seconds.[^9] Click one to see its parameters.

To switch on debug mode for a single event in code:

```javascript
gtag('event', 'book_demo_click', { debug_mode: true });
```

Remove it afterwards. `debug_mode: false` does **not** turn it off; the parameter must be absent.

**Empty DebugView?** Check that the right property is open, pick your device at the top, and check that analytics consent was granted. Without consent, events do not show here.

## 4. Does it reach reports?

Realtime takes minutes. Standard reports take [[fact:google-analytics#processing_time]].[^9] If an event is in DebugView but not in reports two days later:

- A [data filter](doc:google-analytics/setup/filter-traffic) removes your traffic. Developer and internal filters both do this to testers.[^10]
- The parameter is not [registered](doc:google-analytics/setup/custom-dimensions).
- A report filter or comparison is on.

## Ongoing checks

**Tag Diagnostics**, in the stream's Google tag settings, reports untagged pages and tags that stop working. Add a check of your own as well: compare yesterday's GA4 orders with your shop's, and raise an alarm when the ratio changes suddenly.
