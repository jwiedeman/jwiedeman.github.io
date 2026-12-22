---
title: User ID
summary: Call setUserId with your own stable account ID after login so Matomo can join one person's visits across devices; never send an email address, and call resetUserId on logout.
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.matomo.org/guides/tracking-javascript-guide
    quotes:
      - "lets you connect together a given user's data collected from multiple devices and multiple browsers"
      - 'You must set the user ID for each pageview, otherwise the pageview will be tracked without the user ID set.'
      - 'Typically, this ID will be an email address or a username'
      - 'it is recommended to notify Matomo by calling the resetUserId method before trackPageView'
      - "_paq.push(['appendToTrackingUrl', 'new_visit=1']);"
  - url: https://developer.matomo.org/api-reference/tracking-api
    quotes:
      - 'uid - defines the User ID for this request.'
      - 'The User ID appears in the visits log, the Visitor profile'
      - 'if there is no recent visit with this User ID, a new one will be created'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/config/global.ini.php
    quotes:
      - 'When enabled and a userId is set, then the visitorId will be automatically set based on the userId.'
      - 'enable_userid_overwrites_visitorid = 1'
      - 'datatable_archiving_maximum_rows_userid_users = 50000'
  - url: https://matomo.org/faq/reports/user-id/
    quotes:
      - 'Locate the checkbox setting labelled Replace User ID with a pseudonym'
      - 'only apply the pseudonym to visits after you have enabled this setting'
      - 'you will likely require consent from your users under regulations such as the GDPR'
      - 'check the Visitors > User IDs report'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/PrivacyManager/Config.php
    quotes:
      - "'anonymizeUserId' => ['type' => 'boolean', 'default' => false]"
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/PrivacyManager/lang/en.json
    quotes:
      - 'the User ID pseudonym still counts as personal data'
      - 'Matomo will process the User ID pseudonym using a salted hash function'
  - url: https://matomo.org/faq/new-to-piwik/how-to-exercise-user-rights-in-matomo/
    quotes:
      - 'You can search for these visits using a User ID, Visitor ID or IP address'
  - url: https://matomo.org/faq/how-to/how-do-i-configure-matomo-without-tracking-consent-for-french-visitors-cnil-exemption/
    quotes:
      - 'Matomo automatically disables the User ID feature in CNIL mode'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/js/piwik.js
    quotes:
      - "this.resetUserId = function() { configUserId = ''; };"
order: 8
---

Without a user ID, Matomo knows a browser, not a person. A customer on a phone and a laptop is two visitors. If people log in to your site, send your own identifier for them and Matomo connects their visits.[^1]

```js
_paq.push(['setUserId', 'ACCOUNT_ID']);
_paq.push(['trackPageView']);
```

Call it before `trackPageView` on every page while the person is logged in; a page view without it is stored without the ID. On logout:[^1]

```js
_paq.push(['resetUserId']);
_paq.push(['trackPageView']);
```

That keeps the same visit going. To start a new visit at logout, which is what you want on shared computers, also push `['appendToTrackingUrl', 'new_visit=1']` before `trackPageView` and `['appendToTrackingUrl', '']` after it.[^1]

From a server, send the same value in the `uid` parameter of the [Tracking HTTP API](doc:matomo/setup/server-side).[^2]

## What changes in reports

The ID appears in the Visits Log and Visitor Profile,[^2] and in the **Visitors → User IDs** report.[^4] By default Matomo also derives the visitor ID from the user ID,[^3] so visits with the same user ID count as one visitor and the unique visitor count moves toward the real number of people.

## Choose the value carefully

- Use an internal account number. Matomo's documentation suggests an email address or username,[^1] but that puts personal data in plain sight in the Visits Log.
- **Replace User ID with a pseudonym**, under [[fact:matomo#anonymize_path]], stores a salted hash instead.[^6] It is off by default[^5] and applies only to visits recorded after you turn it on.[^4] The result still counts as personal data,[^6] and the request from the browser still carries the real ID.
- A user ID makes visits searchable in GDPR Tools,[^7] which helps you answer access and deletion requests.
- Matomo says you will likely need consent for this under rules such as the GDPR.[^4] [CNIL compliance mode](doc:matomo/setup/consent#consent-free-tracking-in-france) turns the feature off.[^8]

## Pitfalls

- **Single-page apps.** The tracker keeps the user ID in memory until `resetUserId` clears it.[^9] In an app that logs out without a page reload, forgetting that call records the next person on the device under the previous person's ID.
- **Changing IDs.** Because the visitor ID is derived from the user ID, a customer whose ID changes in your system becomes a new visitor.
- **Row limit.** The User IDs report keeps up to 50,000 rows by default;[^3] see [limits](doc:matomo/reference/limits).
