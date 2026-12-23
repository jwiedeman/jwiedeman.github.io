---
title: Consent and privacy
summary: "Clicky's default visitor privacy anonymizes IPs and sets no tracking cookies for everyone; you can narrow it to EEA and Brazil visitors or turn it off, and flag consenting visitors with visitor_consent."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/faq/privacy
    quotes:
      - "Anonymized IP addresses No tracking cookies Service-wide opt out system"
      - "You can choose which visitors to apply full privacy to, via your user preferences page. This setting will apply to all websites in your account."
      - "Only choose this option if you are outside of these territories. We use geolocation software that is 99.8% accurate on the country level"
      - "If you use Clicky to help prevent fraud and abuse and/or maintain information security, choose this option."
      - "your privacy policy should state which analytics services you use and what kind of Personal Data you log to those services"
      - "For visitors using VPNs such as Apple's iCloud Private Relay , we will always log the full IP address"
  - url: https://clicky.com/terms/privacy
    quotes:
      - "No tracking cookies are used with the default visitor privacy settings."
      - "If privacy is disabled, the following cookies may be used to enhance tracking"
      - "Stores external referrer for 30 days"
      - "A random integer generated upon someone's first visit to a website, for identifying unique visitors as accurately as possible. Stored for 1 year."
      - "These cookies cache certain custom data keys for 30 days"
      - "With this cookie, we are able to make the randomness be per visitor instead of per page view. Expires after 10 minutes."
      - "we are considered simply a \"Data Processor\" per the GDPR"
      - "Referrer User agent Screen resolution Language x/y coordinates of mouse events"
  - url: https://clicky.com/help/custom
    quotes:
      - "This will override your default visitor privacy settings and enable logging of full IPv4 addresses and use of tracking cookies."
      - "How you obtain and keep track of a visitor's consent is up to you"
      - "EEA law requires that you remind your visitors of this consent at least every 6 months"
      - "Disables all tracking cookies. Automatically set if visitor privacy is on, but you can manually set as well."
      - "Set this option to disable saving certain types of data in cookies, without disabling cookies entirely."
      - "If there are any specific pages on your website that you do NOT want to log any heatmap data, set this variable."
  - url: https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_202005_consent_en.pdf
    quotes:
      - "There is no specific time limit in the GDPR for how long consent will last."
      - "Article 7(3) of the GDPR prescribes that the controller must ensure that consent can be withdrawn by the data subject as easy as giving consent and at any given time."
  - url: https://clicky.com/help/plugins-browser
    quotes:
      - "A global opt-out of Clicky tracking is also available to all users, no account necessary."
  - url: https://clicky.com/help/faq/features/visitors/uniques
    quotes:
      - "Clicky calculates uniques on a daily basis only."
      - "otherwise falls back on the anonymized IP address and a few other properties"
  - url: https://clicky.com/terms
    quotes:
      - "You agree to add text similar to the examples below to the privacy policy of all websites with which you utilize the Service"
      - "any personal data that may be logged"
order: 6
---

## The setting

**Visitor privacy** is chosen on your user preferences page and applies to every site in the account:[^1]

| Option | Effect |
|---|---|
| All visitors (default) | Anonymized IPs, no tracking cookies and a service-wide opt-out, for everyone |
| Brazil and EEA visitors | Privacy only for visitors located there by IP address, which Clicky calls 99.8% accurate by country. Clicky says to choose it only if you are outside those territories yourself |
| No visitors | Full IPs and tracking cookies for everyone. Clicky suggests it for fraud prevention and security |

Visitors behind a VPN such as iCloud Private Relay always have the full address logged, because it is not theirs.[^1]

Even with privacy on, Clicky logs page addresses and titles, clicked links, referrer, user agent, language, screen resolution and mouse coordinates,[^2] and counts each day's unique visitors from the anonymized IP and a few other properties.[^6] No cookie does not mean no processing. Whether you need consent depends on your country's rules; see [cookie consent](doc:concepts/consent-and-privacy/cookie-consent). Under the GDPR Clicky calls itself a data processor,[^2] which leaves the decision with you.

## Cookies set when privacy is off

The privacy policy lists these among others:[^2]

| Purpose | Kept for |
|---|---|
| A random visitor ID, to count uniques | 1 year |
| Referrer and campaign of the visit | 30 days |
| Some custom data, such as the username | 30 days |
| Heatmap sampling, so a whole visit is in or out | 10 minutes |

## Consent per visitor

Keep the default, and when a visitor accepts tracking in your banner, add this before the tracking code on their pages:

```js
var clicky_custom = clicky_custom || {};
clicky_custom.visitor_consent = 1;
```

That visitor then gets full IPv4 logging and cookies.[^3] Keeping track of the choice is your job:[^3] your banner has to store it and print this line on each page. The sample follows Clicky's documentation; we have not run it.

Clicky's help says EEA law requires a reminder at least every six months.[^3] The GDPR itself sets no such period, according to the European Data Protection Board. What it does require, in Article 7(3), is that withdrawing is as easy as giving consent.[^4]

## Other switches

| Option | Effect |
|---|---|
| `clicky_custom.cookies_disable = 1` | No tracking cookies, whatever the account setting |
| `clicky_custom.sticky_data_disable = 1` | No 30-day cookies for campaigns, referrers or custom data |
| `clicky_custom.heatmap_disable = 1` | No heatmap data from this page |

Set them before the tracking code.[^3]

Whatever you choose, Clicky's terms require your privacy policy to name Clicky and say what personal data you log.[^7] Visitors who want out of Clicky on every site can install its browser extension, no account needed.[^5] To export or delete one person's data, see [Data retention and deletion](doc:clicky/admin/delete-data).
