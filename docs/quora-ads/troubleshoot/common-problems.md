---
title: Common problems
summary: The Quora Pixel and Conversion API faults people meet most, from Inactive pixels to conversions that never reach Ads Manager, with cause and fix.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.quora.com/advertising/setup-guide
    quotes:
      - "If a pixel reads Inactive, trigger a test conversion, wait about two minutes, and check again"
      - "Events sharing an event_id are counted once"
      - "look for a &v={value} parameter on the request"
      - "the profile needs English enabled under Settings → Languages"
      - "Ads Manager is created from a personal Quora profile"
  - url: https://business.quora.com/resources/quora-pixel-explained
    quotes:
      - "Standard and Custom conversion events will not be recorded without the Base Pixel"
      - "Changing the codes will prevent conversions from being recorded on your Ads Manager"
      - "Do not install Event Pixels on your landing page"
      - "If you have a conversion event on a different domain, ensure the Base Pixel is installed across domains"
  - url: https://a.quora.com/qevents.js
    quotes:
      - 'throw new Error("Quora Pixel Error: The third argument passed to qp is invalid.")'
      - 'throw new Error("Quora Pixel Error: Base pixel code is not installed properly.")'
      - 'throw new Error("Quora Pixel Error: The second argument passed to qp is invalid.")'
  - url: https://github.com/quora/quora-capi-tag/blob/main/README.md
    quotes:
      - "Conversions sent without a qclid are accepted by the API but cannot be attributed to an ad click"
  - url: https://github.com/segmentio/action-destinations/blob/main/packages/destination-actions/src/destinations/quora/trackConversion/utils.ts
    quotes:
      - "endpoint returns HTTP 200 even when the event is rejected, surfacing the failure in the body"
  - url: https://business.quora.com/advertising/what-works
    quotes:
      - "Target CPA works best once an ad set is reaching about 20 conversions a week. Below that, delivery can be very low"
      - "If you're not there yet, stay on CPC"
  - url: https://business.quora.com/marketing-advertising-resources/quora-pixel-setup-conversion-tracking
    quotes:
      - "you need the pixel to run conversion-optimized campaigns"
order: 1
---

## The pixel shows Inactive

Trigger the event yourself, wait about two minutes and check again.[^1] If it is still inactive:

| Cause | Fix |
|---|---|
| Base Pixel missing from the page | Put it on every page. No event is recorded without it[^2] |
| Code was edited | Copy it again and paste it unchanged[^2] |
| The conversion is on another domain | Install the Base Pixel there too[^2] |
| Content Security Policy blocks it | [Allow Quora's two hosts](doc:quora-ads/setup/install#content-security-policy) |
| Consent tool or ad blocker | Accept cookies and test in a clean browser profile |

## The console shows "Quora Pixel Error"

The script reports setup mistakes by throwing errors:[^3]

| Message | Meaning |
|---|---|
| Base pixel code is not installed properly | An event ran with no pixel set up, often because `init` failed first |
| The second argument passed to qp is invalid | The pixel ID or event name is missing or is not text |
| The third argument passed to qp is invalid | The email, hash or value has the wrong form. An empty email [stops the whole pixel](doc:quora-ads/setup/consent#advanced-match) |

## API conversions are accepted but never appear on an ad

Check for a missing `qclid` first. The API takes the event but cannot credit it.[^4] With server-side Google Tag Manager, the usual reason is that the [click ID cookie does not reach the tagging server](doc:quora-ads/setup/server-side#server-side-google-tag-manager).

Then read the response body and not only the status code. According to the source of Segment's integration, a rejected event also returns HTTP 200.[^5]

## Conversions are counted twice

The pixel and the API both send the conversion without the same `event_id`. Quora merges only events that share one;[^1] see [deduplication](doc:quora-ads/setup/server-side#deduplication).

## Conversions look too high

An Event Pixel is probably on a page people see before converting. Quora says to keep Event Pixels off landing pages,[^2] and `Generic` in particular is easy to mistake for a page view tag.

## Conversion bidding is unavailable, or ads stop delivering

Conversion bidding needs the pixel.[^7] Target CPA also needs volume, about [[fact:quora-ads#conversion_bidding_minimum]]. Below that, delivery can nearly stop, and Quora's advice is to stay on click bidding until you get there.[^6]

## Ads Manager will not open

Check that you are signed in with the personal profile that was added to the account, and that it has English enabled under **Settings → Languages**, which Quora requires of the profile that creates an account.[^1] If another user removed you, ask a remaining user to add you back.

## Conversion value missing

Filter the browser's network tab for `q.quora.com`. The request should contain `&v=` with your amount.[^1] If it does not, the value is not in the [track call](doc:quora-ads/setup/track-events#add-an-event-pixel).
