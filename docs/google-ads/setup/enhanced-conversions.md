---
title: Enhanced conversions
summary: Send a hashed email, phone or address with each conversion so Google can match it to a signed-in account when the click ID is missing. One setting covers web and leads since April 2026.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/9888656
  - https://support.google.com/google-ads/answer/13258081
  - https://support.google.com/google-ads/answer/13262500
  - https://support.google.com/google-ads/answer/13802165
  - https://developers.google.com/google-ads/api/docs/conversions/enhanced-conversions/web-setup
order: 3
---

Cookies get blocked, expire or never get written. Enhanced conversions add a second way to match: the customer details typed into your checkout or form, hashed with SHA-256, matched by Google against people who were signed in to Google when they saw or clicked the ad. Google reports the result only in aggregate. For the general idea, see [enhanced conversions](doc:concepts/tracking/enhanced-conversions).

There are two uses, now under one switch:

| | For web | For leads |
|---|---|---|
| The sale happens | On your website | Later, offline, after a website lead |
| What you send | Customer data with the online conversion | Customer data with the form, then the sale by [import](doc:google-ads/setup/server-side) |

Since April 2026 the two are one account setting, and every account has been moved to it.

## Turn it on

1. Go to [[fact:google-ads#goals_settings_path]] and expand **Enhanced conversions**.
2. Tick **Turn on enhanced conversions**, read the customer data terms and click **Agree**. You are accepting Google's data processing terms for this data, so involve whoever owns privacy.
3. Choose the method: **Google tag**, **Google Tag Manager** or the API.
4. For the Google tag, open **Tag details** and choose how the tag finds the data (below).

## How the tag finds the data

| Option | How | Reliability |
|---|---|---|
| Automatic detection | The tag scans the page for things that look like an email or phone | Least effort, least reliable. You can exclude CSS selectors |
| CSS selectors or JavaScript variables | You point the tag at the fields | Breaks when the page layout changes |
| Code | You pass the values yourself | Most reliable. Takes priority if you combine methods |

The code form runs on the conversion page before the conversion event:

```javascript
gtag('set', 'user_data', {
  email: 'customer@example.com',
  phone_number: '+15035550123',
  address: {
    first_name: 'Ana',
    last_name: 'Lopez',
    street: '123 Main St',
    city: 'Portland',
    region: 'OR',
    postal_code: '97201',
    country: 'US'
  }
});
```

This is Google's documented shape with made-up values; it has not been run against a real account. Replace each value with the variable that holds it, and drop fields you do not have. Send plain values and the tag hashes them, or hash them yourself and use the `sha256_` keys Google lists.

Google needs an email, or a full name with a postal address. A phone number counts only alongside one of those. Phone numbers must be in E.164 form (`+` and country code), and `country` is a two-letter ISO code.

## Hashing it yourself

If you hash on your server or for an import, normalize first or nothing will match: trim spaces, lowercase, and for `gmail.com` and `googlemail.com` addresses remove dots in the name and anything after a `+`. Hash with SHA-256 and send a 64-character lowercase hex string. Country, region, city and postal code are not hashed.

## Consent and limits

- If the visitor denied `ad_user_data` in [consent mode](doc:google-ads/setup/consent), the tag does not send this data.
- When enhanced conversions are sent through the Google Ads API as adjustments, Google wants them within 24 hours of the original conversion.
- Google says to allow about 30 days before judging the effect in reports.
- Keep the data off the URL. A thank-you page with `?email=` in the address leaks it to every tag and log on the way.

## Check it

Run a test purchase with [Tag Assistant](https://tagassistant.google.com) open and confirm the conversion request carries user data. Google calls this validating the implementation; do it again after any checkout change.
