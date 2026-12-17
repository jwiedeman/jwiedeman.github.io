---
title: "Template permissions and APIs"
summary: "Everything sandboxed JavaScript can call in web and server templates, and the permission each ability needs."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/tag-platform/tag-manager/templates/permissions
  - https://developers.google.com/tag-platform/tag-manager/templates/api
  - https://developers.google.com/tag-platform/tag-manager/server-side/permissions
  - https://developers.google.com/tag-platform/tag-manager/server-side/api
order: 6
---

Template code cannot touch the page directly. It calls these functions after `require('name')`. How to use them is in [templates](doc:google-tag-manager/use/templates).

## Web permissions

| Permission | Shown as | APIs that need it |
|---|---|---|
| `access_globals` | Accesses global variables | `setInWindow`, `copyFromWindow`, `callInWindow`, `createQueue`, `createArgumentsQueue` |
| `access_local_storage` | Accesses local storage | `localStorage` |
| `access_template_storage` | Accesses template storage | `templateStorage` |
| `get_cookies` | Reads cookie value(s) | `getCookieValues` |
| `get_referrer` | Reads referrer URL | `getReferrerUrl`, `getReferrerQueryParameters` |
| `get_url` | Reads URL | `getUrl`, `getQueryParameters` |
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

The permission "Accesses consent state" covers `setDefaultConsentState`, `updateConsentState`, `isConsentGranted`, `addConsentListener`.

These need no permission: `callLater`, `decodeUri`, `decodeUriComponent`, `encodeUri`, `encodeUriComponent`, `fromBase64`, `toBase64`, `generateRandom`, `getTimestampMillis`, `getType`, `makeInteger`, `makeNumber`, `makeString`, `makeTableMap`, `parseUrl`, `queryPermission`, `sha256`, and the `JSON`, `Math` and `Object` helpers.

## Server permissions

| Permission | Allows |
|---|---|
| `read_request`, `return_response` | Read the incoming request; answer it |
| `run_container`, `read_event_data`, `read_event_metadata` | Run the container with an event; read that event |
| `access_response` | Change the response |
| `send_http`, `send_pixel_from_browser` | Call other servers; make the browser send a pixel |
| `get_cookies`, `set_cookies` | Read and set cookies |
| `access_bigquery`, `access_firestore` | Use your Google Cloud data |
| `use_google_credentials`, `use_custom_private_keys` | Sign in to Google Cloud; sign data with your key |
| `access_template_storage`, `use_message`, `logging`, `read_container_data`, `user_ip` | Template memory, messages between templates, logging, container details, the visitor's IP address |

## Server APIs

- **Request**: `claimRequest`, `getRequestBody`, `getRequestHeader`, `getRequestMethod`, `getRequestPath`, `getRequestQueryParameter`, `getRequestQueryParameters`, `getRequestQueryString`, `getRemoteAddress`, `getCookieValues`
- **Events**: `runContainer`, `getAllEventData`, `getEventData`, `extractEventsFromMpv1`, `extractEventsFromMpv2`, `isRequestMpv1`, `isRequestMpv2`, `addEventCallback`, `getClientName`
- **Response**: `returnResponse`, `setResponseBody`, `setResponseHeader`, `setResponseStatus`, `setPixelResponse`, `setCookie`
- **Sending**: `sendHttpRequest`, `sendHttpGet`, `sendEventToGoogleAnalytics`, `sendPixelFromBrowser`, `getGoogleScript`
- **Data**: `BigQuery`, `Firestore`, `templateDataStorage`, `getGoogleAuth`
- **Hashing and privacy**: `sha256`, `sha256Sync`, `hmacSha256`, `anonymizeIp`, `getAnonymizedIpAddress`
- **Helpers**: `callLater`, `computeEffectiveTldPlusOne`, `createRegex`, `testRegex`, `getContainerVersion`, `getTimestampMillis`, `getType`, `generateRandom`, `logToConsole`, `makeInteger`, `makeNumber`, `makeString`, `makeTableMap`, `parseUrl`, `Promise`, `JSON`, `Math`, `Object`, `Messages`, and the encode and decode functions

Signatures are in Google's [web](https://developers.google.com/tag-platform/tag-manager/templates/api) and [server](https://developers.google.com/tag-platform/tag-manager/server-side/api) references.
