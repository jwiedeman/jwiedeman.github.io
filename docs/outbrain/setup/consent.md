---
title: Consent
summary: For EU and UK visitors the Outbrain pixel records conversions only if an IAB TCF v2.2 consent tool lists Outbrain (vendor 164) with all purposes granted, or Google Consent Mode grants it; elsewhere it reads US privacy signals and GPP.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.outbrain.com/help/advertisers/onboarding-an-iab-compliant-cmp-for-advertisers/
  - https://www.outbrain.com/help/advertisers/how-does-outbrains-pixel-track-conversions/
  - https://www.outbrain.com/privacy/cookies/
  - https://vendor-list.consensu.org/v3/vendor-list.json
order: 4
---

Unlike most ad pixels, the Outbrain pixel checks consent itself. For EU and UK visitors it sets no cookies and records no conversion unless it reads a positive consent signal. Without a supported consent tool, Outbrain conversions from those countries are zero.

## Signals it reads

| Region | Signals |
|---|---|
| EU and UK | IAB TCF v2.2 string from a registered consent tool; Google Consent Mode values |
| Elsewhere | Additionally the US privacy (CCPA) framework and the IAB Global Privacy Platform (GPP) |

## Set it up with a TCF consent tool

1. Use a consent tool registered with IAB Europe.
2. Add **Outbrain UK Limited**, vendor ID [[fact:outbrain#tcf_vendor_id]], to its vendor list. In the current Global Vendor List, Teads France SAS is a separate vendor (132); adding Teads does not cover Outbrain.
3. Outbrain needs consent for **all eleven** TCF purposes to track conversions. A visitor who accepts only some purposes is not tracked.
4. Show the banner on every landing page used by Outbrain campaigns.

## Google Consent Mode

If your site uses Consent Mode, the pixel follows its values as updated by your banner. Keep the update call working; a page that leaves consent at its default "denied" sends nothing to Outbrain.

## Still load the pixel?

Outbrain's help does not ask you to hold the pixel back; it says the pixel validates consent itself. If your legal advice is to block all ad scripts until consent, gating the Outbrain tag on consent as well is consistent with that and loses nothing.
