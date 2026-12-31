---
title: Consent and privacy
summary: "Heap's web SDK has no documented opt-out call, so load its snippet only after the visitor consents. Then redact page text, which Heap records by default, and check where an EU account's files come from."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.heap.io/docs/web
    quotes:
      - 'var n=["init","startTracking","stopTracking","track"'
      - "By default, Heap doesn't capture the contents of input fields, but does capture text from other rendered page elements."
      - "Note that disableTextCapture doesn't work on page titles."
      - "Setting the disableSessionReplay option to true will deactivate session replay for the designated page."
      - "The configuration is loaded from https://cdn.us.heap-api.com and the SDK from https://cdn.eu.heap-api.com."
      - "The tracking tag comes from the domain t.contentsquare.net"
      - "Event messages that are processed to be sent to heap stored in memory stored on localStorage"
      - "they will be retried on subsequent page loads within the same subdomain"
  - url: https://developers.heap.io/docs/api-reference
    quotes:
      - "Use this API to define a function that executes once Heap is fully initialized and operational."
  - url: https://docs.contentsquare.com/en/web/cookies/
    quotes:
      - "13 months minus a day"
      - "_hp5_meta.ENV_ID"
      - "_hp5_let.ENV_ID"
      - "_hp5_event_props.ENV_ID"
  - url: https://developers.heap.io/docs/ignoring-sensitive-data-and-pii
    quotes:
      - "Admins can control the capture of sensitive information that lives on the target text of elements by turning on the Target Text Autocapture toggle"
      - "then the most privacy-conscious setting will win"
      - "The underlying interactions will still be captured (ex. pageview, click) but the sensitive parts will be replaced"
      - "Keep in mind that if there are no values defined for data-heap-redact-attributes, nothing will be redacted."
      - "Note that the id attribute specifically can't be redacted using data-heap-redact-attributes"
      - "you exclude an element from being tracked in its entirety, not just the sensitive part(s)"
      - "Please note that disabling target text entirely might make creating events more difficult."
  - url: https://www.heap.io/sample-cookie-description-for-customers
    quotes:
      - "This may include data like online identifiers (device's IP address, user ID)"
      - "the geographic location (only down to the city-level)"
  - url: https://www.heap.io/platform/security
    quotes:
      - "IP address/geolocation disabling prevents data capture from designated locations or addresses."
  - url: https://www.heap.io/pricing
    quotes:
      - "Region specific storage"
  - url: https://www.heap.io/blog/protecting-user-privacy-when-using-session-replay
    quotes:
      - "June 8, 2023"
      - "there has been a spate of litigation around Session Replay"
      - "Show a clearly visible persistent opt-in banner, splash page, or pop-up"
      - "Heap includes the ability to block or allow session replay capture on specific pages"
  - url: https://developers.heap.io/docs/install-heapjs
    quotes:
      - "Any settings that manage the triggering and loading of the Heap tag on a website will also apply to session replay as the session replay tag is loaded after the primary Heap analytics tag on the page."
order: 5
---

To use Heap with a consent banner, do not load its snippet until the visitor agrees. Heap's current web SDK documents no opt-in or opt-out call,[^2] so your banner or tag manager has to do the holding back.

## Load Heap only after consent

The install snippet does reserve the names `startTracking` and `stopTracking`,[^1] but with no documentation of what they clear or keep, do not build a consent flow on them. Not loading the snippet is the reliable way to respect a refusal: without it, no Heap script runs.

Run the snippet from your consent tool's "accepted" callback, or from a tag manager trigger that requires analytics consent. If someone withdraws consent, stop loading the snippet, reload the page so that the running copy ends, and delete the cookies `_hp5_meta.<ENV_ID>`, `_hp5_let.<ENV_ID>` and `_hp5_event_props.<ENV_ID>`; otherwise they stay for 13 months minus a day.[^3] Clear Heap's entries in `localStorage` too: heap.js 5 queues events there and retries failed ones on later page loads.[^1]

Whether you need consent depends on the law where your visitors are: see [cookie consent](doc:concepts/consent-and-privacy/cookie-consent).

## Redact text on the page

Heap does not capture what people type into fields, but it does capture the text of other elements.[^1] A click on a row in a patient list can send the patient's name. Choose by how much you want to keep:[^4]

| Setting | Effect |
|---|---|
| `data-heap-redact-text` on an element or `<title>` | The event is kept and the text becomes asterisks before it leaves the browser |
| `data-heap-redact-attributes="attr1,attr2"` | The same for the attributes you name. An empty value redacts nothing, and `id` cannot be redacted |
| `heap-ignore` on an element | The element is not tracked at all |
| `disableTextCapture: true` in `heap.load()` | Redacts element text on the whole site |
| **Target Text Autocapture** in [[fact:heap#privacy_path]] | The same control for Admins, without a code change |

If the toggle and the code disagree, the stricter one wins.[^4] Page titles escape `disableTextCapture`, so mark the `<title>` element separately.[^1] Turning text off for the whole site makes [defining events](doc:heap/setup/track-events) harder, since button text is one of the ways to tell elements apart.[^4]

## IP address and location

Heap's sample cookie notice for customers says the data may include IP address and location down to the city.[^5] Heap advertises "IP address/geolocation disabling", but describes it as preventing capture from designated locations or addresses.[^6] That reads as a filter on whose data is recorded, not a switch that drops the IP address from every record. Ask Heap which it is before you promise either in a privacy notice.

## EU accounts

Region-specific storage is listed as a Premier feature.[^7] On an EU account the SDK comes from an EU host, but the configuration file is still loaded from `cdn.us.heap-api.com`,[^1] so every visitor's browser contacts a US-named host. Record that in your assessment if you chose the EU region for data-transfer reasons.

## Session replay

Replay runs on Contentsquare's tag, loaded from `t.contentsquare.net`.[^1] Heap loads that tag after its own, so whatever holds back the Heap snippet holds back replay too.[^9] In 2023 Heap itself warned customers about wiretapping lawsuits over replay and listed a visible opt-in banner among its recommendations.[^8] If you ask for replay consent separately, set `disableSessionReplay: true` in `heap.load()` for visitors who decline it; the option turns replay off for the page.[^1]

To delete what was already collected about a person, see [data history and deletion](doc:heap/admin/data-retention).
