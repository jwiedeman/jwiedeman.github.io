---
title: The s object's variables
summary: Every AppMeasurement page and configuration variable in common use, with what it fills, its query parameter in the request, and its length limit.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/s-gi.md
    quotes:
      - "The `s_gi()` function instantiates or finds an instance of AppMeasurement by report suite ID"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/clearvars.md
    quotes:
      - "Use the `clearVars()` method to clear variable values so they don't persist to subsequent hits"
  - url: https://developer.adobe.com/analytics-collection-apis/methods/data-insertion/variable-reference
    quotes:
      - "The shorthand query parameter gn is also valid"
      - "AppMeasurement automatically splits the URL into this parameter when its total length is longer than 255 bytes"
      - "The Tracking code dimension"
      - "The Site section dimension"
      - "The shorthand query parameter sv is also valid"
      - "The shorthand query parameter gt is also valid"
      - "The shorthand query parameter ev is also valid"
      - "The shorthand query parameter pl is also valid"
      - "The shorthand query parameter pi is also valid"
      - "Ties online and offline data together with Data Sources"
      - "context data keys are bracketed by c. (start) and .c (end) markers"
      - "The timestamp implementation variable (timestamp override)"
      - "The visitorID implementation variable, used to override the visitor ID"
      - "The currencyCode implementation variable"
      - "The charSet implementation variable"
      - "The linkURL implementation variable"
      - "Object identifier for the last page (s_objectID) in Activity Map"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/pagename.md
    quotes:
      - "If this variable is not defined on a given page tracking call"
      - "It has a maximum value of 100 bytes; longer values are truncated"
      - "strip this dimension from all [link tracking]"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/pageurl.md
    quotes:
      - "You do not need to set this variable in most cases"
      - "It is only available in Data Warehouse and Data Feeds"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/referrer.md
    quotes:
      - "helpful in situations where the referrer might be lost, such as during redirects"
      - "This variable can store a maximum of 255 bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/channel.md
    quotes:
      - "It has a maximum value of 100 bytes; longer values are truncated"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/server.md
    quotes:
      - "It is functionally identical to a prop"
      - "It has a maximum value of 100 bytes; longer values are truncated"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/pagetype.md
    quotes:
      - "If this variable contains the string `errorPage`, it populates the 'Pages Not Found'"
      - "Do not set this variable on non-error pages"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/campaign.md
    quotes:
      - "it acts identical to an eVar"
      - "Its max length is 255 bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/events-overview.md
    quotes:
      - "The variable allows up to 64k bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/products.md
    quotes:
      - "The maximum length for the entire `products` string is 64k bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/purchaseid.md
    quotes:
      - "This variable can store a maximum of 20 bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/transactionid.md
    quotes:
      - "Make sure that [!UICONTROL Transaction ID Storage] is enabled in a report suite before using this variable"
      - "Valid values include alphanumeric characters up to 100 bytes in length"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/evar.md
    quotes:
      - "Their max length is 255 bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/prop.md
    quotes:
      - "Their max length is 100 bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/list.md
    quotes:
      - "each individual value has a maximum limit of 255 bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/contextdata.md
    quotes:
      - "The maximum size of all context data variables combined (including keys and values) is 32 KB"
      - "Processing rules then take context data variable values and pass them into respective Analytics variables"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/zip.md
    quotes:
      - "You cannot use this variable if [!UICONTROL Geo zip] is always used"
      - "can contain any desired value up to 50 bytes in length"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/timestamp.md
    quotes:
      - "manually sets the timestamp of the hit for timestamp-enabled report suites"
      - "If you send a hit with this variable to a report suite that does not support timestamps, that data is permanently lost"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linkurl.md
    quotes:
      - "Use the `linkURL` variable to override the detected URL"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/s-objectid.md
    quotes:
      - "it operates independently of the Analytics tracking object"
      - "Valid values for this variable can be any string up to 100 bytes in length"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/customerperspective.md
    quotes:
      - "specifies whether a mobile app hit occurred while the app was in the foreground or the background"
      - "It is sent to Adobe data collection as the `cp` query parameter"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/page-variables.md
    quotes:
      - "It is retired and not an available dimension in Analysis Workspace"
      - "dimension instead, which Adobe populates automatically from the visitor's geographic location"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/configuration-variables.md
    quotes:
      - "Make sure that all configuration variables are set before calling a tracking method"
      - "Avoid setting configuration variables in the"
      - "Report suite is now handled through tracking object instantiation"
      - "Current versions of AppMeasurement automatically detect the correct cookie domain"
      - "It is retired in favor of using the"
      - "Enabled or disabled previous versions of [Activity Map]"
      - "Specified the server used during the third-party to first-party cookie migration"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackingserversecure.md
    quotes:
      - "It is domain only; omit protocol, path, port, and slashes"
      - "If `s.trackingServerSecure` is blank, AppMeasurement falls back to the `s.trackingServer` value"
      - "s.trackingServerSecure = \"example.data.adobedc.net\";"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/js/migrate-from-hcode.md
    quotes:
      - "s.visitor=Visitor.getInstance("
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/visitorid.md
    quotes:
      - "variable overrides all other methods of visitor identification"
      - "Adobe advises against using this variable"
      - "Valid values include alphanumeric characters up to 100 bytes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/currencycode.md
    quotes:
      - "the entire hit is discarded causing data loss"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/charset.md
    quotes:
      - "Set this variable only if you see garbled values"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackvars.md
    quotes:
      - "variables to selectively include dimensions and metrics in"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackdownloadlinks.md
    quotes:
      - "must also be set for automatic download link tracking to work"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackexternallinks.md
    quotes:
      - "a boolean that enables or disables automatic exit link tracking"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linkleavequerystring.md
    quotes:
      - "AppMeasurement strips query strings from link tracking URLs by default"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/decodelinkparameters.md
    quotes:
      - "Adobe recommends setting this value to `true` for all new implementations"
      - "It requires AppMeasurement v2.24.0 or higher to use"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/usebeacon.md
    quotes:
      - "the next hit sent to Adobe uses the browser's `navigator.sendBeacon()` method"
      - "After a tracking call runs, this variable is reset to `false`"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/useplugins.md
    quotes:
      - "function runs just before AppMeasurement compiles and sends a hit to Adobe"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/abort.md
    quotes:
      - "variable resets to `false` after every tracking call"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/cookielifetime.md
    quotes:
      - "Cookies set by AppMeasurement typically have an expiration of 2 years"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/writesecurecookies.md
    quotes:
      - "determines if AppMeasurement sets the Secure attribute when creating a cookie"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/uselinktracksessionstorage.md
    quotes:
      - "uses session storage for link tracking data instead of the `s_sq` cookie"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackoffline.md
    quotes:
      - "If a report suite does not accept timestamped hits and this variable is enabled, that data is lost and cannot be recovered"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/offlinehitlimit.md
    quotes:
      - "If this variable is not defined, it defaults to `10`"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/offlinethrottledelay.md
    quotes:
      - "the number of milliseconds AppMeasurement waits between sending queued hits"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/collecthighentropyuseragenthints.md
    quotes:
      - "This option is available starting with version 2.23.0 of AppMeasurement.js"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/dynamicvariableprefix.md
    quotes:
      - "lets you customize the string that identifies dynamic variables"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/dynamic-variables.md
    quotes:
      - "The default dynamic variable prefix is `D=`"
      - "Values are copied server-side by Adobe data collection servers"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/activitymap-linkexclusions.md
    quotes:
      - "lets you selectively filter or exclude Activity Map data based on the text in the"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/activitymap-regionexclusions.md
    quotes:
      - "lets you selectively filter or exclude Activity Map data based on the dimension items collected"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/activitymap-regionidattribute.md
    quotes:
      - "lets you change the attribute that Activity Map looks for when determining the"
order: 1
---

AppMeasurement keeps its state on one object, by convention called `s`, created with `s_gi("rsid")`.[^1] Variables are properties of it and stay set for later hits on the same page until you change them or call `s.clearVars()`.[^2] In a request they travel under short query parameter names, which is what you see in the network panel. For the Web SDK field names, see Adobe's [XDM](https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/xdm-var-mapping.md) and [data object](https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/data-var-mapping.md) mapping tables.

## Page variables

Every query parameter in this table comes from Adobe's variable reference.[^3]

| Variable | Fills | Parameter | Limit |
|---|---|---|---|
| `pageName` | Page. If empty, the URL is used. Removed from link hits[^4] | `pageName` (`gn`) | 100 bytes[^4] |
| `pageURL` | Page URL, collected automatically. Only in Data Warehouse and data feeds, not in Workspace[^5] | `g` (overflow in `-g`) | 255 bytes in the first parameter[^3] |
| `referrer` | Referrer, overriding the browser's. Use after redirects[^6] | `r` | 255 bytes[^6] |
| `channel` | Site Section | `ch` | 100 bytes[^7] |
| `server` | Server, usually the hostname. Works like a prop[^8] | `server` (`sv`) | 100 bytes[^8] |
| `pageType` | Set to `errorPage` on error pages, and only there, to fill Pages Not Found[^9] | `pageType` (`gt`) | |
| `campaign` | Tracking Code, which behaves like an eVar[^10] | `v0` | 255 bytes[^10] |
| `events` | Success events. See [events](doc:adobe-analytics/reference/events) | `events` (`ev`) | 64 KB[^11] |
| `products` | Products string. See [ecommerce](doc:adobe-analytics/setup/ecommerce) | `products` (`pl`) | 64 KB[^12] |
| `purchaseID` | Order deduplication | `purchaseID` (`pi`) | 20 bytes[^13] |
| `transactionID` | Links a hit to offline Data Sources rows. Turn on **Transaction ID Storage** first[^14] | `xact` | 100 bytes[^14] |
| `eVar1`–`eVar250` | [eVars](doc:adobe-analytics/setup/props-and-evars) | `v1`–`v250` | 255 bytes[^15] |
| `prop1`–`prop75` | Props | `c1`–`c75` | 100 bytes[^16] |
| `list1`–`list3` | List variables | `l1`–`l3` | 255 bytes per value[^17] |
| `contextData["key"]` | Nothing until a processing rule maps it[^18] | `c.` … `.c` | 32 KB in total[^18] |
| `zip` | Zip code, unless the suite always uses the visitor's location[^19] | `zip` | 50 bytes[^19] |
| `timestamp` | Hit time. Loses the hit if the suite does not accept timestamps[^20] | `ts` | |
| `linkURL` | Overrides the clicked URL on `s.tl()` hits[^21] | `pev1` | |
| `s_objectID` | A stable Activity Map ID for a link. A global variable, not a property of `s`[^22] | `oid` | 100 bytes[^22] |
| `customerPerspective` | Foreground or background hit in a mobile app[^23] | `cp` | |
| `hier1`–`hier5`, `state` | Retired. Use eVars, and the US States dimension[^24] | `h1`–`h5`, `state` | |

The link type and name are arguments of `s.tl()`, and travel as `pe` and `pev2`.[^3]

## Configuration variables

Set these before the first tracking call, and not inside `doPlugins`.[^25]

| Variable | Does |
|---|---|
| `trackingServerSecure` | Collection domain without protocol or path, such as `data.example.com` or `example.data.adobedc.net`[^26] |
| `visitor` | The `Visitor.getInstance()` object of the ID service[^27] |
| `visitorID` | Custom visitor ID (`vid`), up to 100 bytes. Overrides every other ID; Adobe advises against it[^28] |
| `currencyCode` | Currency of the amounts on this hit (`cc`), such as `"EUR"`. An invalid code loses the whole hit[^29] |
| `charSet` | Character set (`ce`). Set it only if reports show garbled text[^30] |
| `linkTrackVars`, `linkTrackEvents` | Which variables and events travel with `s.tl()` calls[^31] |
| `trackDownloadLinks`, `linkDownloadFileTypes` | Automatic download tracking. It needs both[^32] |
| `trackExternalLinks`, `linkInternalFilters`, `linkExternalFilters` | Automatic exit-link tracking[^33] |
| `linkLeaveQueryString` | Keep query strings in link URLs; they are stripped by default[^34] |
| `decodeLinkParameters` | Stops double encoding of link names and URLs. Adobe recommends `true` for new sites (2.24.0 and later)[^35] |
| `useBeacon` | Send the next request with `navigator.sendBeacon()`; resets after each call[^36] |
| `usePlugins`, `doPlugins` | Run your function before every request.[^37] See [plugins](doc:adobe-analytics/setup/plugins) |
| `abort` | Set to `true` to cancel the next request only[^38] |
| `cookieLifetime` | Override the usual two-year cookie expiry[^39] |
| `writeSecureCookies` | Set AppMeasurement's cookies with the `Secure` flag[^40] |
| `useLinkTrackSessionStorage` | Keep Activity Map data in session storage instead of the `s_sq` cookie[^41] |
| `trackOffline` | Queue hits while offline. Loses data unless the suite accepts timestamps[^42] |
| `offlineHitLimit` | How many hits to queue; 10 by default[^43] |
| `offlineThrottleDelay` | Milliseconds between queued hits when back online[^44] |
| `collectHighEntropyUserAgentHints` | Request detailed browser client hints (2.23.0 and later)[^45] |
| `dynamicVariablePrefix` | Changes the prefix[^46] for copying values on Adobe's servers. By default it is `D=`, so `s.eVar2 = "D=v1"` copies eVar1 into eVar2[^47] |
| `ActivityMap.linkExclusions` | Filters Activity Map data by link text[^48] |
| `ActivityMap.regionExclusions` | Filters it by region[^49] |
| `ActivityMap.regionIDAttribute` | Which HTML attribute names a region[^50] |

Retired configuration variables you may still find: `account`, `cookieDomain`, `cookieDomainPeriods`, `fpCookieDomainPeriods`, `trackingServer`, `trackInlineStats`, `visitorNameSpace`, `visitorMigrationKey`, `visitorMigrationServer` and `visitorMigrationServerSecure`.[^25] `trackingServer` still has an effect: AppMeasurement falls back to it when `trackingServerSecure` is empty.[^26]
