---
title: "Preview and debug"
summary: "Test a workspace on the live site with Tag Assistant, read what it shows, and share or end a session."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/2772421
  - https://developers.google.com/tag-platform/security/guides/consent-debugging
  - https://www.analyticsmania.com/post/google-tag-manager-debug-mode/
  - https://support.google.com/tagmanager/answer/6107056
  - https://support.google.com/tagmanager/answer/10039345
  - https://support.google.com/tagmanager/answer/7182738
  - https://developers.google.com/tag-platform/tag-manager/server-side/debug
  - https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/
order: 8
---

Preview loads your unpublished workspace on the real site, for your browser only. Tag Assistant shows every event, tag, variable and data layer change.

## Start

1. Install the **Tag Assistant** Chrome extension. It is optional, but without it you cannot debug iframes or several tabs.
2. In GTM click **Preview**.
3. Enter the page address. Clear **Include debug signal in the URL** if the site breaks on unknown parameters.
4. Click **Connect**. The site opens in another tab or window and shows a "Connected" badge.
5. Use the site, then return to the Tag Assistant tab.

After changing something in GTM, click Preview again. A running session keeps the old draft.

## Read it

The left column lists events in order. Select the one you care about **first**; everything on the right describes that moment. "Summary" describes the whole page, not one event, so do not use it to find out why a tag did or did not fire.

Google has no full description of this screen. The tab names below come from Analytics Mania's guide, updated in January 2026; the Consent tab is also in Google's documentation.

| Tab | Shows |
|---|---|
| Tags | Fired and not fired. Open a tag to see each trigger condition with a tick or a cross, and the values it sent |
| Variables | Every variable's value at this event |
| Data Layer | This push, and the merged state after it |
| Consent | The default and any update |
| Errors | Templates that failed |

The header lists every Google ID found, such as `G-XXXXXXX`. Click one to see the hits it sent.

"Fired" means GTM ran the tag. Whether the vendor accepted the data is a separate question. Check the Network tab or the vendor's own debug view as well.

## Keep test data out

Tags run for real in preview and send data to the live accounts, unless you set "Only fire this tag in published containers". The Debug Mode built-in variable is `true` in preview, so you can use it to switch IDs or add a blocking trigger. Use test orders for purchases.

## Share and stop

- In Tag Assistant, **More Actions → Share** creates a link for a colleague. Anyone with the link sees your draft.
- Any version can be previewed or shared from **Versions → More Actions**.
- End with the X in Tag Assistant, then **Stop debugging**. Until you do, your browser keeps the draft, which explains "it works for me but for nobody else".

## It will not connect

| Cause | Fix |
|---|---|
| Wrong container, or no container on that page | Compare the ID in the page source |
| Ad blocker, privacy browser or VPN | Turn it off for the site |
| Consent banner holds GTM back | Accept it, then click Retry |
| Several redirects | Enter the final address |
| Content Security Policy | [Allow preview's hosts](doc:google-tag-manager/setup/content-security-policy) |
| Cloudflare Rocket Loader | Turn it off |
| AMP page | Not supported |

Server containers have their own preview, described in [server containers](doc:google-tag-manager/use/server-containers).
