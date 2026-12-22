---
title: Common problems
summary: The Adobe Analytics faults seen most, from missing hits and events lost on clicks to wrong revenue, Unspecified, Low-Traffic and inflated visitors, each with cause and fix.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/validate/debugging.md
    quotes:
      - "Complete data typically appears in reports about two hours after collection"
      - "Confirm that you are viewing the same report suite that the request or datastream targeted"
      - "your library is published to the environment that you are testing"
      - "matches a datastream that has the"
      - "Analytics ignores payloads that contain neither page details nor a web interaction type"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackingserversecure.md
    quotes:
      - "If this variable is not defined correctly, your implementation can experience data loss"
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/defaultconsent.md
    quotes:
      - "Data is stored locally until the user opts in using the"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/currencycode.md
    quotes:
      - "the entire hit is discarded causing data loss"
      - "If `currencyCode` is not defined, Adobe assumes that all currency values are the report suite's currency"
      - "Adobe applies a currency conversion based on the current day's exchange rate"
      - "Values are case-sensitive"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/timestamp.md
    quotes:
      - "If you send a hit with this variable to a report suite that does not support timestamps, that data is permanently lost"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackvars.md
    quotes:
      - "If this variable is not defined or set to an empty string, *all* variables are included in link tracking image requests"
      - "Adobe provided AppMeasurement code in the Code Manager where this variable is set to `\"None\"`"
      - "If you set variables using the custom code editor, you must include the variable(s) in `linkTrackVars` using custom code as well"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackevents.md
    quotes:
      - "Set the `events` variable in `linkTrackVars`"
      - "Set the desired event in the `linkTrackEvents` variable"
      - "If you set events in Analytics extension's custom code editor, you must include the event in `linkTrackEvents` using custom code as well"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-purchase.md
    quotes:
      - "Revenue is not multiplied by the quantity field"
      - "The previous 5 temporary purchase ID's are stored for each visitor ID per report suite"
      - "does it match any value already collected in the report suite across all visitors"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/products.md
    quotes:
      - "If quantity is more than one, set price to the total and not the individual product price"
      - "Strip all semicolons, commas, and pipes from product names, categories, and merchandising eVar values"
      - "If a product name includes a comma, AppMeasurement parses it as the start of a new product"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/purchaseid.md
    quotes:
      - "Purchase ID's apply to all visitors and expire after 37 months"
      - "Do not use a randomization function to generate a purchase ID"
      - "values longer than 20 bytes are truncated. If this truncated value matches subsequent truncated values, those subsequent hits are de-duplicated"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/unspecified.md
    quotes:
      - "It is also frequently referred to as \"None\""
      - "there is no value to attribute this order to. Therefore, it is automatically attributed to \"Unspecified\""
      - "any value that doesn't have data associated with that particular classification returns \"Unspecified\""
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/conversion-var-admin.md
    quotes:
      - "If a success event occurs after eVar expiration, the None value receives credit for the event"
      - "The value binds to the products on a hit only if that hit contains a selected"
      - "Adobe advises against switching to or from [!UICONTROL Linear] allocation, as it hides historical data in reporting until you switch back"
      - "eVar values collected will continue to persist for the duration of the new expiration set"
      - "immediately expires all server-side persisted values for this variable across all visitors"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/dimensions/evar-merchandising.md
    quotes:
      - "A merchandising eVar value that is not bound to a product receives no credit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/low-traffic.md
    quotes:
      - "Dimension items collected after the threshold is exceeded are bucketed under"
      - "individual dimension items can return to reporting their own dimension item"
      - "At the end of a calendar month, the number of tracked unique values is reset globally"
      - "dimension uses several backend columns that all count towards the unique threshold"
      - "Threshold limits can sometimes be changed on a per-dimension basis"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/validate/hash-collisions.md
    quotes:
      - "if your dimension collects a URL, you can strip query strings or protocol"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/cookies/cookies.md
    quotes:
      - "Adobe's first-party cookies are limited to a 7-day expiry"
      - "This affects Safari as well as all browsers on iOS and iPadOS"
      - "the cookie's expiration date is extended by another seven days"
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/idmigrationenabled.md
    quotes:
      - "This setting is valuable so that you don't see a sharp increase in unique visitors when upgrading to the Web SDK"
      - "If you omit this property when configuring the Web SDK, it defaults to `true`"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/visitorid.md
    quotes:
      - "introducing it partway through a visit (such as on authentication), or changing it between hits splits a single visitor's activity into multiple visitors"
      - "Adobe treats these hits as if they are the same visitor"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/contextdata.md
    quotes:
      - "If you do not have processing rules active that place values into variables, that data is permanently lost"
      - "They do not apply to historical data"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-calculate.md
    quotes:
      - "Hits normally excluded from Analysis Workspace are included in data feeds"
      - "Analysis Workspace only includes data where `exclude_hit = 0`"
      - "Analysis Workspace only includes data where `customer_perspective = 0`"
      - "unless you use a virtual report suite that includes mobile background hits"
      - "exclude all rows where `hit_source = 5,7,8,9`"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
    quotes:
      - "It does not affect data collection; data is still collected for a working implementation"
      - "It is the most common cause of latency"
      - "can greatly reduce latency if your report suite is frequented by bots or crawlers"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/c-traffic-management/t-traffic-schedule-spike.md
    quotes:
      - "**[!UICONTROL Traffic Management]** > **[!UICONTROL Schedule Spike]**"
order: 2
---

## No data at all

| Cause | Check |
|---|---|
| Too soon | Reports are complete [[fact:adobe-analytics#latency]] after collection[^1] |
| Wrong report suite | The report suite ID after `/b/ss/`, or the datastream's report suites, against the suite you are viewing[^1] |
| Tag library not published | The library is published to the environment whose embed code is on the page[^1] |
| Wrong collection domain | `trackingServerSecure`: a wrong value can lose data[^2] |
| Web SDK payload has no page details and no link type | Analytics ignores it.[^1] Add `web.webPageDetails.name` |
| Consent never given | With `defaultConsent: "pending"`, the Web SDK holds data in the browser until `setConsent` is called[^3] |
| Invalid `currencyCode` | Adobe discards the whole hit, not only the revenue. Codes are case-sensitive[^4] |
| `timestamp` sent to a suite that does not accept it | The hit is lost for good[^5] |

[Debugging](doc:adobe-analytics/troubleshoot/debugging) shows how to find and read the request.

## Events work on page views but not on clicks

`linkTrackVars` and `linkTrackEvents` filter what `s.tl()` sends. If `linkTrackVars` is empty, everything goes; but the code Adobe hands out in Code Manager sets it to `"None"`, which sends nothing.[^6] So an event needs three things: it is in `s.events`, `events` is in `s.linkTrackVars`, and the event is in `s.linkTrackEvents`.[^7] The Analytics extension fills both lists for values set in its interface, but not for variables or events you set in custom code.[^6][^7]

## Revenue is too low or too high

- **Price sent per unit.** Adobe does not multiply price by quantity.[^8] Send the line total: `;SKU;3;29.97`, not `;SKU;3;9.99`.
- **Commas in product names.** A comma starts a new product and shifts the fields after it. Strip commas, semicolons and pipes.[^9]
- **No `purchaseID`.** Adobe then builds a temporary ID from the hit and compares it only with that visitor's last five,[^8] which is weak protection against reloads and bookmarked confirmation pages. With a `purchaseID`, the eVars and events of a repeat order from any visitor are left out of reports for [[fact:adobe-analytics#purchaseid_expiry]].[^10]
- **Random `purchaseID`.** Adobe warns against it,[^10] because every reload then looks like a new order. Use the order number.
- **Long `purchaseID`.** Only the first 20 bytes count. Order numbers that share a long prefix look like duplicates, and real orders disappear.[^10]
- **Missing `currencyCode`.** Amounts are read as the report suite's own currency. If it is set and differs, Adobe converts at that day's rate.[^4]

## A dimension shows "Unspecified" or "None"

The event happened while the eVar had no value: it was never set,[^11] it had expired,[^12] or it was set on a later hit. Check the eVar's expiration, and that it is set before or with the event. A classification shows the same label for values nobody has classified.[^11] A merchandising eVar gets no credit unless its value was bound to the product;[^13] with conversion variable syntax, that happens only on a hit that has both the product and a binding event.[^12]

## A dimension shows "Low-Traffic"

The dimension passed [[fact:adobe-analytics#unique_threshold]]. New values are grouped under this label until the count resets at the end of the month, though a value that suddenly gets heavy traffic can still earn its own row.[^14] The usual causes are IDs, timestamps or full URLs in a prop or eVar. Strip the part that makes each value unique, such as the query string.[^15] The Page dimension can hit the limit early, because several hidden columns count toward it. Adobe can sometimes raise the threshold for one dimension.[^14]

## Visitors jumped, or return rates fell

- **Safari and iOS.** Adobe's first-party cookies last at most seven days there, renewed on each visit, so a visitor who returns on day eight is new.[^16] Compare with other browsers.
- **Migration to the Web SDK with `idMigrationEnabled` off.** The setting, on by default, reuses the old visitor ID and prevents a jump.[^17]
- **`visitorID` set on some hits only**, such as after login. It splits each person in two.[^18]
- **A placeholder `visitorID`** such as `"0"` or `"NULL"` does the opposite and merges everyone.[^18]
- **Bots.** See [bot rules](doc:adobe-analytics/setup/bot-rules).

## Context data never reaches reports

Context data is discarded after processing rules run. If no rule copies a key into a variable, that data is gone. Add the rule; it does not apply to past data.[^19]

## An eVar change made a mess

Switching to or from Linear allocation hides the eVar's history until you switch back. A longer expiration also extends values that visitors already carry. If you gave an eVar a new meaning, use **Reset**, or old values keep earning credit.[^12] See [props and eVars](doc:adobe-analytics/setup/props-and-evars#reuse-an-evar).

## Data feed totals do not match Workspace

Feeds contain hits Workspace leaves out. Keep rows where `exclude_hit = 0` and `customer_perspective = 0` (unless you compare with a virtual report suite that includes background hits), and drop `hit_source` 5, 7, 8 and 9 to remove Data Sources rows.[^20] See [data feeds](doc:adobe-analytics/use/data-feeds#rows-workspace-leaves-out).

## Reports are hours behind

This is latency. It delays processing but does not affect collection, so the data arrives late rather than being lost. The most common cause is more traffic than was expected.[^21] Announce known peaks under **Edit Settings → Traffic Management → Schedule Spike**,[^22] and turn on bot filtering, which can greatly reduce latency on suites that crawlers visit.[^21]
