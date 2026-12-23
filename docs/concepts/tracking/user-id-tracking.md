---
title: "User IDs"
group: "Identity and attribution"
order: 3
summary: "Sending your own ID for signed-in people: which ID to choose, what each tool does with earlier activity, and how logout and placeholder values merge strangers."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/tracking-methods/id-management/identifying-users-simplified
    quotes:
      - "Mixpanel will retroactively set the $user_id on any prior events with the user's $device_id"
      - "you cannot merge 2 $user_ids or change a $user_id, so if the user changes their email, they will count as a separate user"
      - "Each $device_id can be mapped to only one $user_id."
      - "to prevent the unintentional merging of multiple users sharing one device"
  - url: https://posthog.com/docs/product-analytics/identify
    quotes:
      - "looking up by either ID surfaces the user's full event history, from before and after they logged in"
      - "all of those users are grouped together into a single user due to shared cookies between sessions"
      - "Backend SDKs have no concept of an anonymous session"
  - url: https://posthog.com/docs/product-analytics/identity-resolution
    quotes:
      - "PostHog silently rejects certain distinct IDs during person merges."
      - "null, undefined, None, 0, anonymous, guest"
      - "It can't infer that two IDs belong to the same person."
  - url: https://amplitude.com/docs/data/sources/instrument-track-unique-users
    quotes:
      - "Send a stable user ID as soon as a person authenticates so anonymous events on the same device merge into one profile"
      - "Don't assign anonymous users a user ID."
  - url: https://amplitude.com/docs/get-started/identify-users
    quotes:
      - "reset clears the user ID and generates a new device ID"
      - "Amplitude assumes all those users are the same user"
      - "Otherwise, events from the next person on the same device attach to the previous user."
  - url: https://matomo.org/faq/how-to/how-are-requests-with-a-user-id-tracked/
    quotes:
      - "all subsequent actions are linked to the User ID and not the Visitor ID"
      - "by default, the User ID is remembered for the entirety of the visit"
      - "As a result, the visits log splits for each ID."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/user-id
    quotes:
      - "User was signed-in, then signed out: Send null."
      - "User has never signed in: Don't send the user_id parameter."
      - "or the quoted words \"null\" or"
      - "you must declare your data layer and push the user_id above (before) the Google Tag Manager container snippet"
  - url: https://segment.com/docs/connections/spec/best-practices-identify/
    quotes:
      - "We do not recommend using simple email addresses or usernames as a user ID, as these can change over time."
      - "Segment recommends that you use a unique user identifier (UUID) that won't change for your userId."
  - url: https://gdpr-info.eu/recitals/no-26/
    quotes:
      - "Personal data which have undergone pseudonymisation, which could be attributed to a natural person by the use of additional information should be considered to be information on an identifiable natural person."
  - url: https://raw.githubusercontent.com/matomo-org/matomo/5.x-dev/config/global.ini.php
    quotes:
      - "When enabled and a userId is set, then the visitorId will be automatically set based on the userId."
      - "enable_userid_overwrites_visitorid = 1"
---

Without sign-in data, analytics counts browsers: one person with a phone and a laptop is two users. A user ID is a value from your own database that you send once someone logs in, so their devices can be joined. It does nothing for people who never log in, so it only pays off on sites where a good share of visitors do.

## Choose an ID that never changes

Use the account's database key, or better, a random UUID stored with the account. Segment recommends a UUID and advises against email addresses and usernames, because people change them.[^8] In Mixpanel projects on Simplified ID Merge that mistake is permanent: two user IDs cannot be merged and an ID cannot be changed, so a new email address becomes a new user.[^1]

An email address in the ID field also puts [personal data](doc:concepts/consent-and-privacy/pii-exposure) in every event. A random ID is safer, but not anonymous. Your database links it to a person, so under the GDPR it is still personal data.[^9] Mention it in your privacy notice, and include analytics when you answer a deletion request.

Use the same ID on the website, in the app and in server events. Tools do not guess. As PostHog puts it, it cannot infer that two IDs belong to one person.[^3]

## What happens to activity before login

| Tool | Earlier anonymous events on that device |
|---|---|
| Mixpanel (Simplified ID Merge) | Joined to the user, including past events. A device can belong to only one user[^1] |
| PostHog | Joined; the full history shows under either ID[^2] |
| Amplitude | Merged into the user's profile on the same device[^4] |
| Matomo | Not joined by default. The visitor ID is replaced by one made from the user ID,[^10] so the visits log splits at login into an anonymous part and a known part[^6] |

Google Analytics has its own rules in [User-ID and identity](doc:google-analytics/setup/user-id). Check this before you build a sign-up funnel: if the tool does not join the two halves, everyone appears to drop out at the login page.

Try it in a separate test project first, because a wrong join mixes two people's histories.

## Handle logout, or strangers merge

On a shared computer, the next person inherits the last person's ID unless you clear it.

- **Mixpanel, PostHog and Amplitude:** call `reset()` on logout.[^1][^2][^5]
- **Google Analytics:** send `null`, the value and not the word in quotes.[^7]
- **Matomo:** keeps the ID until the visit ends unless you reset it.[^6]

Clear it on automatic logout too, when the session expires on the server. The cost is that the same person browsing after logout counts as someone new.

## Never send a placeholder

If the code sends `guest`, `0` or `undefined` for people who are not logged in, a tool that accepts it, such as Amplitude, treats all of them as one enormous user.[^5] PostHog refuses to merge a list of such values, without an error message.[^3] Amplitude and Google both say to send no ID for anonymous visitors.[^4][^7]

```javascript
// userId comes from your server: a string when signed in, otherwise null
if (typeof userId === 'string' && userId !== '') {
  analytics.identify(userId);
}
```

`analytics.identify` stands for your tool's own call. To find existing damage, list users by number of events. A placeholder is at the top, with activity from many countries at once.

## Send it early, on every page

An ID that arrives after the first event leaves that event anonymous. With Google Tag Manager, put the ID in the data layer above the container snippet.[^7] In a single-page app, send it right after login succeeds, because no page load follows.

Setup for each tool: [Google Analytics](doc:google-analytics/setup/user-id), [Mixpanel](doc:mixpanel/setup/user-id), [Amplitude](doc:amplitude/setup/user-id), [PostHog](doc:posthog/setup/user-id), [Matomo](doc:matomo/setup/user-id), [Heap](doc:heap/setup/user-id), [Segment](doc:segment/setup/identify-users), [Adobe Analytics](doc:adobe-analytics/setup/identity).
