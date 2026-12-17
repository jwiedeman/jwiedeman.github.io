---
title: "How to debug"
summary: "Find where tracking breaks by checking five points in order, from the page to the vendor."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.googletagmanager.com/gtm.js?id=GTM-5CVQBG
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
  - https://developer.chrome.com/docs/devtools/network/reference
  - https://developers.google.com/tag-platform/gtagjs
  - https://support.google.com/tagmanager/answer/10039345
  - https://support.google.com/tagmanager/answer/6107056
  - https://support.google.com/tagmanager/answer/14681508
  - https://support.google.com/tagmanager/answer/12270036
  - https://developers.google.com/tag-platform/tag-manager/datalayer
order: 1
---

Data passes five points. Check them in order and stop at the first that fails, because every later point depends on it.

| Point | How to check | If it fails |
|---|---|---|
| 1. The container loads | Network tab, filter `gtm.js`: one request, status 200 | [Install checks](doc:google-tag-manager/setup/install) |
| 2. The event arrives | Type `dataLayer` in the console and look for your event | The site's code, not GTM |
| 3. The trigger matches | [Preview](doc:google-tag-manager/use/preview), select the event, open the tag | [Tag does not fire](doc:google-tag-manager/troubleshoot/events-not-firing) |
| 4. The values are right | Preview, Variables tab, on the same event | [Data layer](doc:google-tag-manager/setup/data-layer) |
| 5. The vendor accepts it | Network tab, then the vendor's debug view | The tag's settings or the vendor |

## Useful in the console

```javascript
// Which containers are running?
Object.keys(window.google_tag_manager || {}).filter(function (k) { return /^(GTM|G|AW|DC|GT)-/.test(k); });

// Every event so far, in order
dataLayer.map(function (e) { return e.event || e[0]; }).filter(Boolean);

// What GTM currently holds for a key (use your own ID)
google_tag_manager['GTM-XXXXXXX'].dataLayer.get('ecommerce');
```

Google documents only a few uses of `google_tag_manager`, so it can change. Use it for debugging, not in your site's code.

To see pushes as they happen, use the Tag Assistant event list. Do not overwrite `dataLayer.push` from the console: GTM replaces that function with its own, and a mistake stops tags from firing.

## Requests to look for

| Tool | Filter |
|---|---|
| Google Analytics 4 | `google-analytics.com` or `analytics.google.com` |
| Google Ads | `googleadservices.com` or `googlesyndication.com` |
| Floodlight | `doubleclick.net` |

For other vendors, look up the address in their documentation.

Tick **Preserve log**, or requests sent just before a page change disappear from the list.

## It works in preview but not live

1. It was never published, or only to an environment. Look at the live version under **Versions**.
2. Your visitors get a cached copy. Browsers may reuse `gtm.js` for 15 minutes, going by the header we saw on December 16, 2026.
3. You accepted the cookie banner and they did not.
4. They use an ad blocker.
5. The tag has a schedule or a Debug Mode condition.
6. The site blocks the tag type. See [restrictions](doc:google-tag-manager/admin/restrict-tags).

## It stopped on a date

Open **Versions** and compare the version published nearest that date with the one before. If nothing was published, the site changed: ask what was released. If neither changed, check the consent tool, the vendor, and browser updates.

## Built-in checks

- **Tag Diagnostics** lists faults Google has noticed: missing base tags, consent not set, only one administrator, requests blocked by your security policy. It covers Google tags only. Some items are recommendations to adopt other Google features, and can be dismissed.
- **Tag coverage** lists pages with and without a tag, up to 10,000.
