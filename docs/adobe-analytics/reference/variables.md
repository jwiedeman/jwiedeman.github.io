---
title: The s object's variables
summary: Every AppMeasurement page and configuration variable, with what it fills, its query parameter in the request, and its length limit.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/page-variables.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/configuration-variables.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/pagename.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/campaign.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/channel.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/server.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/pagetype.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/referrer.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/pageurl.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/transactionid.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/zip.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/dynamic-variables.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackingserversecure.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/visitorid.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/abort.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/cookielifetime.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackoffline.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/collecthighentropyuseragenthints.md
  - https://developer.adobe.com/analytics-collection-apis/methods/data-insertion/variable-reference
order: 1
---

AppMeasurement keeps all tracking state on one object, by convention called `s`, created with `s_gi("rsid")`. Variables are properties of it. Values persist on the object until you change them, call `s.clearVars()`, or the page unloads. In a request they appear under short query parameter names, which is what you see in the network panel and in debuggers. Web SDK field names for each are in Adobe's [XDM](https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/xdm-var-mapping.md) and [data object](https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/data-var-mapping.md) mapping tables.

## Page variables

| Variable | Fills | Parameter | Limit |
|---|---|---|---|
| `pageName` | Page. If empty, the URL is used | `pageName` (`gn`) | 100 bytes |
| `pageURL` | Page URL. Set automatically; override only if needed | `g` (overflow in `-g`) | 255 bytes in the first parameter |
| `referrer` | Referrer, overriding the browser's. Use after redirects | `r` | 255 bytes |
| `channel` | Site Section | `ch` | 100 bytes |
| `server` | Server, usually the hostname. Works like a prop | `server` (`sv`) | 100 bytes |
| `pageType` | Set to `errorPage` on 404 pages to fill Pages Not Found | `pageType` (`gt`) | |
| `campaign` | Tracking Code, an eVar-like dimension for external campaign IDs | `v0` | 255 bytes |
| `events` | Success events. See [events](doc:adobe-analytics/reference/events) | `events` (`ev`) | 64 KB |
| `products` | Products string. See [ecommerce](doc:adobe-analytics/setup/ecommerce) | `products` (`pl`) | 64 KB |
| `purchaseID` | Order deduplication | `purchaseID` (`pi`) | 20 bytes |
| `transactionID` | Links a hit to offline Data Sources rows | `xact` | 100 bytes |
| `eVar1`–`eVar250` | Conversion variables | `v1`–`v250` | 255 bytes |
| `prop1`–`prop75` | Traffic variables | `c1`–`c75` | 100 bytes |
| `list1`–`list3` | List variables | `l1`–`l3` | 255 bytes per value |
| `contextData["key"]` | Nothing until a processing rule maps it | `c.key` … `.c` | 32 KB in total |
| `zip` | Zip code dimension | `zip` | 50 bytes |
| `timestamp` | Hit time, for timestamp-enabled suites | `ts` | |
| `linkName`, `linkType`, `linkURL` | Link name, type and URL on `s.tl()` hits | `pev2`, `pe`, `pev1` | |
| `s_objectID` | A stable Activity Map ID for a link | | |
| `customerPerspective` | Mobile foreground or background hit | `cp` | |
| `hier1`–`hier5`, `state` | Retired | `h1`–`h5`, `state` | |

## Configuration variables

Set these once, before the first tracking call, and not inside `doPlugins`.

| Variable | Does |
|---|---|
| `trackingServerSecure` | Collection domain, without protocol, such as `data.example.com` or `example.data.adobedc.net` |
| `visitor` | The `Visitor.getInstance()` object of the ID service, which supplies the ECID |
| `visitorID` | Custom visitor ID (`vid`). Overrides every other ID; Adobe advises against it |
| `currencyCode` | Currency of revenue and currency events on this hit (`cc`), such as `"EUR"` |
| `charSet` | Character set of the page (`ce`), if not UTF-8 |
| `linkTrackVars`, `linkTrackEvents` | Which variables and events travel with `s.tl()` calls |
| `trackDownloadLinks`, `linkDownloadFileTypes` | Automatic download tracking |
| `trackExternalLinks`, `linkInternalFilters`, `linkExternalFilters`, `linkLeaveQueryString` | Automatic exit-link tracking |
| `useBeacon` | Send the next request with `navigator.sendBeacon()` |
| `usePlugins`, `doPlugins` | Run your function before every request. See [plugins](doc:adobe-analytics/setup/plugins) |
| `abort` | Set to `true` to cancel the next request only |
| `cookieLifetime` | Override the default two-year cookie expiry |
| `writeSecureCookies` | Set AppMeasurement's cookies with the `Secure` flag |
| `trackOffline`, `offlineHitLimit`, `offlineThrottleDelay` | Queue hits while offline (needs a timestamp-enabled suite) |
| `collectHighEntropyUserAgentHints` | Request detailed browser client hints (AppMeasurement 2.23.0 and later) |
| `dynamicVariablePrefix` | Prefix for copying values server-side, `D=` by default: `s.eVar2 = "D=v1"` copies eVar1 into eVar2 without repeating it in the URL |
| `ActivityMap.linkExclusions`, `regionExclusions`, `regionIDAttribute` | Activity Map tuning |

Retired configuration variables you may still find: `trackingServer` (HTTP; AppMeasurement still falls back to it), `account`, `cookieDomain`, `cookieDomainPeriods`, `fpCookieDomainPeriods`, `trackInlineStats`, `visitorNameSpace`, `visitorMigrationKey` and `visitorMigrationServer`.
