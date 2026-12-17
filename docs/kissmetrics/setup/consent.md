---
title: Consent and privacy
summary: Kissmetrics sets first-party cookies and records form fields by default and has no consent switch; load the snippet only after consent, and use Do Not Track, field exclusions and person deletion where needed.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/docs/user-privacy
  - https://support.kissmetrics.io/docs/javascript-settings
  - https://support.kissmetrics.io/docs/form-fields-we-do-not-track
  - https://support.kissmetrics.io/docs/gdpr-compliance
  - https://support.kissmetrics.io/docs/ip-blocking-and-filtering
  - https://kissmetrics.io/privacy
order: 7
---

The snippet starts tracking as soon as it loads: it sets first-party cookies (`km_ai` and others) and records the visit. Kissmetrics' help center describes no consent mode or banner integration, so control comes from when you load it.

## Wait for consent

Do not include the snippet until the visitor agrees; then insert it. Calls pushed to `_kmq` before that stay queued and are sent once the library loads, so you can record the landing visit afterwards. Kissmetrics' own example of loading conditionally checks for a cookie before calling the loader, and the same pattern works with a consent cookie.

This is our recommendation from how the queue works, not a documented Kissmetrics feature, and we have not tested it with a consent tool.

## Settings that reduce collection

| Need | How |
|---|---|
| Honor browser Do Not Track | Turn on **Respect Do Not Track Header** in [[fact:kissmetrics#js_settings_path]]. Kissmetrics warns that caching can hide the header; to be sure, leave the snippet out server-side when the header is present |
| Keep form fields out | Add class `km_ignore`, or do not use `trackSubmit`. Passwords and card-like fields are skipped automatically |
| No cookies at all | Track only from the server, identifying people yourself on each visit |
| Exclude staff | Do not load the snippet for them, or use a separate test site |

Kissmetrics also runs an opt-out page that stops its JavaScript tracking a browser on every site using Kissmetrics.

## Personal data

Kissmetrics' own examples identify people by email address, which puts the email in every report and export. Prefer a database ID and keep the email as a property, which you can then leave out.

Kissmetrics acts as a processor under GDPR; ask for a data processing agreement through support@kissmetrics.io. To erase a person, see [Delete data](doc:kissmetrics/admin/delete-data). The help center does not say where data is stored beyond Amazon Web Services, or for how long.
