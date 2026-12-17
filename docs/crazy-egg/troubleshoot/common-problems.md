---
title: Common problems
summary: Why Crazy Egg reports stay empty, recordings will not play, staff visits fill the allowance or recordings run out, and what to do about each.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.crazyegg.com/knowledge-base/how-to-manually-install-crazy-egg/
  - https://support.crazyegg.com/knowledge-base/google-tag-manager-installation-guide/
  - https://support.crazyegg.com/knowledge-base/troubleshooting-content-security-policy-csp/
  - https://support.crazyegg.com/knowledge-base/qa-my-recordings-are-showing-a-playback-blocked-message/
  - https://support.crazyegg.com/knowledge-base/how-to-block-ip-addresses-in-crazy-egg/
  - https://support.crazyegg.com/knowledge-base/setting-up-recordings-and-page-targeting/
order: 1
---

## Heatmap reports or recordings stay empty

| Cause | Fix |
|---|---|
| Script missing from the page or template | View page source and look for `script.crazyegg.com`. Add it before `</head>` on every page |
| Google Tag Manager tag in a different container, or not published | Compare the `GTM-` ID in page source with the container you edited; publish |
| Content Security Policy blocks it | Look for CSP errors in the console and add `*.crazyegg.com` and `blob:` as in [Install](doc:crazy-egg/setup/install#content-security-policy) |
| Recordings not switched on for that domain | Enable them in [[fact:crazy-egg#recordings_settings_path]] → **Settings** for the domain |
| Page targeting or JavaScript trigger never matches | Check the targeting rule; with the JavaScript trigger, make sure `CE2.startRecording` runs after the script |

## "Playback Blocked" when watching a recording

The problem is on the viewer's side, not the site's:

- A firewall blocks Crazy Egg's playback proxy. Ask Crazy Egg support for the addresses to allow.
- An ad blocker interferes. Allow Crazy Egg's domains, or try a private window or a browser without the blocker; turning the blocker off for one page may not be enough.
- The browser has service workers turned off, often by company policy. Ask IT to allow them.

Trying from another computer or network quickly shows whether it is local.

## Recordings run out early

Starter includes 50 recordings a month and Enterprise 10,000. Lower the [sampling rate](doc:crazy-egg/setup/recordings#sampling), target recordings at the pages you are studying, and block your team's IP addresses in **Options → Advanced Tracking**.

## Sensitive text visible in a replay

Only inputs, text areas and editable content are masked by default. Mask the element by CSS selector, or skip the page; see [Masking](doc:crazy-egg/setup/masking). Recordings already captured must be [deleted](doc:crazy-egg/admin/delete-data).
