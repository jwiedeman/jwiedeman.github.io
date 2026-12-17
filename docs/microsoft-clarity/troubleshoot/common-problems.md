---
title: Common problems
summary: Why Clarity shows no data, one-page sessions, unstyled recordings, blank areas or another site's data, with the cause and fix for each.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-installation
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-settings
  - https://learn.microsoft.com/en-us/clarity/session-recordings/troubleshooting-recordings
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-csp
  - https://learn.microsoft.com/en-us/clarity/faq
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-without-cookie-consent
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/ip-exclusion
order: 1
---

## Dashboard is empty

| Cause | Fix |
|---|---|
| No requests to `clarity.ms/collect` in the Network tab | The tag is missing or was pasted through a text editor that altered it. Copy it again from **Settings → Setup** |
| CSP errors in the console | Allow `https://*.clarity.ms` and `https://c.bing.com`, as in [Install](doc:microsoft-clarity/setup/install#3-content-security-policy) |
| Signed in with a different provider than the one that owns the project | Sign in the original way |
| Your IP is blocked in the project | The console says data is not being collected. Test from another network |
| No visitors yet | Visit the site and wait 30 minutes; the dashboard can take a few hours |
| A site redesign or new theme removed the tag | Check the template still has it |

## Every page view is a separate session

Visitors in [[fact:microsoft-clarity#consent_regions]] have not given consent, or your site never tells Clarity they did. Without a consent signal Clarity runs without cookies. Send [`consentv2`](doc:microsoft-clarity/setup/consent) after the visitor accepts. If it happens for everyone, check that **Cookies** is on in **Settings → Setup**.

## Another site's data appears

The tag on the page belongs to a different project. Compare the ID in the `src` of the tag on your page with the code in **Settings → Setup → Install manually** and replace it if they differ.

## Recordings have no styling

Clarity fetches your CSS and fonts separately and caches them. It cannot reach files that are on `localhost`, an intranet or behind a login, that block by country, IP or referrer, that are temporary, or that are served with the wrong content type. Make styles public, and allow requests whose `User-Agent` is `Clarity-Bot`.

## Blank or grey areas

Third-party iframes and `<canvas>` are not captured. Images and video turn grey while the visitor is idle and recover when they act again.

## Heatmap from a recording shows no clicks

Opening a heatmap from a recording adds two hidden filters: that recording's URL and device type. Remove them to see all clicks.

## Bot-like sessions despite bot detection

Bot detection is on by default but cannot catch every bot. Filter by country, device or engagement to spot them.

## Team member cannot see the project

Check they are listed in **Settings → Team**, that they accepted the invitation, and that they sign in with the same email and provider.
