---
title: Identify users
summary: Call setUserId() with a stable database ID when someone logs in and reset() when they log out; Amplitude merges the device's anonymous events into that user. Covers cross-domain tracking.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/data/sources/instrument-track-unique-users
  - https://amplitude.com/docs/data/sources/amplitude-id-assignment
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/identity-and-sessions
  - https://amplitude.com/docs/admin/billing-use/mtu-guide
order: 4
---

Amplitude counts people by **Amplitude ID**, which it assigns from two IDs you control: the **device ID** (a random UUID the SDK creates per browser) and the **user ID** (your own ID for a logged-in person).

## The calls

```javascript
amplitude.setUserId("USER_ID");   // at sign-up and every log-in
amplitude.reset();                // at log-out: clears the user ID, new device ID
```

If you know the user when the page loads, pass it to `init("AMPLITUDE_API_KEY", "USER_ID")` so autocaptured events carry it from the start.

Rules:

- Use a permanent ID from your database. Amplitude cannot merge two user IDs, so an email address that changes creates a second person.
- Never give anonymous visitors a user ID, and never a shared value.
- Both IDs must be at least [[fact:amplitude#min_id_length]] long, or the event is rejected. `minIdLength` lowers this.
- Use the same kind of user ID in every project in the organization.

## How events are joined

| What arrives | Result |
|---|---|
| Device A, no user ID | New Amplitude ID for device A |
| Device A, then device A with user John | John takes device A's Amplitude ID; earlier anonymous events become his |
| User Zack on devices K and L | One Amplitude ID; the user ID wins over the device ID |
| Device R: Jane, then anonymous, then Mary | Anonymous events go to the last known user (Jane); Mary gets her own ID |
| Known user logs in on a new device that already has anonymous events | The two Amplitude IDs are merged at query time |

Two consequences matter. First, without `reset()` at log-out, the next anonymous visitor on that browser is counted as the last person who logged in. Second, merges are applied when you query in Amplitude, not in raw exports; Amplitude says unmerged data can shift daily users by around 5%.

A device ID already tied to a user ID in one project is treated as that user in every project of the organization.

## Across domains

The cookie covers subdomains of one domain, not two different domains. To follow an anonymous visitor from `example.com` to `example-shop.com`:

1. On the first site, read `amplitude.getDeviceId()` and `amplitude.getSessionId()`.
2. Add them to links to the second site as `?ampDeviceId=DEVICE_ID&ampSessionId=SESSION_ID`.
3. Initialize the SDK normally on the second site (Browser SDK 2.8.0 or later). It reads both parameters.

Passing only the device ID keeps the person but splits the session.

## Sessions

A session ends after [[fact:amplitude#session_timeout]] without an event (`sessionTimeout` changes it) and carries on across tabs and page loads on the same domain. Its ID is the start time in milliseconds. `session_end` is sent when the next session starts, not when the visitor leaves.

## Billing effect

On MTU plans, every distinct person in a month is billed once across projects. Test users with made-up IDs count too, and people who use two devices without logging in on both count twice.
