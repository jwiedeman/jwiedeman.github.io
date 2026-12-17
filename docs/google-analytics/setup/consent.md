---
title: Consent
summary: Tell Google's tag what the visitor agreed to with consent mode. Set defaults before the tag loads, then update them when the visitor chooses.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/tag-platform/security/guides/consent
  - https://developers.google.com/tag-platform/security/concepts/consent-mode
  - https://developers.google.com/tag-platform/security/guides/privacy
  - https://support.google.com/analytics/answer/9976101
  - https://support.google.com/analytics/answer/11161109
  - https://support.google.com/analytics/answer/14275483
  - https://support.google.com/analytics/answer/17016975
  - https://support.google.com/analytics/answer/12017362
  - https://support.google.com/analytics/answer/13544947
order: 8
---

Consent mode is not a banner. It is the message your banner sends to Google's tag. You still need a banner or consent platform, and a decision about which law applies to you. For the idea behind it, see [consent mode v2](doc:concepts/consent-and-privacy/consent-mode-v2).

## Basic or advanced

| | Basic | Advanced |
|---|---|---|
| Before a choice | Tag does not load | Tag loads with storage denied |
| After refusal | Nothing is sent | Events are sent without cookies |
| GA4 can estimate refusers | No | Yes, with enough traffic |
| Main risk | Those visits are lost completely | Data about people who refused still reaches Google |

Advanced gives fuller reports. Basic is easier to defend. Whether requests after a refusal are lawful is a legal question, so decide with whoever is responsible for privacy, not by default.

## The signals

| Signal | Controls |
|---|---|
| `analytics_storage` | GA4 cookies |
| `ad_storage` | Advertising cookies |
| `ad_user_data` | Sending user data to Google for advertising |
| `ad_personalization` | Personalized ads and remarketing |

The last three matter when the property is linked to Google Ads. Since 15 June 2026 the ads consent signals alone decide whether advertising cookies and IDs are collected. Turning off Google signals in GA4 no longer does it.

## Set it up

Most consent platforms and their Tag Manager templates do this for you. If you write it yourself, this must run **before** the Google tag:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });
</script>
```

`wait_for_update` gives a slow banner that many milliseconds to report an earlier choice. When the visitor chooses:

```javascript
gtag('consent', 'update', {
  analytics_storage: 'granted',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
```

Google does not remember the answer. Store it yourself and send the `update` on every later page. Send it on the page where the choice was made, before the visitor moves on. Use `update`, not a second `default`: the wrong command loses the start of the session, and its source becomes `(not set)`.

To deny only where a banner is shown, add `region`, and set a general default for everyone else:

```javascript
gtag('consent', 'default', { analytics_storage: 'denied', region: ['ES', 'FR', 'DE'] });
gtag('consent', 'default', { analytics_storage: 'granted' });
```

List every region your policy covers, and set all four signals. If no default is set at all, the tag behaves as if consent were given.

## What is sent after a refusal (advanced)

Events still go to Google with the page address, browser, screen size and consent state, but no visitor cookie. Any `user_id` or custom parameter you set is sent as normal. These events also appear in the BigQuery export, where each session looks like a new user.

## Modeled data

With advanced mode, GA4 can estimate the behavior of people who refused. It needs at least:

- 1,000 events a day with `analytics_storage` denied, for 7 days, and
- 1,000 daily users with it granted, for 7 of the last 28 days.

Meeting the numbers does not guarantee it. The estimates appear only with the **Blended** [reporting identity](doc:google-analytics/setup/user-id#choose-how-people-are-counted), and never in BigQuery. On a smaller site those visits are simply missing from reports.

## Check it

1. Connect your site in [Tag Assistant](https://tagassistant.google.com) and look at the consent state of each event. The default must come first, and the update after your click.
2. Refuse, then look at the browser's cookies in a fresh private window. There should be no `_ga`.
3. In GA4, **Admin → Data collection and modification → Consent settings** shows which signals arrive. Changes take 48 to 72 hours to show there.

## Other privacy settings

- **IP addresses.** GA4 derives location from them and does not store them. For EU, UK and Swiss visitors that happens on servers there. Google has announced that IP addresses will be passed, encrypted, to linked Google Ads accounts; it had not given a date when this page was checked.
- **Location and device detail** can be turned off by region in Admin. City, device model and screen size then disappear for that region.
- **Email redaction** is on by default for new properties. It is best effort, so fix [personal data in URLs](doc:concepts/consent-and-privacy/pii-exposure) at the source.
- **Full opt-out.** Set `window['ga-disable-G-XXXXXXX'] = true` before the tag loads, on every page.
