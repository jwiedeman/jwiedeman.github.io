---
title: Privacy and consent
summary: Fathom sets no cookies and uses daily-salted, site-specific hashes, but it does process IP addresses and user agents on your behalf; decide on consent with that in mind, ignore Do Not Track unless you opt in, and exclude your own visits.
status: reviewed
checked: 2026-12-16
sources:
  - https://usefathom.com/docs/troubleshooting/cookies
  - https://usefathom.com/docs/troubleshooting/hashes-salts
  - https://usefathom.com/docs/script/script-advanced
  - https://usefathom.com/docs/script/exclude-visits
  - https://usefathom.com/docs/start/policy
  - https://usefathom.com/docs/script/eu-isolation
order: 3
---

## What Fathom says it does

Fathom sets no cookies and uses no similar browser storage for analytics. It processes the visitor's IP address and user agent as personal data, on your behalf under its data processing agreement, to build a visitor signature hashed with a site-specific, daily-rotating salt. Fathom says it has a lawful basis for this processing, runs privacy risk assessments for significant changes, and since a DDoS attack keeps basic, heavily redacted IP access logs.

Fathom's documents are careful to say they are not legal advice. Unlike some competitors, Fathom does not describe the data as anonymous: its own guide notes that hashes can be attacked by guessing inputs and that protection comes from the whole design. Whether you can run it without consent where you operate is your decision.

## Transfers outside the EU

EU, UK and EEA visitors are processed in the EU by default. Others are processed in the US, and Fathom points to the EU–US Data Privacy Framework for transfers. The `cdn-eu.usefathom.com` script sends everyone through the EU.

## Do Not Track

Ignored by default. Add `data-honor-dnt="true"` to the script tag to skip visitors whose browser sends it. Fathom's view is that DNT is deprecated; honoring it is still a simple gesture if your policy promises it.

## Your privacy notice

Fathom publishes a sample paragraph describing its processing, to adapt rather than copy. It names Fathom, the absence of tracking cookies, the brief processing of IP address and user agent, and links to Fathom's data processing agreement.

## Exclude your own visits

| Method | How |
|---|---|
| By IP or range | **Settings → your site → Firewall**, add the address or block |
| One browser | In the browser console on your site, run `fathom.blockTrackingForMe();` (undo with `fathom.enableTrackingForMe();`). The choice is stored in local storage until cleared |

Local and staging environments are tracked too unless you block them.

## Consent tools

Fathom sets nothing to consent to on the device, so you may choose to load it outside your banner. If your consent tool auto-blocks scripts, check that it is not holding back Fathom; Fathom has a troubleshooting page for Cookiebot.
