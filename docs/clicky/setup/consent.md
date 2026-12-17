---
title: Consent and privacy
summary: Clicky's default visitor privacy anonymizes IPs and sets no tracking cookies for everyone; you can narrow it to EEA and Brazil visitors or turn it off, and flag consenting visitors with visitor_consent.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/faq/privacy
  - https://clicky.com/help/faq/privacy/gdpr
  - https://clicky.com/help/custom
  - https://clicky.com/help/faq/features/cookies
  - https://clicky.com/help/faq/privacy/tools
order: 6
---

## The setting

**Visitor privacy** is chosen on your user preferences page and applies to every site in the account.

| Option | Effect |
|---|---|
| All visitors (default) | Anonymized IPs, no tracking cookies, service-wide opt-out honored, for everyone |
| Brazil and EEA visitors | Privacy applied only to visitors located there by IP; Clicky says its country lookup is 99.8% accurate |
| No visitors | Full IPs and tracking cookies for everyone. Clicky suggests this mainly for fraud prevention and security, citing GDPR Recital 47 |

With privacy off, cookies improve unique and returning visitor counts, keep campaigns and referrers for 30 days, remember `username`, `name` and `email`, and make heatmap sampling consistent per session. Visitors on VPNs such as iCloud Private Relay always have the full IP logged, since it is not theirs.

## Consent per visitor

Keep the default, and when a visitor accepts tracking in your banner, add this before the tracking code on their pages:

```js
var clicky_custom = clicky_custom || {};
clicky_custom.visitor_consent = 1;
```

That visitor then gets full IPv4 logging and cookies. Clicky notes that EEA law requires reminding visitors of consent at least every six months and making withdrawal easy. Sample follows Clicky's documentation; we have not run it.

## Other switches

| Option | Effect |
|---|---|
| `clicky_custom.cookies_disable = 1` | No tracking cookies, whatever the account setting |
| `clicky_custom.sticky_data_disable = 1` | No 30-day cookies for campaigns, referrers or custom data |
| `clicky_custom.heatmap_disable = 1` | No heatmap data from this page |

Custom data such as usernames or emails is personal data even with privacy on; disclose it in your privacy policy. To export or delete a person's data, see [Delete data](doc:clicky/admin/delete-data).
