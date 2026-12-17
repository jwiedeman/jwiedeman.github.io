---
title: User-ID and identity
summary: Send your own ID for signed-in people so GA4 can join their devices. Use null on sign-out, and never an email address.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9213390
  - https://developers.google.com/analytics/devguides/collection/ga4/user-id
  - https://support.google.com/analytics/answer/10976610
  - https://support.google.com/analytics/answer/9445345
  - https://support.google.com/analytics/answer/9976101
  - https://support.google.com/analytics/answer/17016975
order: 7
---

Without sign-in data, GA4 counts browsers, not people. One person with a phone and a laptop is two users. A User-ID fixes that for people who log in, and only for them.

## Send it

When the visitor is signed in, print this above the Google tag snippet:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('set', 'user_id', 'u_83f1c2');
</script>
```

| Visitor | Send |
|---|---|
| Signed in | Their ID |
| Just signed out | `null`, without quotes |
| Never signed in | Nothing |

Sending `"null"`, `"guest"` or `"0"` turns every anonymous visitor into one enormous fake user. Google warns that this can lose data permanently.

## Choose the ID

- Use an internal account number or a random ID stored with the account, up to 256 characters.
- Do not use an email, phone number or anything a third party could trace to a person.
- It must be the same on the website, in the app and in [server events](doc:google-analytics/setup/measurement-protocol).
- Do not register it as a custom dimension, and do not send it as a user property or event parameter.
- Cover it in your privacy notice. Under consent mode a User-ID is still sent when analytics consent is denied, so do not set one for people who refused.

Events earlier in the same session, before login, are joined to the user. Data collected before you started sending User-IDs is not.

## Choose how people are counted

In [[fact:google-analytics#identity_path]]:

| Option | Uses, in order |
|---|---|
| Blended | User-ID, then device ID, then modeled visitors |
| Observed | User-ID, then device ID |
| Device-based | Device ID only |

This changes reports, not collection, and you can switch back at any time. Use **Device-based** when comparing with BigQuery. The device ID is the `_ga` cookie on the web and the app instance ID in apps.

## See one person

Open **Explore** and choose **User exploration**. Raw User-IDs do not appear in standard reports. They are in the `user_id` column of the [BigQuery export](doc:google-analytics/setup/bigquery-export).

## Google signals

Google signals is a switch under **Admin → Data collection and modification → Data collection**. It uses data from people signed in to Google who allow personalized ads, mainly to fill in demographics and interests.

Many guides still say it joins devices for user counts. It is no longer one of the identity methods above. Since 15 June 2026 it also no longer controls whether advertising cookies are collected for Google Ads; [consent mode](doc:google-analytics/setup/consent) does that.
