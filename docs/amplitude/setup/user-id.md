---
title: "Identify users"
summary: "Call setUserId() with a permanent ID from your database at login and reset() at logout. Amplitude joins the earlier anonymous events on that device to the user. Covers tracking across domains."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/data/sources/instrument-track-unique-users
    quotes:
      - "Amplitude resolves each device ID and user ID combination to a single Amplitude ID."
      - "Passing only the device ID preserves anonymous identity but doesn't maintain session continuity."
      - "all projects must use the same variable as the user ID"
      - "Amplitude assumes the device ID is tied to that user ID in all projects"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/identity-and-sessions
    quotes:
      - "reset() doesn't start a new session, clear user properties on Amplitude's servers, or change opt-out."
      - "It sets the user ID to undefined and generates a new device ID"
      - "so the first autocaptured events carry it"
      - "User IDs and device IDs must be at least five characters, or Amplitude rejects the event."
      - "To allow shorter IDs, set minIdLength in init()."
      - "The AMP_ cookie covers one registrable domain and its subdomains"
      - "Without ampTimestamp, the parameters never expire, so a shared or bookmarked link can merge unrelated visitors into one device."
      - "ampTimestamp requires Browser SDK 2.21.1 or later."
      - "The ampDeviceId and ampSessionId parameters require Browser SDK 2.8.0 or later."
      - "The default timeout is 30 minutes."
      - "The SDK sends session_end when the next session starts, not when the user leaves."
      - "extendSession() updates the last activity time without sending an event."
  - url: https://amplitude.com/docs/get-started/identify-users
    quotes:
      - "User IDs are case-sensitive."
      - "Don't assign a user ID that might change."
      - "if you set the user ID to the string None for multiple users"
      - "events from the next person on the same device attach to the previous user"
  - url: https://amplitude.com/docs/apis/analytics/http-v2
    quotes:
      - "If an event contains a device ID or user ID that's too short, Amplitude removes the ID value from the event."
      - 'Invalid IDs that result in a 400 error "anonymous" "nil" "none" "null" "n/a" "na" "undefined" "unknown"'
  - url: https://amplitude.com/docs/data/sources/amplitude-id-assignment
    quotes:
      - "Amplitude can't merge user IDs."
      - "Amplitude assigns John the same Amplitude ID as the anonymous events"
      - "Amplitude prioritizes user IDs over device IDs when assigning an Amplitude ID."
      - "Amplitude assumes the last known user sent the anonymous event"
      - "When Amplitude detects the relationship between Amplitude IDs 8 and 9, Amplitude merges the IDs"
      - "Amplitude applies merged user mapping when you query on the dashboard."
      - "Without merged user mapping, Amplitude has observed an average change of about 5% in DAU numbers"
      - "with a higher-than-average change for web data"
      - "because the new user property values overwrite the original user property values"
  - url: https://amplitude.com/docs/admin/account-management/portfolio
    quotes:
      - "The User Mapping API endpoint lets you merge two users that Amplitude would otherwise identify by different user IDs."
  - url: https://amplitude.com/docs/data/troubleshooting/missing-data
    quotes:
      - "The user count can decrease when Amplitude merges user records."
      - "the default session timeout windows are 30 minutes for web and 5 minutes for mobile"
  - url: https://amplitude.com/docs/admin/billing-use/mtu-guide
    quotes:
      - "Amplitude also includes each test user in your MTU count"
      - "It can also happen if a user has two unlinked user IDs and uses both of them in a single month."
order: 4
---

To identify a user in Amplitude, call `setUserId()` with your own permanent ID when they log in, and `reset()` when they log out.[^2]

Amplitude counts people by **Amplitude ID**. It works that out from the **device ID**, which the SDK creates for each browser, and the **user ID**, which you set.[^1]

```javascript
amplitude.setUserId("USER_ID");   // at sign-up and every login
amplitude.reset();                // at logout
```

If the page already knows the user, pass the ID to `init("AMPLITUDE_API_KEY", "USER_ID")` instead, so that the first automatic events carry it.[^2]

## Choose the ID

- **Use a permanent ID from your database.** An email address changes, and the changed one is a new person. Amplitude cannot merge two user IDs by itself.[^5] A separate User Mapping API can link them afterwards.[^6]
- **Keep the case the same.** `Ana01` and `ana01` are two people.[^3]
- **Set nothing for visitors you do not know.** A placeholder turns them all into one person.[^3] The API refuses some outright, among them `anonymous`, `none`, `null` and `unknown`.[^4]
- **Use at least [[fact:amplitude#min_id_length]].** The browser guide says the event is rejected,[^2] and the API reference says only the ID is removed.[^4] If your user numbers are short, add a prefix, such as `user-42`, or lower the minimum with the `minIdLength` option.[^2]
- **Use the same ID in every project** of the organization. A device tied to a user in one project is tied to that user in all.[^1]

## Who gets the anonymous events

Amplitude's own examples:[^5]

| What arrives | Result |
|---|---|
| Anonymous events on a device, then John logs in | They become John's |
| Zack on two devices | One person. The user ID beats the device ID |
| Jane, then anonymous events, then Mary, on one device | The anonymous events are Jane's. Mary is a second person |
| David logs in on a new device that already has anonymous events | The two IDs are merged, and he counts once |

The third row is why `reset()` matters. Without it, the next person on that browser is counted as the last one.[^3] `reset()` clears the user ID and makes a new device ID, but does not start a new session.[^2]

The merge in the last row happens when you query in Amplitude:[^5]

- User counts for past dates can fall as people log in and are merged.[^7]
- Raw data in Redshift is not merged. Amplitude has seen daily users differ by about 5% on average for that reason, and by more on the web.
- "First" values, such as the first campaign, can be overwritten by those of the other profile.

## Across domains

The cookie covers one domain and its subdomains.[^2] To follow an anonymous visitor from `example.com` to `example-shop.com`, put both IDs in the link:

```javascript
const url = new URL("https://www.example-shop.com/cart");
url.searchParams.set("ampDeviceId", amplitude.getDeviceId() ?? "");
url.searchParams.set("ampSessionId", String(amplitude.getSessionId()));
url.searchParams.set("ampTimestamp", String(Date.now() + 60_000));
window.location.assign(url.toString());
```

This is adapted from Amplitude's guide and was not run. The second site needs no extra code: the SDK reads the parameters at `init()`. Send both IDs, because the device ID alone keeps the person but splits the session.[^1]

Do not leave out `ampTimestamp`. It makes the link expire, here after a minute. Without it, everyone who opens a shared copy of the link becomes the same visitor. It needs SDK 2.21.1, the other two 2.8.0.[^2]

## Sessions

On the web a session ends after [[fact:amplitude#session_timeout]] without an event, in the mobile SDKs after 5 minutes.[^7] For someone watching a long video, call `extendSession()` to keep it open.[^2] `session_end` is sent when the next session starts, not when the visitor leaves.[^2]

## What it does to the bill

On an [MTU plan](doc:amplitude/admin/plans#events-or-mtus) every extra identity is billed. Made-up test users count, and so does a person with two user IDs.[^8]
