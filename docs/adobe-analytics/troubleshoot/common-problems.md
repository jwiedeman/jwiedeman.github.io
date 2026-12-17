---
title: Common problems
summary: The Adobe Analytics faults seen most, from missing hits and events lost on clicks to wrong revenue, Unspecified, Low-Traffic and inflated visitors, each with cause and fix.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/validate/debugging.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/hit-types.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackevents.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-purchase.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/products.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/contextdata.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/low-traffic.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/cookies/cookies.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/unspecified.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/visitorid.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/conversion-var-admin.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-calculate.md
order: 2
---

## No data at all

| Cause | Check |
|---|---|
| Too soon | Reports fill about two hours after collection |
| Wrong report suite | The RSID after `/b/ss/`, or the datastream's report suites, against the suite you are viewing |
| Tag library not published | Tags debug mode; the library environment matches the embed code |
| Wrong tracking server | `trackingServerSecure` or `edgeDomain` against what your company set up |
| Web SDK payload has no page details or link type | Analytics drops it. Add `web.webPageDetails.name` |
| Consent never granted | `defaultConsent: "pending"` with no `setConsent`, or ID service Opt-in waiting |

## Events work on page views but not on clicks

AppMeasurement sends events on `s.tl()` calls only if `events` is in `s.linkTrackVars` and the event is in `s.linkTrackEvents`. Set both in the click handler. In the Analytics extension, events set in custom code need the same.

## Revenue is too low or too high

- **Price is per unit.** The products string wants the line total: `;SKU;3;29.97`, not `;SKU;3;9.99`.
- **Commas in product names** start a new product and shift price into the wrong field. Strip commas, semicolons and pipes.
- **No `purchaseID`.** Refreshes of the confirmation page add orders. With a `purchaseID`, duplicates are discarded for [[fact:adobe-analytics#purchaseid_expiry]].
- **Random `purchaseID`.** Defeats the check. Use the order number.
- **Currency.** `currencyCode` missing or wrong, so amounts are converted from the wrong currency.

## A dimension shows "Unspecified" or "None"

Events happened while no value of that eVar was alive: it was never set, it expired, or it was set on a later hit than the event. Check the eVar's expiration and whether it is set before or with the event. For merchandising eVars, the value was not bound to the product (missing binding event, or missing placeholder semicolons in product syntax).

## A dimension shows "Low-Traffic"

The dimension passed [[fact:adobe-analytics#unique_threshold]]; new values are grouped until the month ends. Usual causes are IDs, timestamps or full URLs with query strings in a prop or eVar. Strip the unique part, or move it to a classification key. Adobe can raise the threshold for important dimensions.

## Visitors jumped, or return rates fell

- **Safari.** Adobe's first-party cookies last seven days there. Compare Safari with other browsers.
- **Migration to the Web SDK** with `idMigrationEnabled` turned off, so every visitor got a new ECID.
- **`visitorID` set on some hits only**, such as after login, splitting each person in two.
- **A placeholder `visitorID`** such as `"0"`, which does the opposite and merges everyone.
- **Bots.** One city, one browser, no engagement. See [bot rules](doc:adobe-analytics/setup/bot-rules).

## Context data never reaches reports

Context data is discarded after processing rules run. If no rule maps a key to a variable, that data is gone. Add the rule; it applies from then on only.

## An eVar change made a mess

Allocation, expiration and type changes apply only to data processed afterwards, and switching to or from Linear allocation hides history. Repurposing without **Reset** leaves old values crediting new events. See [props and eVars](doc:adobe-analytics/setup/props-and-evars#reuse-an-evar).

## Data feed totals do not match Workspace

Workspace excludes rows with `exclude_hit` set, background mobile hits (`customer_perspective`), and treats Data Sources rows differently. Filter those, and use `post_` columns. See [data feeds](doc:adobe-analytics/use/data-feeds#rows-workspace-leaves-out).

## Reports are hours behind

Report suite latency, usually from a traffic spike. Adobe recommends scheduling expected spikes in advance under Traffic Management and keeping bot filtering on. Collection is not affected; the data arrives late, not lost.
