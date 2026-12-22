---
title: "Destinations"
summary: "Connect a tool so it receives your events, and choose between cloud-mode (sent from Segment's servers) and device-mode (the tool's own script runs in the browser)."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/destinations
    quotes:
      - 'Choose the Destination you want to add and click Configure.'
      - 'Configure the settings and enable your destination on the destination settings page.'
      - 'Segment prevents any data from reaching the destination'
      - 'Translation is done on the Segment servers, keeping your page size, method count, and load time small.'
      - 'send some data directly downstream to a tool and some data to Segment as two parallel data streams'
      - 'Increased site or app performance. Unaffected by ad blockers'
      - 'you can benefit from Segment''s system features, like retries, replays, warehouses, privacy blocking, filtering, and more'
      - 'Segment website sources use device-mode by default'
      - 'from Segment''s S3 logs into downstream destinations which accept cloud-mode data'
      - 'By default, destinations configured on a mobile source send their data directly to the Segment servers'
      - 'If you use Server source libraries, they only send data directly to Segment in Cloud-mode.'
      - 'A/B testing, displaying user surveys, live chat, in-app notifications, heatmapping'
      - 'replays are available on request for Business Tier customers'
      - 'Segment only uses first-party cookies and doesn''t share cookies with partners'
      - 'aren''t enough to generate view-through attribution in ad networks'
  - url: https://www.twilio.com/docs/segment/connections/destinations/actions
    quotes:
      - 'You must configure and enable at least 1 mapping to handle a connected source''s event(s)'
      - 'the destination won''t send any events'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/quickstart
    quotes:
      - 'remove the Google Analytics snippet from your site source code to prevent sending the data twice'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
    quotes:
      - 'use plugins or browser settings to block third-party scripts, including Segment'
      - 'This changes the URL that Segment loads from (cdn.segment.com) and the outgoing requests generated when events are triggered (api.segment.io).'
  - url: https://www.twilio.com/docs/segment/privacy/user-deletion-and-suppression
    quotes:
      - 'Data sent to device-mode destinations cannot be suppressed'
  - url: https://www.twilio.com/docs/segment/connections/event-delivery
    quotes:
      - 'This feature is only available for server side integrations (also known as cloud-mode destinations).'
      - 'Not available for Warehouses or Amazon S3'
      - 'If this number is higher than zero, you will see the reasons for this failure in the errors table below.'
  - url: https://www.twilio.com/docs/segment/connections/test-connections
    quotes:
      - 'The Event Tester sends a real event that appears in your end tool alongside your existing data.'
      - 'The Event Tester is only available for server-side, cloud-mode integrations.'
      - 'Click the Event Tester tab.'
      - 'You can inspect both the request sent from Segment and the response you receive back from the destination.'
      - 'Events passed into the Event Tester bypass destination filters.'
  - url: https://www.twilio.com/docs/segment/connections/sources/custom-domain
    quotes:
      - 'Custom Domain is only available to Business Tier customers'
      - 'It uses a DNS subdomain that you delegate to Segment.'
      - 'Customers are responsible for maintaining their own proxy infrastructure.'
      - 'Available to all Segment users.'
      - 'device-mode destinations require that the destination''s native scripts are loaded onto the client'
      - 'Segment routes traffic through that domain and does not preserve the original end-user''s IP address'
      - 'Segment recommends configuring Custom Domain alongside Consent Management'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/custom-proxy
    quotes:
      - 'You cannot use custom proxy setup for Analytics.js CDN or Tracking API with device-mode destinations'
order: 6
---

## Connect one

1. Open **Connections** and click **Add Destination**.
2. Choose the tool, click **Configure**, pick the source and click **Next**.
3. Name it and click **Save**.
4. Enter the tool's ID or API key, check the settings, then turn the destination on. It receives nothing until you do.[^1]
5. Delete the tool's own snippet from your site if it had one, or its data arrives twice.[^3]

Newer destinations, called Actions, are built from **mappings**: "when an event looks like this, send that". An event that no enabled mapping matches is not sent.[^2] If a destination receives some events and not others, look there first.

## Cloud-mode or device-mode

| | Cloud-mode | Device-mode |
|---|---|---|
| Path | Browser → Segment → tool | Browser → tool, plus a copy to Segment[^1] |
| Page weight | None added | Adds the tool's script[^1] |
| Ad blockers | The tool is not blocked,[^1] but Segment can be[^4] | Either can be blocked[^4] |
| Chat, surveys, A/B tests, heatmaps | Usually not | Yes[^1] |
| Delivery report | Yes | No[^6] |
| Retries and replay of old data by Segment | Yes. Replay is Business only | No[^1] |
| Suppressing a user | Applies | Bypassed[^5] |

Websites use device-mode by default. Mobile sources default to cloud-mode, and server sources have no other choice.[^1]

Use cloud-mode unless the tool needs to be on the page. Advertising is the awkward case: Segment sets only first-party cookies and does not share them, and says its own data is not enough for view-through attribution in ad networks. A pixel that must do that has to load in the browser.[^1]

## Check delivery

For cloud-mode destinations:

- **Event Tester**, a tab on the destination, sends one real event and shows the request and reply. The event appears in your live data. It ignores [destination filters](doc:segment/use/filter-data), so a passing test does not prove that a filter lets the event through.[^7]
- **Event Delivery** shows how many events were delivered, and the reasons for those that were not. It does not cover warehouses or Amazon S3.[^6]

Neither works for device-mode.[^6][^7] Use the browser's Network tab there.

## Send through your own domain

Some blockers stop `cdn.segment.com` and `api.segment.io`.[^4] Segment offers two ways to use a subdomain of yours:[^8]

| Option | Plan | Who runs it |
|---|---|---|
| Custom Domain, by delegating a DNS subdomain | Business | Segment |
| Custom Proxy | Any | You |

Neither covers device-mode destinations, whose scripts still load from the vendor.[^8][^9] Custom Domain also loses the visitor's IP address: events show the address of the domain's edge server instead, which breaks location reports that rely on it.[^8]

A visitor who blocks tracking has made a choice. Segment itself recommends setting this up together with [consent](doc:segment/setup/consent).[^8]
