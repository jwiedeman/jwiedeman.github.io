---
title: "Common problems"
summary: "Doubled events, missing data, broken pages and account trouble, each with its cause and fix."
status: proven
checked: 2026-12-23
sources:
  - url: https://www.analyticsmania.com/post/google-tag-manager-firing-twice/
    quotes:
      - "When Preview and debug mode is enabled, it sends two requests to Google Tag Manager"
  - url: https://support.google.com/tagmanager/answer/17326492
    quotes:
      - "By default, all event types are turned on."
      - "Scrolls: Detect scroll events"
      - "Outbound clicks: Detect an outbound click event"
      - "File downloads: Detect a file download event"
  - url: https://support.google.com/tagmanager/answer/7679219
    quotes:
      - "including events that Google Tag Manager and Google tag emit automatically"
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "October 8, 2026"
      - "config commands will now surface in the dataLayer as visible gtag.config events"
      - "all Google Tag Manager (gtm.js) container snippets will initialize on container load, regardless of any gtag('config') commands"
  - url: https://support.google.com/analytics/answer/12313109
    quotes:
      - "to deduplicate transactions from the same user"
      - "Google Analytics deduplicates purchase events with the same transaction ID."
  - url: https://support.google.com/tagmanager/answer/7679319
    quotes:
      - "Window Loaded: Fires after the page has fully loaded, including any embedded resources such as images and scripts."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm&hl=en
    quotes:
      - "dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object."
  - url: https://support.google.com/analytics/answer/13504892
    quotes:
      - "is a placeholder name that Analytics uses when it hasn't received any information for a dimension"
      - "you may notice (not set) as a parameter value during the first 24 hours after you register a custom parameter"
  - url: https://support.google.com/tagmanager/answer/6107163
    quotes:
      - "To publish a previously saved version of a container to the site:"
      - "Click Action Publish."
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "you run the risk of the document.write command clearing the entire page of all contents"
  - url: https://support.google.com/tagmanager/answer/17231523
    quotes:
      - "If your pages use a GTM snippet, but rely on gtag('config') to pass parameters or configure your tag, you must update your website code"
  - url: https://support.google.com/tagmanager/answer/18411054
    quotes:
      - "The checkbox only affects containers loaded via the legacy /gtag/js?id=... script path."
      - "you remove the gtag('config') command from your website's code, your destination tags will not fire"
  - url: https://support.google.com/tagmanager/answer/7059647
    quotes:
      - "When a new version is created, each workspace will display a notification that the workspace is out of date"
      - "All other users may have up to 3 concurrent workspaces: A default workspace, and 2 custom workspaces."
  - url: https://www.zionandzion.com/google-tag-manager-container-size-limit/
    quotes:
      - "The container draft exceeds the maximum size allowed"
  - url: https://support.google.com/tagmanager/answer/6107011
    quotes:
      - "Approve: The user has rights to create versions, workspaces, and make edits but not publish."
      - "Publish: The user has full rights to create versions, workspaces, make edits, and publish."
  - url: https://support.google.com/tagmanager/answer/6328489
    quotes:
      - "remove all triggers from any malware-affected tags, and remove those tags from any tag sequencing so that they are completely disabled"
      - "it will be re-scanned for malware automatically"
      - "If a problematic tag is re-enabled, then there is a risk of being locked out of your Google Tag Manager account."
  - url: https://support.google.com/tagmanager/answer/17079602
    quotes:
      - "Advanced: A collapsible tab that contains the following tagging features: Triggers Variables Templates Folders"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/debug
    quotes:
      - "Google Analytics bundles events within one request"
order: 3
---

For a tag that does nothing, go to [a tag does not fire](doc:google-tag-manager/troubleshoot/events-not-firing).

## Numbers are too high

For a duplicated sale, start with one order ID and count at three points. Use [Preview](doc:google-tag-manager/use/preview) for the data layer and tags, then inspect the [outgoing purchase events](doc:concepts/tracking/tag-validation#why-check-one-event-at-a-time) for the same destination.

| Data layer purchases | Tag runs | Purchase events sent | First place to look |
|---:|---:|---:|---|
| 2 | 2 | 2 | The shop may have announced the order twice. Check confirmation page reloads. |
| 1 | 2 | 2 | Check for two tags listening to the same purchase. |
| 1 | 1 | 2 | Look for a second sender outside this container, such as a shop integration. |

Count the events inside each request, because Google Analytics can bundle several into one.[^18] Also check the destination ID before treating two events sent to different properties as a duplicate in one report.

| Cause | How to tell | Fix |
|---|---|---|
| Container installed twice | Two `gtm.js` requests with one ID, with preview mode off. Preview makes two by itself[^1] | Remove the plugin's copy or the manual one |
| GA4 also installed directly | The same `G-` ID in the page source and in GTM | Keep one |
| The platform sends events too | Two `purchase` hits, one without your parameters | Turn one off |
| Automatic events plus your own tags | Two `scroll`, `click` or `file_download` events. The automatic ones are on by default[^2] | Turn off one |
| History trigger plus GA4's history option | Two page views per screen | [Pick one](doc:google-tag-manager/setup/single-page-apps) |
| Regex `.*` in a Custom Event trigger | The tag fires on every event, including GTM's own[^3] | List the names. This got worse in October 2026, when `gtag.config` became a visible event[^4] |
| Reloaded confirmation page | Several purchase hits with one transaction ID. GA4 removes repeats from the same user.[^5] Other tools have their own rules | [Send once per order](doc:google-tag-manager/setup/ecommerce) |
| Browser and server both send | Every conversion doubled | Send the same event ID from both, if the vendor [removes duplicates](doc:concepts/tracking/duplicate-events) that way, or stop one |

## Numbers are too low

- Consent refused, or consent never updated. Test both answers.
- Ad blockers. See [their effect](doc:concepts/tracking/ad-blocker-impact).
- Container missing from some templates: checkout, landing-page tool, error pages, blog on a subdomain.
- Tags on Window Loaded, which visitors who leave before the page has fully loaded never reach.[^6]
- Someone published a version without your change. Look at **Versions**.

## Data is wrong

- **Old products in a purchase.** There was no `ecommerce: null` push [before the event](doc:google-tag-manager/setup/ecommerce#push-the-data) to clear the previous one.[^7]
- **`(not set)` for a parameter.** GA4 shows this when it received no value, and also during the first 24 hours after you register the parameter.[^8] After that, check in preview that the variable had a value on that event.
- **Revenue is text or 100 times too large.** The site sends `"$1,234.50"` or cents. Fix it at the source. [Format Value](doc:google-tag-manager/reference/variable-types#format-value) can turn text into a number.
- **Everything goes to the wrong property.** An imported or copied container still has the old IDs.

## The site is broken

[Roll back](doc:google-tag-manager/use/publish#roll-back) first: open the last good version under **Versions** and choose **Publish** from its Action menu.[^9] Then look for the cause. Check Custom HTML first: it can do harm when it clears the page with `document.write`,[^10] reuses a name the site uses, or changes elements that the site's own code controls.

## Tags stopped in late 2026

Two changes affect sites that mix `gtag()` code with GTM:

- Since October 8, 2026 `gtm.js` no longer waits for `gtag('config')`.[^4] Google tells sites that pass settings there to change their code.[^11] Move the settings into the tag, or use the `gtag/js` snippet if the page needs only Google's own tags.
- A converted Google tag that loads through `/gtag/js` can wait for a config line that is no longer on the page, and then its tags never fire.[^12] See [containers that used to be a Google tag](doc:google-tag-manager/setup/google-tag#containers-that-used-to-be-a-google-tag).

## GTM itself

| Message or problem | Meaning |
|---|---|
| "This workspace is out of date" | The container has a newer version than your workspace.[^13] [Update it](doc:google-tag-manager/use/workspaces) |
| Cannot create a workspace | A free container allows three at a time.[^13] Publish or delete one |
| "The container draft exceeds the maximum size allowed"[^14] | [Shrink the container](doc:google-tag-manager/troubleshoot/performance) |
| You cannot publish | Your permission is Read, Edit or Approve. Only Publish allows it[^15] |
| Container flagged for malware | Remove all triggers from the named tag, take it out of any tag sequence, and publish. The container is then scanned again. Switching an infected tag back on can lock you out of the account[^16] |
| Triggers and Variables have vanished | Since the 2026 redesign they are under **Advanced**, a section that folds away[^17] |
