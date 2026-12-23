---
title: Consent
summary: For EU and UK visitors the Outbrain pixel records conversions only after a positive signal from an IAB TCF consent tool that lists Outbrain (vendor 164) or from Google Consent Mode.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.outbrain.com/help/advertisers/onboarding-an-iab-compliant-cmp-for-advertisers/
    quotes:
      - "the Outbrain pixel will not collect conversion data or set cookies on devices of users who have denied or not explicitly provided consent"
      - "IAB global vendor ID for Outbrain UK is 164"
      - "Outbrain must receive consent for all eleven data collection purposes"
      - "you must ensure those pages feature a prominently displayed cookie banner"
      - "IAB's TCF standard v2.2 consent signal"
      - "Outbrain relies on properly updated values of the Google Tag entries to define the user's consent status."
      - "CCPA Compliance Framework"
      - "GPP protocol that aims to provide a unified approach"
      - "Ensure that the Outbrain pixel code is loaded only after the user provides explicit consent"
      - "Codeless features of the Outbrain pixel will not work without the user consent"
      - "include additional code on your webpage to pass the consent signal to the iFrame"
      - "can automatically read consent from the DoubleClick iFrame"
      - "you can explore alternative pixel implementation methods"
  - url: https://vendor-list.consensu.org/v3/vendor-list.json
    quotes:
      - "\"name\":\"Outbrain UK Limited\""
      - "\"id\":132,\"name\":\"Teads France SAS\""
  - url: https://amplify.outbrain.com/cp/obtp.js
    quotes:
      - "[\"ad_storage\",\"ad_user_data\"]"
      - "NotDisclosedAfterCutoff"
      - "return Ue.zone===i.EuZone1&&Se.hasConsentSignal()"
      - "&&\"1\"===t[t.length-1]"
      - "new Date(\"2026-03-01\")"
      - "new Set([D.DecodeFailed,D.NotDisclosedAfterCutoff])"
  - url: https://iabeurope.eu/transparency-consent-framework/
    quotes:
      - "making the 'Disclosed Vendors' section a mandatory section of the TC string"
      - "TCF participants have until 28 February 2026 to adopt TCF v2.3"
order: 4
---

The Outbrain pixel checks consent itself. For EU and UK visitors it sets no cookies and records no conversion without a positive signal.[^1] With an unsupported banner, expect to lose conversions from those countries, even from people who clicked accept.

The script has one fallback. In one of its two European zones, if it finds no consent tool, it accepts a click ID that ends in `-1`.[^3] We did not find this in Outbrain's help, and it means a few recorded conversions do not prove that your banner works.

## Signals it reads

| Where the visitor is | Signals[^1] |
|---|---|
| EU and UK | An IAB Transparency and Consent Framework (TCF) string, or Google Consent Mode |
| Elsewhere | Also the US privacy (CCPA) framework and the IAB's Global Privacy Platform |

## With a TCF consent tool

1. Add **Outbrain UK Limited**, vendor ID [[fact:outbrain#tcf_vendor_id]], to the tool's vendor list. Teads France SAS is a different vendor, number 132, so listing Teads does not cover Outbrain.[^2]
2. Ask for all eleven TCF purposes. Outbrain says it must have every one to track conversions.[^1]
3. Show the banner on every landing page your campaigns use.[^1]
4. Check that the tool produces TCF v2.3 strings. That version became compulsory after February 28, 2026, and it makes the list of vendors shown to the visitor a required part of the string.[^4]

Outbrain's help still says v2.2,[^1] but its script already uses the new list. The copy we read on December 22, 2026 rejects a string created since March 1, 2026 if its list leaves out vendor 164.[^3]

## With Google Consent Mode

The pixel needs the updated values, not the defaults.[^1] Its script looks for an update to both `ad_storage` and `ad_user_data`.[^3] A banner that updates only `ad_storage` does not pass that check. The [Consent Mode](doc:concepts/consent-and-privacy/consent-mode-v2) page shows how to inspect what is sent.

## Load the pixel after consent

Outbrain asks you to load the pixel only once the visitor has agreed, even though it also checks for itself.[^1] Hold the tag back in your tag manager or consent tool, as described in [tracking before consent](doc:concepts/consent-and-privacy/tracking-without-consent).

If the pixel runs inside an iframe, your page has to pass the consent signal into it. Only the DoubleClick iframe is read automatically. In the EU and UK, [codeless conversions](doc:outbrain/setup/track-events) need consent as well.[^1]

## Without a supported signal

Outbrain suggests [server-to-server conversions or file imports](doc:outbrain/setup/server-side) for sites that cannot send a signal.[^1] That gets around the pixel's check, not the law. You still need a legal basis to store the click ID and send it to Outbrain.
