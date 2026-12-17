---
title: User ID
summary: Call setUserId with your own stable account ID after login so Matomo can join one person's visits across devices; never send an email address, and call resetUserId on logout.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.matomo.org/guides/tracking-javascript-guide
  - https://developer.matomo.org/api-reference/tracking-api
  - https://github.com/matomo-org/matomo/blob/6.x-dev/js/piwik.js
  - https://github.com/matomo-org/matomo/blob/6.x-dev/config/global.ini.php
  - https://github.com/matomo-org/matomo/blob/5.x-dev/plugins/PrivacyManager/Config.php
  - https://matomo.org/faq/new-to-piwik/how-to-exercise-user-rights-in-matomo/
order: 8
---

Without a user ID, Matomo knows a browser, not a person. A customer on a phone and a laptop is two visitors. If people log in to your site, send your own identifier for them and Matomo links their visits.

```js
_paq.push(['setUserId', 'ACCOUNT_ID']);
_paq.push(['trackPageView']);
```

Call it before `trackPageView` on every page while the person is logged in. On logout:

```js
_paq.push(['resetUserId']);
_paq.push(['trackPageView']);
```

From a server, send the same value in the `uid` parameter of the [Tracking HTTP API](doc:matomo/setup/server-side).

## What changes in reports

The ID appears in the Visits Log, Visitor Profile and the **Visitors → User IDs** report. By default (`enable_userid_overwrites_visitorid = 1`) Matomo also derives the visitor ID from the user ID, so all visits with the same user ID share one visitor and the unique visitor count falls toward the real number of people. Visits before the person logged in stay under their old anonymous visitor.

## Choose the value carefully

- Use an internal account number. An email address or username is personal data, appears in plain text in the Visits Log and exports, and can be read by anyone with view access.
- The **Replace User ID with a pseudonym** option under [[fact:matomo#anonymize_path]] stores a hash instead. It is off by default. It protects the stored value but not the request, which still carries the real ID.
- A user ID makes visits searchable in GDPR Tools, which helps you answer access and deletion requests.
- Do not send a user ID for visitors who have not agreed to tracking where consent is required. Linking visits across devices is the kind of processing consent rules are about.

## Pitfalls

- **Single-page apps.** The tracker keeps the user ID in memory until `resetUserId` clears it. In an app that logs out without a page reload, forgetting that call records the next person on the device under the previous person's ID.
- **Changing IDs.** If your system changes a customer's ID, Matomo sees a new person from then on.
- **Row limit.** The User IDs report keeps up to 50,000 rows per period by default; see [limits](doc:matomo/reference/limits).
