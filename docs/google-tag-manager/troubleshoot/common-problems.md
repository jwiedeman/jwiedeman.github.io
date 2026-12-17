---
title: "Common problems"
summary: "Doubled events, missing data, broken pages and account trouble, each with its cause and fix."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
  - https://support.google.com/analytics/answer/13504892
  - https://support.google.com/analytics/answer/12313109
  - https://developers.google.com/tag-platform/tag-manager/datalayer
  - https://support.google.com/tagmanager/answer/4620708
  - https://support.google.com/tagmanager/answer/7679219
  - https://support.google.com/tagmanager/answer/6107011
  - https://support.google.com/tagmanager/answer/14681508
  - https://support.google.com/tagmanager/answer/18411054
  - https://support.google.com/tagmanager/answer/7059647
  - https://support.google.com/tagmanager/answer/6328489
  - https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm
order: 3
---

For a tag that does nothing, go to [a tag does not fire](doc:google-tag-manager/troubleshoot/events-not-firing).

## Numbers are too high

| Cause | How to tell | Fix |
|---|---|---|
| Container installed twice | Two `gtm.js` requests with one ID | Remove the plugin's copy or the manual one |
| GA4 also installed directly | The same `G-` ID in the page source and in GTM | Keep one |
| The platform sends events too | Two `purchase` hits, one without your parameters | Turn one off |
| Automatic events plus your own tags | Two `scroll`, `click` or `file_download` events | Turn off one |
| History trigger plus GA4's history option | Two page views per screen | [Pick one](doc:google-tag-manager/setup/single-page-apps) |
| Regex `.*` in a Custom Event trigger | The tag fires on every GTM event | List the names. This got worse in October 2026, when `gtag.config` became a visible event |
| Reloaded confirmation page | Several purchase hits with one transaction ID. GA4 removes repeats from the same user; other tools may not | [Send once per order](doc:google-tag-manager/setup/ecommerce) |
| Browser and server both send | Every conversion doubled | Use a shared event ID, or stop one |

## Numbers are too low

- Consent refused, or consent never updated. Test both answers.
- Ad blockers. See [their effect](doc:concepts/tracking/ad-blocker-impact).
- Container missing from some templates: checkout, landing-page tool, error pages, blog on a subdomain.
- Tags on Window Loaded, which visitors who leave before the page has loaded never reach.
- Someone published a version without your change. Look at **Versions**.

## Data is wrong

- **Old products in a purchase.** No `ecommerce: null` push before the event.
- **`(not set)` for a parameter.** GA4 shows this when it received no value. Check in preview that the variable had one on that event.
- **Revenue is text or 100 times too large.** The site sends `"$1,234.50"` or cents. Fix it at the source, or use Format Value.
- **Everything goes to the wrong property.** An imported or copied container still has the old IDs.

## The site is broken

Roll back first: **Versions → last good version → Publish**. Then look for the cause. Check Custom HTML first: it can do harm when it clears the page with `document.write`, reuses a name the site uses, or changes elements that the site's own code controls.

## Tags stopped in late 2026

Two changes affect sites that mix `gtag()` code with GTM:

- `gtm.js` no longer waits for `gtag('config')`. Settings passed there are not applied. Move them into the tag.
- A converted Google tag whose config line was removed from the page waits for it forever. See [containers that used to be a Google tag](doc:google-tag-manager/setup/google-tag#containers-that-used-to-be-a-google-tag).

## GTM itself

| Message or problem | Meaning |
|---|---|
| "This workspace is out of date" | Someone published. [Update it](doc:google-tag-manager/use/workspaces) |
| Cannot create a workspace | All free ones are in use. Publish or delete one |
| Cannot publish, over the maximum size | [Shrink the container](doc:google-tag-manager/troubleshoot/performance) |
| No Submit or Publish option | Your permission is Read, Edit or Approve |
| Container flagged for malware | Remove the named tag and its triggers, publish, and it is scanned again. Switching an infected tag back on can lock the account |
| Triggers and Variables have vanished | They are under the collapsed section in the left menu |
