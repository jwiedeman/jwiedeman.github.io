---
title: "Server containers"
summary: "Work with the parts only a server container has: clients, event data, transformations and its own preview."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.simoahava.com/analytics/server-side-tagging-google-tag-manager/
  - https://developers.google.com/tag-platform/tag-manager/server-side/intro
  - https://developers.google.com/tag-platform/tag-manager/server-side/send-data
  - https://developers.google.com/tag-platform/tag-manager/server-side/transformations
  - https://developers.google.com/tag-platform/tag-manager/server-side/debug
  - https://developers.google.com/tag-platform/tag-manager/server-side/consent-mode
  - https://developers.google.com/tag-platform/tag-manager/server-side/common-event-data
  - https://support.google.com/tagmanager/answer/18646937
  - https://developers.google.com/tag-platform/tag-manager/server-side/api
order: 11
---

A server container uses the same tags, triggers and variables as a web container, but it works on incoming requests instead of a page. This page covers daily work in one. For what it is, what it costs and how to set it up, see [server-side tagging](doc:google-tag-manager/setup/server-side).

## How a request moves through it

1. A browser or server sends a request to your tagging address.
2. **Clients** look at it in priority order. The first that recognizes it *claims* it, and the rest are skipped.
3. The client turns it into an event with **event data**: `event_name`, `client_id`, `page_location`, `value` and so on.
4. **Transformations** change what tags may see.
5. Triggers are checked and tags send data on to vendors.
6. The client answers the browser, and can set cookies.

The client is what runs the container, so a request that no client claims fires no tags. Check that first.

## Clients

New containers come with a GA4 client. Other types include Measurement Protocol, the web container client that serves `gtm.js`, and gallery templates for other vendors. A client responds to certain paths, so two clients for the same path compete and the higher priority wins.

## Read values

There is no data layer and no page. Use the **Event Data** variable with a key such as `value` or `page_location`. Cookies, request headers and query parameters have their own variable types.

## Fire tags

Use a **Custom** trigger with conditions such as `Event Name equals purchase` and `Client Name equals GA4`. Without the client condition, the tag also fires for events that reach the container through another client.

Google Ads and Floodlight tags also need a Conversion Linker tag in the server container.

## Transformations

| Type | Does | Danger |
|---|---|---|
| Allow parameters | Passes only the listed ones | Drops fields Google tags need if you forget them |
| Augment event | Adds or changes values | Tags see the new value without any sign of it |
| Exclude parameters | Removes the listed ones | Same as Allow, less likely |

They run in that order unless you set a priority, and can apply to all tags, one type, or chosen tags. To shorten IP addresses for vendors, add an Augment rule that sets `ip_override` from a variable template using `getAnonymizedIpAddress`. Google Analytics server tags already do that.

## Consent

Google's tags read the consent state that arrives with GA4 requests. For other vendors' tags, read the template's documentation, and if it says nothing about consent, add a trigger condition that checks it. The server container fires on the requests it gets, whatever you blocked in the browser.

## Preview

Click **Preview** in the server container, then use the site in the same browser. For a web and a server container together, run both previews. The left side lists requests with their events. Useful tabs:

- **Request**: which client claimed it, the incoming request, and every outgoing request with the vendor's response. The response shows how the vendor's server answered.
- **Event Data**: what tags can read. Open it and tick **Show Original** to see it before transformations.
- **Console**: errors, and notices that the server image is out of date.
