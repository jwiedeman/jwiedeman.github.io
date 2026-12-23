---
title: "Preview and debug"
summary: "Test a workspace on the live site with Tag Assistant, read what it shows, and share or end a session."
status: reviewed
checked: 2026-12-16
sources:
  - url: https://www.analyticsmania.com/post/google-tag-manager-debug-mode/
    quotes:
      - "While the extension is not required, it is recommended."
      - "you will be able to debug multiple tabs at the same time"
      - "click the Preview button in the top right corner of your GTM interface"
      - "you must refresh the preview mode"
      - "Always select the event in the event stream first and only then click the tag to debug."
      - "The green checkbox indicates that the condition was met. Otherwise, a red X appears."
      - "Displays detailed information about variables in the selected event"
      - "what the data layer looks like after the message transaction is complete"
      - "This tab displays if a GTM Tag Template failed to fire due to an error."
      - "you will see what kind of requests were sent to that platform"
      - "in the top right corner, click three dots > Share"
      - "you must select the GTM container in the dropdown"
      - "the best way is to click the Finish in the Preview mode's badge"
      - "you will need to enable the preview mode on both domains"
  - url: https://www.analyticsmania.com/post/how-to-debug-iframe-with-google-tag-manager-preview-mode/
    quotes:
      - "you should install the Google Tag Assistant Chrome Extension"
      - "Also, it will help with iFrame debugging."
  - url: https://developers.google.com/tag-platform/gtagjs
    quotes:
      - "Enter the URL of the website you want to debug"
      - "Click Connect."
  - url: https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/
    quotes:
      - "it adds a gtm_debug=x parameter to the URL"
      - "some websites do not support custom URL parameters"
      - "So do not forget to double-check whether the container is right."
      - "make sure you have the feature called Rocket Loader disabled"
      - "Click \"Agree\" in your cookie consent bar and see if that helps."
      - "disable the main security feature of Brave browser called Shields"
      - "If you suspect your VPN is the cause, try temporarily disabling it"
      - "If your website has a Content Security Policy, it might block GTM's preview mode."
      - "you must go to Admin > Environments > Choose the environment that you want to preview"
      - "Browser extensions: Test in an Incognito/Private window. If it works, disable extensions one by one to find the culprit."
  - url: https://developers.google.com/tag-platform/security/guides/consent-debugging
    quotes:
      - "Consent tab and check the On-page Default column."
      - "Consent tab and check the On-page Update column."
      - "Tag Manager container may be blocked from loading"
  - url: https://www.analyticsmania.com/post/google-tag-manager-debugging-tips/
    quotes:
      - "this does not mean that the data was sent to another tool"
  - url: https://www.analyticsmania.com/post/tag-in-google-tag-manager-is-not-firing/
    quotes:
      - "If this option is enabled, the tag will not fire in the preview and debug mode."
      - "see the checkbox \"Only fire this tag in published containers.\""
  - url: https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
    quotes:
      - "The Debug Mode variable returns true if the user is viewing the container in Preview mode, and false if not."
  - url: https://www.simoahava.com/analytics/new-preview-mode-google-tag-manager/
    quotes:
      - "choose the version whose preview you want to share, and then click the Share Preview link in the overflow menu"
      - "Share this URL with someone else and they'll be able to establish Tag Assistant's preview mode"
      - "you can choose whether to keep the domain enabled for debugging or not"
      - "It's no longer to possible to preview a container that doesn't have a published version."
  - url: https://support.google.com/tagmanager/answer/6107056
order: 8
---

Preview loads your unpublished workspace on the real site, for your browser only. Tag Assistant shows every event, tag, variable and data layer change.[^1]

## Start

1. Install the **Tag Assistant** Chrome extension. It is optional, but it lets you debug several tabs at once[^1] and helps with iframes.[^2]
2. In GTM click **Preview**, at the top right.[^1]
3. Enter the page address. Clear the debug signal option if the site breaks on unknown parameters: preview adds `gtm_debug=x` to the address.[^4]
4. Click **Connect**.[^3] The site opens in another tab or window with a badge in the corner.
5. Use the site, then return to the Tag Assistant tab.

After changing something in GTM, click Preview again. A running session keeps the old draft.[^1]

If a journey crosses two domains with the same container, start preview on each of them and keep both enabled.[^1]

## Read it

The left column lists events in order. Select the one you care about **first**. Everything on the right describes that moment. "Summary" describes the whole page, not one event, so do not use it to find out why a tag did or did not fire.[^1]

The tab names below come from Analytics Mania's guide.[^1] The Consent tab is also in Google's documentation.[^5]

| Tab | Shows |
|---|---|
| Tags | Fired and not fired. Open a tag to see each trigger condition with a tick or a cross, and the values it sent |
| Variables | Every variable's value at this event |
| Data Layer | This push, and the merged state after it |
| Consent | The default and any update |
| Errors | Templates that failed |

The header lists every Google ID found, such as `G-XXXXXXX`. Click one to see the hits it sent.[^1]

"Fired" means GTM ran the tag. Whether the vendor received the data is a separate question.[^6] Check the Network tab or the vendor's own debug view as well.

## Keep test data out

Tags run for real in preview and send data to the live accounts, unless you tick "Only fire this tag in published containers" in the tag's advanced settings.[^7] The Debug Mode built-in variable is `true` in preview, so you can use it to switch IDs or add a blocking trigger.[^8] Use test orders for purchases.

## Share and stop

- In Tag Assistant, the three-dot menu → **Share** creates a link for a colleague. Select the GTM container in the dialog, or they will not see your draft.[^1][^9]
- Any version can be previewed or shared from its menu on the **Versions** page.[^9]
- End with **Finish** in the badge on the site,[^1] or stop from Tag Assistant and do not keep the domain enabled.[^9] Until you do, your browser keeps the draft, which explains "it works for me but for nobody else".

## It will not connect

Most of these come from Analytics Mania's list of causes:[^4]

| Cause | Fix |
|---|---|
| Wrong container, or no container on that page | Compare the ID in the page source |
| The container was never published | Publish a first version. Preview needs one[^9] |
| The page has an environment's snippet | Share the preview from **Admin → Environments** |
| Ad blocker, privacy browser or VPN | Turn it off for the site |
| Consent banner holds GTM back | Accept it, then try again[^5] |
| Content Security Policy | [Allow preview's hosts](doc:google-tag-manager/setup/content-security-policy) |
| Cloudflare Rocket Loader | Turn it off |
| AMP container | Has no debug screen[^10] |

Server containers have their own preview, described in [server containers](doc:google-tag-manager/use/server-containers).
