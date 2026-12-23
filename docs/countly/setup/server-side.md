---
title: Server-side tracking
summary: Send events to the /i endpoint of your Countly server with the app key and the user's device ID, or use the Node.js or Java SDK. Set a timestamp for anything not happening now.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/360037092072.json
    quotes:
      - "requests are available through the Countly Server API."
      - "The parameters listed below are mandatory for"
      - "10-digit UTC timestamp for recording past data."
      - "metrics can only be sent together with the"
      - "extends a user’s session duration for the"
      - "parameter may only be used with the"
      - "(Mandatory, Integer)"
      - "Your account’s API Key, which may be obtained from your account"
  - url: https://countly.com/flex
    quotes:
      - "iOS, Android, Web, Flutter, React Native, Unity, Node.js, Java, Windows, C++."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/31546388341916.json
    quotes:
      - "if applicable, how long the event took"
      - '\"dur\": 28,\n    \"segmentation\"'
  - url: https://countly.com/learn/server-side-event-tracking
    quotes:
      - "If the server sends its own ID, its events become a second, empty user."
      - "A nightly job that sends without a timestamp puts a day of orders at 2 a.m."
      - "Not unless you send session requests."
      - "many at once as a bulk request, each with its own timestamp"
      - "Yes, by sending past events with their original timestamps, in bulk requests."
      - "If the app and the server both send the same purchase, revenue doubles."
      - "Screens, taps and app crashes are best recorded on the device."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30226697504412.json
    quotes:
      - "Search matches the device identifier only."
      - "A rule is the one thing that can accept a request and still discard its contents."
      - "It is per project, because a request carries an app key"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30226651799708.json
    quotes:
      - "Set a salt on the project and configure the same value in the SDK, and the server will only accept requests signed with it."
      - "It identifies a sender, it does not authenticate one."
order: 5
---

Every SDK talks to one HTTP API on your Countly server: `/i` for writes and `/o` for reads.[^1] There are server SDKs for Node.js and Java.[^2] From anything else, call the API.

```sh
curl -G "https://your-countly-server.example/i" \
  --data-urlencode "app_key=YOUR_APP_KEY" \
  --data-urlencode "device_id=user-48213" \
  --data-urlencode "timestamp=1765880400" \
  --data-urlencode 'events=[{"key":"Subscription Renewed","count":1,"sum":120,"segmentation":{"plan":"pro"}}]'
```

Built from the documented parameters; we have not run it.

| Parameter | Meaning[^1] |
|---|---|
| `app_key` | Required. The app's key, not your account's API key |
| `device_id` | Required. The ID the app or site uses |
| `events` | JSON array. `key` and `count` are required; `sum` and `segmentation` are optional. `dur` is the duration in seconds[^3] |
| `timestamp` | 10-digit Unix time |
| `begin_session`, `session_duration`, `end_session` | Session requests |
| `metrics`, `ip_address` | Device details and the user's IP address. Only valid together with `begin_session` |

## Four ways it goes wrong

- **A different ID.** If the server sends its own ID, its events land on a second, empty user.[^4] Send the ID the site or app has [set at login](doc:countly/setup/identify-users#at-login).
- **No timestamp.** Everything a nightly job sends is dated at the moment the job ran.[^4]
- **The same event from both sides.** If the app and the server both report a purchase, revenue doubles.[^4] Send from the server what only it knows for certain, such as payments, refunds and renewals, and nothing the app already sends.
- **Expecting sessions.** Server events do not count as sessions unless you send session requests.[^4]

Many events can go in one bulk request, each with its own timestamp. That is also how to load history from another system.[^4]

## Protect the endpoint

The app key identifies a sender but does not authenticate it, and it is readable in every web page. If you set a **salt** on the app, the server accepts only requests signed with it.[^6] The setting covers the whole app, so your website's SDK then needs the same salt, where visitors can read it. The sample above would also need a checksum.

## Check it

Open the app's **Incoming Data** log and search for the device ID, the only thing it can search by. If the request is there but the event is not in reports, look for a filtering rule that accepted the request and dropped the event.[^5]
