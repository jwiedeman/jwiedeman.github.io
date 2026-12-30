---
title: User-ID and identity
summary: Send your own ID for signed-in people so GA4 can join their devices. Use null on sign-out, and never an email address.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9213390
    quotes:
      - "Each user ID must be 256 characters or less."
      - "Your user ID must not contain information that a third party could use to determine a user's identity."
      - "providing appropriate notice of your use of identifiers in your Privacy Policy"
      - "Repeatedly setting a blank or dummy user ID can lead to inaccurate data (including permanent data loss)"
      - "All other values are interpreted as unique user IDs, and will be sent as such."
      - "If a user triggers events before a User-ID is set, Analytics will associate those initial events with that User-ID."
      - "Any data in your Analytics account collected and recorded prior to implementation won't be reprocessed and associated with a user ID."
      - "that information is exported to BigQuery regardless of the consent status of your users"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/user-id
    quotes:
      - "User has never signed in: Don't send the user_id parameter. User is signed-in: Send their user ID. User was signed-in, then signed out: Send null."
      - "it must only be applied as a configuration or a setting parameter (using the gtag() config or set commands"
      - "Don't set it as a custom user property"
      - "don't register it as a custom dimension in the Analytics UI. Likewise, don't pass it as an event-level parameter on individual events"
      - "To ensure the user_id is associated with the initial page view event and all subsequent events"
      - "Raw user_id values are not available as a standard dimension in standard reports or most explorations"
      - "under the column labeled Effective user ID for logged-in users"
      - "make sure your property's Reporting Identity is set to Blended or Observed"
      - "The user_id field is available in the exported data."
  - url: https://support.google.com/analytics/answer/10976610
    quotes:
      - "you must consistently assign IDs to your users and include the IDs along with the data you send"
      - "On websites, the device ID gets its value from the client ID. On apps, the device ID is the app-instance ID."
      - "Blended: By User-ID, device ID, then modeling."
      - "Observed: By User-ID, then device ID."
      - "Device based: Uses only the device ID and ignores all other IDs that are collected."
      - "You can switch between the options at any time without making any permanent impact on data."
      - "As a consequence your reports are subject to data thresholds."
      - "Google Analytics can use the following methods to unify them into a single cross-device user journey: User-ID Device ID Modeling"
  - url: https://support.google.com/analytics/answer/9445345
    quotes:
      - "In Admin, under Data collection and modification, click Data Collection."
      - "reporting data is enriched for users who have turned on Ads Personalization and signed into their Google accounts, such as demographic and interest data"
  - url: https://support.google.com/analytics/answer/9976101
    quotes:
      - "If an advertiser sets other fields, such as user_id and custom dimensions, they will be sent normally."
  - url: https://support.google.com/analytics/answer/17016975
    quotes:
      - "starting June 15, 2026, the Google Signals setting in Google Analytics admin and the Google Signals API will only control the association of your Google Analytics sourced data with signed in user information for behavioral reporting"
      - "Google Analytics will transition to using Consent Mode (within Google Ads) as the single control for data"
  - url: https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
    quotes:
      - "then Google Analytics attributes that activity to three different users"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/config
    quotes:
      - "gtag('set', 'user_id', 'id');"
order: 7
---

Without sign-in data, GA4 counts browsers, not people. One person who uses three browsers is three users.[^7] A User-ID fixes that for people who log in, and only for them.

## Send it

When the visitor is signed in, set the ID[^8] above the Google tag snippet, so the first page view carries it:[^2]

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('set', 'user_id', 'u_83f1c2');
</script>
```

The ID above is an example. Replace it with the signed-in account's own ID. This snippet has not been tested against a live property.

What to send depends on the visitor:[^2]

| Visitor | Send |
|---|---|
| Signed in | Their ID |
| Just signed out | `null`, without quotes |
| Never signed in | Nothing |

The text `"null"`, `"guest"` or `"0"` counts as a real ID, so it turns every anonymous visitor into one enormous fake user. Google warns that dummy IDs can lose data permanently.[^1]

### Check account switching on a shared device

Use two test accounts in one browser. Inspect the ID at each step, especially if signing out leaves the page open. The expected values follow Google's sign-in rules.[^2]

| Step | Expected configuration |
|---|---|
| Open a fresh browser profile | No `user_id` |
| Sign in as account A | Account A's ID |
| Sign out without reloading | Clear the ID with `gtag('set', 'user_id', null)` |
| Sign in as account B | Account B's ID, even on the same page |

If B's first action still carries A's ID, check the order of the account change and the event call. Clear or replace the old ID before recording the next action.

## Choose the ID

- Use an internal account number or a random ID stored with the account, up to 256 characters.[^1]
- Do not use an email, phone number or anything a third party could trace to a person.[^1]
- Use the same ID on the website, in the app and in [server events](doc:google-analytics/setup/measurement-protocol), or the devices will not join.[^3]
- Do not register it as a custom dimension, and do not send it as a user property or event parameter.[^2]
- Cover it in your privacy notice.[^1]

Under consent mode a User-ID is still sent when analytics consent is denied,[^5] and it reaches BigQuery whatever the visitor chose.[^1] If your policy is not to identify people who refused, your own code has to leave the ID out.

Events earlier in the same session, before login, are joined to the user. Data collected before you started sending User-IDs is not.[^1]

## Choose how people are counted

In [[fact:google-analytics#identity_path]]:[^3]

| Option | Uses, in order |
|---|---|
| Blended | User-ID, then device ID, then modeled visitors |
| Observed | User-ID, then device ID |
| Device-based | Device ID only |

This changes reports, not collection, and you can switch back at any time. The device ID is the client ID on the web and the app instance ID in apps. The first two options make reports subject to [data thresholds](doc:google-analytics/troubleshoot/why-numbers-differ#thresholds).[^3]

Use **Device-based** when comparing with a BigQuery count of `user_pseudo_id`, because both then ignore the User-ID.

## See one person

Open **Explore** and choose **User exploration**. The ID is in the column **Effective user ID**, and the property must be set to Blended or Observed. Raw User-IDs do not appear in standard reports. They are also in the `user_id` column of the [BigQuery export](doc:google-analytics/setup/bigquery-export).[^2]

## Google signals

Google signals is a switch under **Admin → Data collection and modification → Data collection**. It uses data from people who are signed in to Google and have turned on ads personalization, for example to fill in demographics and interests.[^4]

Many guides still say it joins devices for user counts. Google's list of identity methods now has only three: User-ID, device ID and modeling.[^3] Since June 15, 2026 the switch also no longer controls whether advertising cookies are collected for Google Ads; [consent mode](doc:google-analytics/setup/consent) does that.[^6]
