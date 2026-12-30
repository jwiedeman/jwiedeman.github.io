---
title: "Preview and debug"
summary: "Test a workspace on the live site with Tag Assistant, read what it shows, and share or end a session."
status: proven
checked: 2026-12-23
sources:
  - url: https://www.analyticsmania.com/post/google-tag-manager-debug-mode/
    quotes:
      - "While the extension is not required, it is recommended."
      - "you will be able to debug multiple tabs at the same time"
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
      - "you might see a notification offering you to enable GTM in the iFrame as well"
      - "Enter the URL of the iFrame and press Start."
      - "If your iframe is on the same hostname as your parent page, there is no need to separately enable preview modes"
  - url: https://support.google.com/tagmanager/answer/2772421
    quotes:
      - "Prevents tags from firing in test environments (e.g., during previewing and debugging)."
      - "Tag Manager will tell you when the tag would have fired"
  - url: https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/
    quotes:
      - "it adds a gtm_debug=x parameter to the URL"
      - "The Tag Assistant connects to the main page, not the embedded window."
      - "paste that exact URL into Tag Assistant to start a dedicated debugging session"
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
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "New containers will create an initial version automatically, which enables the ability to run Tag Assistant debug mode on new containers."
  - url: https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
    quotes:
      - "The Debug Mode variable returns true if the user is viewing the container in Preview mode, and false if not."
  - url: https://www.simoahava.com/analytics/new-preview-mode-google-tag-manager/
    quotes:
      - "you can choose whether to keep the domain enabled for debugging or not"
      - "It's no longer to possible to preview a container that doesn't have a published version."
  - url: https://support.google.com/tagmanager/answer/6107056
    quotes:
      - "as if the current container draft was deployed"
      - "In the Workspace tab, click Preview (top right) to launch Google Tag Assistant in a new tab."
      - "you can uncheck the box Include debug signal in the URL"
      - "Click Connect. Your site opens in a new window and displays as Connected in the bottom right."
      - "Click back on the Tag Assistant tab and click Continue to access the debug interface."
      - "The debug interface will only appear on the same browser that was used to enable preview mode, or for shared users"
      - "AMP containers (It is still possible to preview your site.)"
      - "In Tag Assistant, click More Actions , then select Share."
      - "Find the version you would like to work with, click More Actions and select Preview."
      - "Find the version you would like to share, click More Actions and select Share Preview."
order: 8
---

Preview loads your unpublished workspace on the real site, for your browser only.[^10] Tag Assistant shows every event, tag, variable and data layer change.[^1]

## Start

1. Install the **Tag Assistant** Chrome extension. It is optional, but it lets you debug several tabs at once[^1] and helps with iframes.[^2]
2. In GTM click **Preview**, at the top right. Tag Assistant opens in a new tab.[^10]
3. Enter the page address. Preview adds `gtm_debug=x` to it.[^4] If the site breaks on unknown parameters, clear **Include debug signal in the URL**.[^10]
4. Click **Connect**. The site opens in another tab or window with a badge in the corner.[^10]
5. Return to the Tag Assistant tab and click **Continue**.[^10] Then use the site and watch the events arrive.

After changing something in GTM, click Preview again. A running session keeps the old draft.[^1]

If a journey crosses two domains with the same container, start preview on each of them and keep both enabled.[^1]

Preview does not show events inside an embedded iframe by default. The container must be installed in the iframe's own page.[^4] If the iframe is on another hostname, Tag Assistant may offer to enable preview there too: click **Enable**. If it does not, start preview on the iframe's own address first and then on the parent page. An iframe on the same hostname needs no extra step.[^2]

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

### Trace one missing lead

For a [form that pushes `generate_lead`](doc:google-tag-manager/setup/track-events#from-the-data-layer), submit one test enquiry. Follow it from the site to the destination. Stop at the first missing step.[^1][^6]

| What you see | Where to look next |
|---|---|
| No `generate_lead` in the event stream | Check that the form's success handler actually pushed the event. |
| The event appears under the right container, but the tag did not fire | Select that event, open the tag and compare each trigger condition with the actual value. |
| The tag fired with an empty `form_id` | Compare the push in **Data Layer** with the resolved value in **Variables** on the same event. |
| The tag fired with the right values | Select the destination ID, check the outgoing hit and continue in [GA4 DebugView](doc:google-analytics/troubleshoot/debugging). |

## Keep test data out

Tags run for real in preview and send data to the live accounts, unless you tick "Only fire this tag in published containers" in the tag's advanced settings. Preview then only tells you when the tag would have fired.[^3] The Debug Mode built-in variable is `true` in preview, so you can use it to switch IDs or add a blocking trigger.[^8] Use test orders for purchases.

## Share and stop

- In Tag Assistant, **More Actions (⋮) → Share** creates a link for a colleague. Select the GTM container in the dialog, or they will not see your draft.[^1]
- Any version can be previewed or shared from its **More Actions** menu on the **Versions** page.[^10]
- End with **Finish** in the badge on the site,[^1] or stop from Tag Assistant and do not keep the domain enabled.[^9] Until you do, your browser keeps the draft, which explains "it works for me but for nobody else".

## It will not connect

Most of these come from Analytics Mania's list of causes:[^4]

| Cause | Fix |
|---|---|
| Wrong container, or no container on that page | Compare the ID in the page source |
| The container was never published | Publish a first version. Preview needs one.[^9] Only old containers have this problem: since June 2021, new ones start with a version[^7] |
| The page has an environment's snippet | The Preview button does not work there. Use **Admin → Environments → Actions → Share Link** |
| Ad blocker, privacy browser or VPN | Turn it off for the site |
| Consent banner holds GTM back | Accept it, then try again |
| Content Security Policy | [Allow preview's hosts](doc:google-tag-manager/setup/content-security-policy) |
| Cloudflare Rocket Loader | Turn it off |
| AMP container | There is no debug screen, but you can still preview the site[^10] |

Server containers have their own preview, described in [server containers](doc:google-tag-manager/use/server-containers).
