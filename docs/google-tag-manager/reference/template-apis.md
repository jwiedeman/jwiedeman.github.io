---
title: "Template permissions and APIs"
summary: "Everything sandboxed JavaScript can call in web and server templates, and the permission each ability needs."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/templates/permissions
    quotes:
      - "Automatically detected in sandboxed JavaScript, based on what APIs are used."
      - "Required by: setInWindow, copyFromWindow, callInWindow, createQueue, createArgumentsQueue"
      - "Required by: getReferrerUrl, getReferrerQueryParameters"
      - "Required by: readAnalyticsStorage"
      - "Required by: gtagSet"
      - "Defaults to only enable logging in debug/preview."
      - "Since the feature that utilizes queryKeys is still a work in progress, the ideal setting is to allow any query key."
  - url: https://developers.google.com/tag-platform/tag-manager/templates/api
    quotes:
      - "Only the APIs listed here should be expected to work with require() in sandboxed JavaScript."
      - "access_globals is required for both toPath and fromPath"
      - "access_consent permission with read access for the consent type."
      - "access_consent permission with write access for all consent types"
      - "Consent for a particular consent type is considered to be granted if the consent type has been set to 'granted' or not set at all."
      - "Deprecated. Prefer getTimestampMillis."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/permissions
    quotes:
      - "Required by: extractEventsFromMpv1, extractEventsFromMpv2, getRemoteAddress, getRequestBody, getRequestHeader, getRequestPath, getRequestQueryParameter, getRequestQueryParameters, getRequestQueryString"
      - "Required by: setPixelResponse, setResponseBody, setResponseHeader, setResponseStatus"
      - "Required by: getGoogleScript, sendEventToGoogleAnalytics, sendHttpGet, sendHttpRequest"
      - "Required by: getClientName, getContainerVersion"
      - "only secure (HTTPS) URLs are permitted"
      - "Required by: hmacSha256"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/api
    quotes:
      - "This document outlines the APIs for server-side tagging."
      - "computeEffectiveTldPlusOne"
      - "hasMessageListener"
      - "Promises are functionally equivalent to JavaScript promises."
  - url: https://developers.google.com/tag-platform/tag-manager/templates/consent-apis
    quotes:
      - "Select the Permissions tab and click Accesses consent state."
order: 6
---

Template code cannot touch the page directly. It calls these functions after `require('name')`, and nothing outside Google's list works.[^2] The editor adds the permission a function needs when it sees the call;[^1] your job is to narrow it. How to use them is in [templates](doc:google-tag-manager/use/templates).

## Web permissions

| Permission | Shown as | APIs that need it[^1] |
|---|---|---|
| `access_globals` | Accesses global variables | `setInWindow`, `copyFromWindow`, `callInWindow`, `createQueue`, `createArgumentsQueue`, and `aliasInWindow`[^2] |
| `access_consent` | Accesses consent state[^5] | Read: `isConsentGranted`, `addConsentListener`. Write: `setDefaultConsentState`, `updateConsentState`[^2] |
| `access_local_storage` | Accesses local storage | `localStorage` |
| `access_template_storage` | Accesses template storage | `templateStorage` |
| `get_cookies` | Reads cookie value(s) | `getCookieValues` |
| `get_referrer` | Reads referrer URL | `getReferrerUrl`, `getReferrerQueryParameters` |
| `get_url` | Reads URL | `getUrl`, and `getQueryParameters`[^2] |
| `inject_hidden_iframe` | Injects hidden iframes | `injectHiddenIframe` |
| `inject_script` | Injects scripts | `injectScript` |
| `logging` | Logs to console | `logToConsole` |
| `read_analytics_storage` | Reads analytics storage | `readAnalyticsStorage` |
| `read_character_set` | Reads document character set | `readCharacterSet` |
| `read_container_data` | Reads container data | `getContainerVersion` |
| `read_data_layer` | Reads data layer | `copyFromDataLayer` |
| `read_event_metadata` | Reads event metadata | `addEventCallback` |
| `read_title` | Reads document title | `readTitle` |
| `send_pixel` | Sends pixels | `sendPixel` |
| `set_cookies` | Sets a cookie | `setCookie` |
| `write_data_layer` | Writes data layer | `gtagSet` |

These need no permission: `callLater`, `decodeUri`, `decodeUriComponent`, `encodeUri`, `encodeUriComponent`, `fromBase64`, `toBase64`, `generateRandom`, `getTimestampMillis`, `getType`, `makeInteger`, `makeNumber`, `makeString`, `makeTableMap`, `parseUrl`, `queryPermission`, `sha256`, and the `JSON`, `Math` and `Object` helpers. `getTimestamp` is deprecated.[^2]

Three behaviors surprise template authors:

- `isConsentGranted` answers `true` when the consent type was never set.[^2] On a page without a consent default, a template that relies on it runs as if the visitor had agreed.
- `logToConsole` is silent on the live site unless the permission is changed; by default it logs only in preview.[^1]
- Limiting `get_url` or `get_referrer` to certain query keys is unfinished. Google advises allowing any key.[^1]

### Trace a pixel permission

In the [sample pixel template](doc:google-tag-manager/use/templates#test-an-account-id-containing-an-ampersand), the code reads an input field, encodes it and calls `sendPixel`. The network call requires `send_pixel`.[^1] Encoding the value with `encodeUriComponent` needs no additional permission.[^2]

If a template also asks to read the current URL, look for `getUrl` or `getQueryParameters` and check what the code does with the result.[^2] A field supplied directly by the person configuring the tag may already contain the value the template needs.

## Server permissions

| Permission | APIs that need it[^3] |
|---|---|
| `read_request` | `getRequestBody`, `getRequestHeader`, `getRequestPath`, `getRequestQueryParameter`, `getRequestQueryParameters`, `getRequestQueryString`, `getRemoteAddress`, `extractEventsFromMpv1`, `extractEventsFromMpv2` |
| `return_response` | `returnResponse` |
| `access_response` | `setPixelResponse`, `setResponseBody`, `setResponseHeader`, `setResponseStatus` |
| `run_container` | `runContainer` |
| `read_event_data` | `getAllEventData`, `getEventData` |
| `read_event_metadata` | `addEventCallback` |
| `send_http` | `sendHttpGet`, `sendHttpRequest`, `sendEventToGoogleAnalytics`, `getGoogleScript`. HTTPS addresses only |
| `send_pixel_from_browser` | `sendPixelFromBrowser` |
| `get_cookies`, `set_cookies` | `getCookieValues`, `setCookie` |
| `access_bigquery`, `access_firestore` | `BigQuery`, `Firestore` |
| `use_google_credentials` | `getGoogleAuth` |
| `use_custom_private_keys` | `hmacSha256` |
| `access_template_storage` | `templateDataStorage` |
| `use_message` | `addMessageListener`, `sendMessage` |
| `user_ip` | `getAnonymizedIpAddress` |
| `read_container_data` | `getClientName`, `getContainerVersion` |
| `logging` | `logToConsole` |

These need no permission:[^4]

- **Requests**: `claimRequest`, `getRequestMethod`, `isRequestMpv1`, `isRequestMpv2`
- **Privacy**: `anonymizeIp`, `sha256`, `sha256Sync`
- **Helpers**: `callLater`, `computeEffectiveTldPlusOne`, `createRegex`, `testRegex`, `generateRandom`, `getTimestampMillis`, `getType`, `hasMessageListener`, `makeInteger`, `makeNumber`, `makeString`, `makeTableMap`, `parseUrl`, `Promise`, `JSON`, `Math`, `Object`, and the same encode and decode functions as on the web

The names differ between the two sides: storage is `templateStorage` on the web and `templateDataStorage` on the server, so a web template cannot simply be pasted into a server container.

Signatures are in Google's [web](https://developers.google.com/tag-platform/tag-manager/templates/api) and [server](https://developers.google.com/tag-platform/tag-manager/server-side/api) references.
