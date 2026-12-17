---
title: Server-to-server conversions
summary: Store the tblci click ID from the landing URL and call Taboola's s2s-action postback URL with click-id and the event name when the conversion happens, adding revenue, currency and orderid where relevant.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.taboola.com/pixel/docs/s2s-manual-integration
  - https://developers.taboola.com/pixel/docs/the-postback-url
  - https://developers.taboola.com/pixel/docs/conversion-dedup
  - https://developers.taboola.com/pixel/docs/pixel-overview
  - https://realize.com/help/en/articles/10660530-how-to-track-conversions-using-server-to-server-integration-s2s
  - https://realize.com/help/en/articles/6248618-realize-tracking-set-up-overview
order: 3
---

S2S (server-to-server) tracking sends conversions from your server instead of the browser. Use it for app installs through a measurement partner, leads qualified later in a CRM, sales on pages you cannot tag, or when an attribution platform decides what to report. Taboola recommends running it alongside the pixel, and [deduplicates](doc:taboola/use/attribution#duplicate-conversions) a conversion that arrives both ways. S2S on its own gives you no pixel audiences or retargeting.

## 1. Create the rule

In Realize, **Tracking → + New Conversion → Create conversions using code**, type **Event**, pick a category and note the **Event Name**. Ignore the event code shown; you will not use it.

## 2. Capture the click ID

Realize adds `tblci={click_id}` to every ad's landing URL. The value is a case-sensitive string of variable length; Taboola's pages put it at about 44 and about 120 characters, so do not cap its storage length. Read it when the visitor lands and store it with the session, lead or order. Pass it on exactly; a truncated value is ignored.

If your system expects another parameter name, add one in the campaign's or ad's **Tracking** field, such as `&tbl_click_id={click_id}`. Keep `{click_id}` exactly as written. Mobile measurement partners such as AppsFlyer, Adjust, Branch, Kochava and Singular usually add this for you when you choose Taboola as a partner.

## 3. Call the postback URL

When the conversion happens, request:

```text
https://trc.taboola.com/actions-handler/log/3/s2s-action?click-id=CLICK_ID&name=EVENT_NAME&revenue=49.90&currency=USD&orderid=ORDER-12345&quantity=1
```

| Parameter | Required | Notes |
|---|---|---|
| `click-id` | Yes | The stored `tblci` value. The name must be exactly `click-id` |
| `name` | Yes | The rule's event name, not its display name. Case-sensitive |
| `revenue` | No | Integer or decimal |
| `currency` | No | Three-letter code; defaults to the account currency |
| `quantity` | No | Integer |
| `orderid` | No | Your order ID. Recommended for purchases |

Format from Taboola's reference; we have not sent one. Taboola also documents error codes for failed calls and a bulk upload for many conversions at once.

## 4. Check it

Realize's S2S verification tools show received events. Confirm the event name matches exactly and that the click ID survived any redirects on the way to your landing page. Conversions are attributed only within the rule's click window, [[fact:taboola#click_window]].

Agency accounts using AppsFlyer have needed to be whitelisted by Taboola since July 2024; ask your account manager if traffic from Taboola does not appear there.
