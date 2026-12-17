---
title: "Destinations"
summary: "Connect a tool so it receives your events, and choose between cloud-mode (sent from Segment's servers) and device-mode (the tool's own script runs in the browser)."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/destinations
  - https://www.twilio.com/docs/segment/connections/event-delivery
  - https://www.twilio.com/docs/segment/connections/test-connections
  - https://www.twilio.com/docs/segment/connections/sources/custom-domain
  - https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
order: 6
---

## Connect one

1. Open **Connections** and click **Add Destination**.
2. Choose the tool, click **Configure**, pick the source and click **Next**.
3. Name it and click **Save**.
4. Enter the tool's ID or API key, check the settings, then turn the destination on. It receives nothing until you do.
5. Delete the tool's own snippet from your site if it had one.

Newer destinations are built from **mappings**: "when an event looks like this, send that". An event that matches no mapping is not sent. If a destination receives some events and not others, look there first.

## Cloud-mode or device-mode

| | Cloud-mode | Device-mode |
|---|---|---|
| Path | Browser → Segment → tool | Browser → tool, plus a copy to Segment |
| Page weight | None added | Adds the tool's script |
| Ad blockers | The tool is not blocked, but Segment can be | Either can be blocked |
| The tool's own cookies, replay, chat, surveys | No | Yes |
| Delivery report, retries, replay of old data | Yes | No |
| Deleting or suppressing a user | Applies | Suppression is bypassed |

Websites use device-mode by default where a tool offers it. Mobile sources default to cloud-mode, and server sources have no other choice.

Use cloud-mode unless the tool needs to be on the page. Chat, session recording, heatmaps, A/B tests and most ad pixels do. Segment sets only its own first-party cookies, so an ad platform that relies on reading its own cookies loses matches in cloud-mode unless you send its click ID and browser ID with the event.

## Check delivery

For cloud-mode destinations:

- **Event Tester**, a tab on the destination, sends one real event and shows the request and reply. The event appears in your live data.
- **Event Delivery** shows how many events were delivered, and the errors for those that were not.

Neither works for device-mode. Use the browser's Network tab there.

## Send through your own domain

Some blockers stop `cdn.segment.com` and `api.segment.io`. Segment offers two ways to use a subdomain of yours:

| Option | Plan | Who runs it |
|---|---|---|
| Custom Domain, by delegating a DNS subdomain | Business | Segment |
| Custom Proxy | Any | You |

Neither covers device-mode destinations, whose scripts still load from the vendor. A visitor who blocks tracking has made a choice, so do this together with [consent](doc:segment/setup/consent), not instead of it.
