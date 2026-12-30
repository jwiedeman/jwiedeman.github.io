---
title: "Server containers"
summary: "Work with the parts only a server container has: clients, event data, transformations and its own preview."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/intro
    quotes:
      - "Every request that comes into the container will be processed by each client in priority order, highest priority client first."
      - "The act of claiming the request prevents subsequent clients from running."
      - "it's the job of the client to package up the results and send them back to the requester"
      - "Server containers come with 2 clients included: Google Analytics and Measurement Protocol."
      - "Create a Custom Trigger that fires when the Event Name built-in variable is equal to"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/send-data
    quotes:
      - "Higher numbers run first, and the first client that matches the incoming request will become the active client for that request."
      - "In Variable Configuration, select the variable type Event Data."
      - "Set Activation Path to the path of your server's endpoint."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/dependency-serving?option=sgtm
    quotes:
      - "Select the Google Tag Manager: Web Container client type."
  - url: https://www.simoahava.com/analytics/server-side-tagging-google-tag-manager/
    quotes:
      - "In fact, there's just a single Custom trigger type."
      - "you can ensure that the tag only fires if the correct Client has claimed the incoming HTTP request"
      - "Set to the value of the first cookie that matches the name."
      - "Returns the value(s) of the header name from the incoming HTTP request."
      - "Set to the value of the first query parameter in the incoming HTTP request that matches the name."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/consent-mode
    quotes:
      - "In order for this tag to work, you need to install the Conversion Linker tag in the server container."
      - "In order for these tags to work, you need to install the Conversion Linker tag in the server container."
      - "Google product tags in the server are consent-aware and adjust the amount and kind of data they send based on the user's preferences."
      - "The Google tag sends the user's preferences to the server container by adding consent parameters to the HTTP request."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/transformations
    quotes:
      - "The Allow parameters transformation removes all event parameters that aren't explicitly specified - even values required by Google tags."
      - "Tags might not work as expected when the parameters they use are modified."
      - "You can apply a transformation to all of your tags, entire tag types or an individually selected set."
      - "You can change the default order by assigning a priority value to a transformation."
      - "To view both the original and the transformed event parameters, check Show Original."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/api
    quotes:
      - "is always safe to use as ip_override in Common Event Data"
      - "Masks the last octet of IPv4 addresses to 0"
  - url: https://www.searchenginejournal.com/google-ad-tags-in-server-side-gtm-to-get-full-ip-addresses/595807/
    quotes:
      - "will transition from container-wide IP address redaction to individual tag-level processing"
      - "Tags sending data to Google Ads, Display & Video 360, Search Ads 360 and Campaign Manager 360 will now accept the full IP address."
      - "Google Analytics tags will continue to apply IP redaction."
      - "It carries no issue date, and Google's Tag Manager release notes don't mention the change as of Nov. 3."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/debug
    quotes:
      - "The left panel lists incoming HTTP requests"
      - "The Response shows the status code, headers and body (if any) returned by the vendor endpoint."
      - "when you run your client-side container in preview mode at the same time, the hits are not bundled"
      - "The Console tab shows all errors originating from fired tags."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/cloud-run-setup-guide
    quotes:
      - "select the Console tab and make sure there are no messages asking you to update the tagging server"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/common-event-data
    quotes:
      - "These values can be retrieved using the Event Data variable or the getEventData API."
      - "The full document URL of the page."
  - url: https://www.metricowl.co.uk/article/server-side-gtm-full-ip-google-ads-2027
    quotes:
      - "An Augment event transformation that sets ip_override to that variable, applied to the tags you choose"
      - "Some third-party tags read the IP address from a request header or their own parameter rather than ip_override"
order: 11
recheck: 2027-01-11
---

A server container uses the same tags, triggers and variables as a web container, but it works on incoming requests instead of a page. This page covers daily work in one. For what it is, what it costs and how to set it up, see [server-side tagging](doc:google-tag-manager/setup/server-side).

## How a request moves through it

1. A browser or server sends a request to your tagging address.
2. **Clients** look at it in priority order. The first that recognizes it *claims* it, and the rest are skipped.[^1]
3. The client turns it into an event with **event data**: `event_name`, `client_id`, `page_location`, `value` and so on.[^11]
4. **Transformations** change what tags may see.
5. Triggers are checked and tags send data on to vendors.
6. The client answers the browser,[^1] and can set cookies.

The client is what runs the container, so a request that no client claims fires no tags. Check that first.

## Clients

New containers come with a client for Google Analytics and one for the Measurement Protocol.[^1] The **Google Tag Manager: Web Container** client, which you add yourself, serves `gtm.js`.[^3] Other vendors' clients are templates. A client responds to certain paths, so two clients for the same path compete, and the one with the higher priority number wins.[^2]

## Read values

There is no data layer and no page. Use the **Event Data** variable with a key such as `value` or `page_location`.[^2] Cookies, request headers and query parameters have their own variable types.[^4]

## Fire tags

There is one general trigger type, **Custom**.[^4] Give it conditions such as `Event Name equals purchase` and `Client Name equals GA4`. Without the client condition, the tag also fires for events that reach the container through another client.

Google Ads conversion and Floodlight tags also need a Conversion Linker tag in the server container.[^5]

## Transformations

| Type | Does | Danger[^6] |
|---|---|---|
| Allow parameters | Passes only the listed ones | Drops fields Google tags need if you forget them |
| Augment event | Adds or changes values | A tag that relies on the old value may not work |
| Exclude parameters | Removes the listed ones | A tag that needs a removed field may not work |

They run in that order unless you set a priority, and can apply to all tags, one type, or chosen tags.[^6]

## Shorten IP addresses before January 11, 2027

Until now the server container has shortened visitors' IP addresses for all tags. From January 11, 2027 it leaves that to each tag: tags for Google Ads, Display & Video 360, Search Ads 360 and Campaign Manager 360 will receive the **full** address unless you change it, while GA4 tags keep shortening it. This comes from a notice Google sent to advertisers, as reported by Search Engine Journal, which did not find it in the release notes.[^8]

To keep the address short for the other tags, publish this before that date:

1. Create a variable template that returns `getAnonymizedIpAddress()`, which sets the last part of an IPv4 address to 0.[^7]
2. Add an **Augment event** transformation that sets `ip_override` to that variable, and apply it to the tags you choose.[^12]
3. Check each tag's outgoing request in preview. Some vendors' tags read the address from a request header instead of `ip_override`.[^12]

If your privacy notice says the server removes IP addresses, this change affects it too.

## Consent

Google's tags read the consent state that arrives with GA4 requests.[^5] For other vendors' tags, read the template's documentation, and if it says nothing about consent, add a trigger condition that checks it. The server container fires on the requests it gets, whatever you blocked in the browser.

## Preview

Click **Preview** in the server container, then use the site in the same browser. For a web and a server container together, run both previews; requests then arrive one event at a time instead of bundled. The left side lists requests with their events.[^9] Useful tabs:

- **Request**: which client claimed it, the incoming request, and every outgoing request with the vendor's response.[^9]
- **Event Data**: what tags can read. Open it and tick **Show Original** to see it before transformations.[^6]
- **Console**: errors from tags,[^9] and notices that the server image is out of date.[^10]

### Find where a purchase lost its currency

Use a test order with a known currency such as `CAD`. Trace that order through each stage of the server preview. The first place the value disappears tells you which part to inspect.[^6][^9]

| Observation | Where to look |
|---|---|
| No incoming request | Check the browser's request destination and whether the web tag fired. |
| Request arrives with `CAD`, but no client claims it | Check [client selection](#clients) before changing a server tag.[^1] |
| The original event has no currency | Compare the incoming field name with the event data produced by the client. |
| **Show Original** contains `CAD` but the transformed event omits it | Check [Allow parameters and Exclude parameters](#transformations) for that tag.[^6] |
| The event contains `CAD` but the outgoing request does not | Check how the destination tag maps the currency field. |
| The outgoing request contains `CAD` | Inspect the vendor response and check the test order in the destination.[^9] |
