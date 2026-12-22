---
title: Server-to-server conversions
summary: Store the tblci click ID from the landing URL and call Taboola's s2s-action address with click-id and the event name when the conversion happens; a good call returns 204.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.taboola.com/content.json#pixel/docs/s2s-overview
    quotes:
      - "To report conversions according to a third-party tracking platform"
      - "To track events recorded by your CRM system"
      - "S2S tracking is designed for attributed conversions only, not all site events"
      - "This optimization strategy requires engagement data that S2S does not collect"
      - "Only users with attributed conversions are added to audiences"
  - url: https://developers.taboola.com/content.json#pixel/docs/s2s-manual-integration
    quotes:
      - "appends the following to <em>all</em> ad URLs"
      - "A truncated (or otherwise corrupted) value will be ignored"
      - "string of variable length (approx 44 characters)"
      - "Append your custom parameter to the existing query string"
  - url: https://developers.taboola.com/content.json#pixel/docs/the-postback-url
    quotes:
      - "https://trc.taboola.com/actions-handler/log/3/s2s-action?click-id=CLICK_ID"
      - "A case-sensitive string of approx 120 chars"
      - "as shown. Otherwise, no conversions will be recorded"
      - "field under the Conversion settings - <strong>not</strong> the <code>Conversion Name</code>"
      - "(If omitted, the account default is used.)"
      - "send at least"
  - url: https://developers.taboola.com/content.json#pixel/docs/postback-url-error-codes
    quotes:
      - "value is not parsable"
      - "A successful submission returns"
      - "Server-to-server tracking via an <strong>MMP"
  - url: https://developers.taboola.com/content.json#pixel/docs/bulk-submit-s2s-conversions
    quotes:
      - "bulk-s2s-action"
      - "GET</code> request)"
      - "each JSON object to <strong>1,000 conversions"
      - "No</strong> authentication is passed"
      - "It does not indicate that valid data was received"
      - "the param values in bulk submit requests are not validated"
      - "Milliseconds since Unix Epoch"
  - url: https://developers.taboola.com/content.json#pixel/docs/conversion-dedup
    quotes:
      - "Use <strong>dual-method tracking</strong> (i.e. <em>both</em> <strong>S2S</strong> and <strong>pixel</strong>)"
  - url: https://developers.taboola.com/content.json#pixel/docs/verify-your-s2s-conversion-tracking
    quotes:
      - "param with a test value to the URL"
      - "Send the conversion event from your server using your S2S integration, including the Click ID from the test URL"
  - url: https://realize.com/help/en/articles/10660530-how-to-track-conversions-using-server-to-server-integration-s2s
    quotes:
      - "Starting from July 14, 2024, all agency accounts must be whitelisted by Taboola"
      - "If you do not use AppsFlyer as an agency, no action is required"
      - "Select the conversion Type as Event"
      - "The code you see here is NOT relevant for S2S and should be ignored"
      - "This set up is not available for self-service clients"
order: 3
---

Server-to-server (S2S) tracking sends conversions from your server instead of the browser. Use it for app installs, sales closed in a CRM, pages you cannot tag, or when another attribution tool decides what to report.[^1]

Run it beside the pixel, not instead of it, if you can. Taboola recommends both[^6] and [removes the duplicates](doc:taboola/use/attribution#duplicate-conversions). S2S alone reports only people who converted from an ad, so it builds only a small retargeting audience, and Optimize for Engagement does not work with it.[^1]

## 1. Create the rule

In Realize, open **Tracking**, click **+ New Conversion** and choose the event-based type, **Event**. Note the **Event Name**, and ignore the event code shown there, which is for the pixel.[^8]

## 2. Store the click ID

Realize adds `tblci` to every ad's landing URL. Read it when the visitor lands and save it with the session, lead or order, exactly as it came; a shortened value is ignored.[^2] Do not cap the length of the field: one Taboola page says about 44 characters,[^2] another about 120.[^3]

If your system needs another name, add it to the campaign's tracking code, for example `&tbl_click_id={click_id}`.[^2]

## 3. Call Taboola

Send a GET request[^5] when the conversion happens:[^3]

```text
https://trc.taboola.com/actions-handler/log/3/s2s-action?click-id=CLICK_ID&name=EVENT_NAME&revenue=49.90&currency=USD&orderid=ORDER-12345&quantity=1
```

| Parameter | Required | Value |
|---|---|---|
| `click-id` | Yes | The stored `tblci` value. Under any other name nothing is recorded |
| `name` | Yes | The rule's event name, not its conversion name. Case-sensitive |
| `revenue` | No | Whole or decimal number |
| `currency` | No | Three-letter code; the account's currency if left out |
| `quantity` | No | Whole number |
| `orderid` | No | Your order number. Send it with purchases |

The address follows Taboola's format; we have not sent one.

A good call returns **204**. A missing or misspelled `click-id` or `name`, or a click ID that cannot be parsed, returns **400**. Log every 400, because that conversion was not accepted. Calls sent through a mobile measurement partner such as AppsFlyer are not checked.[^4] Nor is a wrong event name among the listed checks: a well-formed call with the wrong `name` matches no rule and still looks fine.

### Many at once

`POST https://trc.taboola.com/{account-id}/log/3/bulk-s2s-action` takes up to 1,000 conversions as JSON, each with a `timestamp` in milliseconds. It always answers 204, even to invalid data, and validates nothing.[^5] Test each event through the single address first. It has no authentication,[^5] so anyone who knows your numeric account ID, a click ID and an event name can post to it.

## 4. Test it

In **Tracking → Conversions → Test Events**, expand **Server Events**, pick a campaign and generate the QR code or link. It opens your site with a test click ID. Complete the conversion, let your server send it, and watch **Events Received**.[^7]

## Limits on who can use it

Tracking S2S on a network instead of an account needs setup by your account manager and is not offered to self-service customers. Agencies that use AppsFlyer have had to be whitelisted by Taboola since July 14, 2024.[^8]
