---
title: "Click IDs and cookies"
summary: "Snap adds ScCid to ad landing pages and the pixel keeps a first-party _scid cookie; send them as sc_click_id and sc_cookie1 with every server event."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/UsingTheAPI
    quotes:
      - "the query parameter, &ScCid= is appended to the outgoing URL"
      - "The Click ID value would be 7b3a7917-a82a-47e8-9728-e1b3b045abb2"
      - "the Conversions API will automatically extract the click ID and associate it with the event"
      - "This value should also be stored in any preferred method to be used on all subsequent events, on all pages, for that session."
      - "The sc_cookie1 parameter should contain the _scid cookie value."
      - "If you are not using the Snap Pixel and have your own cookie, you can pass your cookie ID into the external_id field."
      - "including one of these parameters can significantly improve matching performance"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
    quotes:
      - "you can access a 1st party cookie by looking at the _scid value under your domain"
      - "doing so will increase your user match rate. Do not hash"
      - "some other identifier. Hashing recommended"
      - "Using this ID improves ad measurement performance."
  - url: https://www.snap.com/privacy/cookie-information
    quotes:
      - "Updated On: August 14, 2026"
      - "Used to help identify a visitor.\n1 year"
order: 5
---

## ScCid

When someone swipes up on or clicks a Snapchat ad, Snap appends `ScCid` to the destination address:[^1]

```
https://www.example.com/landing?utm_source=snapchat&ScCid=7b3a7917-a82a-47e8-9728-e1b3b045abb2
```

The value after `ScCid=` is the click ID. Redirects or forms that drop the query string lose it. The parameter name has capitals, so code that looks for `sccid` in a case-sensitive way misses it.

## _scid

The pixel stores a first-party cookie, `_scid`, on your domain.[^2] Its value identifies the browser on your site. Snap's developer documentation gives no lifetime. Snap's cookie list for its own websites gives 1 year,[^3] which may not match what the pixel sets on yours. For your cookie notice, read the real expiry in the browser's developer tools.

## Send both with server events

| Server field | Value |
|---|---|
| `sc_click_id` | The `ScCid` value, not hashed |
| `sc_cookie1` | The `_scid` cookie value, not hashed[^2] |
| `external_id` | Your own cookie or customer ID, if you do not use the pixel.[^1] Hashing recommended[^2] |

You can also skip `sc_click_id` and send the full landing address, including `ScCid`, as `event_source_url`; Snap extracts the click ID itself.[^1]

Later events in the same visit happen on pages without `ScCid`. Store the click ID when the visitor lands and send it with every event in that session.[^1] Storing it is [subject to consent](doc:snapchat-ads/setup/consent) like any other tracking cookie. Adding `sc_cookie1` or `external_id` lets Snap connect the click to actions on later pages. Snap calls these parameters optional but says they can significantly improve matching.[^1]
