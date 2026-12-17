---
title: Click IDs and cookies
summary: Snap adds ScCid to ad landing pages and the pixel keeps a first-party _scid cookie; send them as sc_click_id and sc_cookie1 with every server event.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Conversions-API/UsingTheAPI
  - https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
order: 5
---

## ScCid

When someone swipes up or clicks a Snapchat ad, Snap appends `ScCid` to the destination address:

```
https://www.example.com/landing?utm_source=snapchat&ScCid=7b3a7917-a82a-47e8-9728-e1b3b045abb2
```

The value after `ScCid=` is the click ID. Redirects or forms that drop the query string lose it.

## _scid

The pixel stores a first-party cookie, `_scid`, on your domain. Its value identifies the browser on your site. Snap does not state its lifetime in the developer documentation we read.

## Send both with server events

| Server field | Value |
|---|---|
| `sc_click_id` | The `ScCid` value |
| `sc_cookie1` | The `_scid` cookie value |
| `external_id` | Your own cookie or customer ID, if you do not use the pixel. Hashing recommended |

None of the first two is hashed. You can also skip `sc_click_id` and send the full landing address, including `ScCid`, as `event_source_url`; Snap extracts the click ID itself.

Later events in the same visit happen on pages without `ScCid`. Store the click ID when the visitor lands, in a cookie or session, and send it with every event in that session. Sending `sc_cookie1` or `external_id` as well lets Snap connect the click to actions on later pages. Snap says these parameters are optional but can significantly improve matching.
