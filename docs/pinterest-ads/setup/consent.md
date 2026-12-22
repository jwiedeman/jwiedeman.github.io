---
title: Consent and limited data processing
summary: Control the tag with pintrk('setconsent', true or false), filter server events yourself, and flag US state privacy opt-outs with opt_out_type LDP.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.pinterest.com/en/business/article/install-the-base-code
    quotes:
      - 'you''re required to obtain legally-compliant user consent before sending any events to Pinterest'
      - 'In order to gather consent for our tag, you must explicitly set the consent of the user'
      - 'Events for the user will not be sent to Pinterest to be processed First-party context cookies and storage for the user’s session will be deleted'
      - 'First-party context cookies and storage for the user’s session will be set on the user''s browser'
      - "pintrk('setconsent', <true/false>});"
      - 'You can delete first-party cookies by setting the fp_cookie parameter in your base code to false'
  - url: https://developers.pinterest.com/docs/api-features/limited-data-processing/
    quotes:
      - 'Pinterest will act as a service provider or processor, as applicable, with respect to flagged data'
      - 'as well as identifying the user''s state of residency when implementing the Limited Data Processing flag'
      - 'the LDP flag does not currently have any effect for users outside of the State of California, Colorado, Connecticut, Delaware, Florida, Iowa, Maryland, Minnesota, Montana, Nebraska, New Hampshire, New Jersey, Oregon, Tennessee, Texas, Utah, or Virginia'
      - 'We only process opt-outs if the value passed is LDP.'
      - 'Add the below script before all event code.'
      - "st: '4b650e5c4785025dee7bd65e3c5c527356717d7a1c0bfef5b4ada8ca1e9cbe17'"
      - 'opt_out_type for v3/v5 is under custom_data object.'
      - 'To specifically not to process LDP for events, please empty the array or not include the fields at all in payload'
      - 'Add &pd[opt_out_type] , &pd[st] , &pd[country] in src attribute.'
      - 'Follow the instructions and guides in our Ads Manager for applying the LDP flag to event data you upload.'
  - url: https://developers.pinterest.com/docs/api-features/conversion-overview/
    quotes:
      - 'Whether the user has opted out of web or offline conversion events.'
      - 'Whether the user has enabled Limit Ad Tracking on iOS, or opted out of Ads Personalization on Android'
      - 'SHA-256 hash of two-letter code in lower case.'
      - 'The only accepted value is ldp'
  - url: https://help.pinterest.com/en/business/article/automatic-enhanced-match
    quotes:
      - 'automatic enhanced match and all customer information details will be enabled by default'
      - 'lets you securely share hashed information that customers have provided via form fields on your website'
      - 'Below Automatic enhanced match, click the toggle'
  - url: https://raw.githubusercontent.com/pinterest/api-description/main/v5/openapi.yaml
    quotes:
      - 'two-character ISO-3166 country code indicating the user''s country, in lowercase. The string should be in the UTF-8 format. type: array items: type: string example: - 9b202ecbc6d45c6d8901d989a918878397a3eb9d00e8f48022fc051b19d21a1d'
order: 6
---

## Consent on the tag

The Pinterest Tag has its own consent command:[^1]

```js
pintrk('setconsent', true);    // the visitor agreed
pintrk('setconsent', false);   // the visitor refused
```

With `true`, events are sent and first-party cookies are set. With `false`, events are not sent and the session's first-party cookies and storage are deleted.[^1] The sample on Pinterest's help page has a stray `}` and does not run as printed.[^1]

Pinterest says you must set consent explicitly, and that the EU requires consent before any event is sent.[^1] It does not say what the tag does before you make the call. The safe order is therefore to load the base code only after the visitor agrees, and to use `setconsent` with `false` when someone withdraws. We have not run this against a live tag.

`fp_cookie: false` is not a consent setting. Pinterest describes it only as a way to delete first-party cookies.[^1]

## Form data is collected by default

Automatic enhanced match reads what visitors type into your forms, such as email, name and phone number, and sends it hashed. It is on by default, with every field, when a new advertiser installs the tag.[^4] Make sure your consent text covers it. You can switch it off, or leave out single fields, on the screen that follows the base code during set-up. Later, the toggle is in [[fact:pinterest-ads#conversions_path]] → **Tag manager**, under **Automatic enhanced match**.[^4]

## Consent on server events

`setconsent` runs in the browser and cannot hold back what your server sends. If the visitor refused and the law requires consent, do not send the event.

The `opt_out` field marks an event from someone who opted out of web or offline tracking, or who limited ad tracking on their phone.[^3] Pinterest's guide does not say what it then does with the event, so do not use the field in place of filtering.

## Limited data processing (US states)

The LDP flag makes Pinterest act as your service provider or processor for that person's data. You decide who it applies to, and you must tell Pinterest their state. It currently has an effect only in California, Colorado, Connecticut, Delaware, Florida, Iowa, Maryland, Minnesota, Montana, Nebraska, New Hampshire, New Jersey, Oregon, Tennessee, Texas, Utah and Virginia.[^2]

On the tag, before any event code:[^2]

```js
pintrk('set', {
  opt_out_type: 'LDP',
  st: '4b650e5c4785025dee7bd65e3c5c527356717d7a1c0bfef5b4ada8ca1e9cbe17',      // CA
  country: '9b202ecbc6d45c6d8901d989a918878397a3eb9d00e8f48022fc051b19d21a1d'  // US
});
```

| Where | How[^2] |
|---|---|
| Image tag | Add `&pd[opt_out_type]=LDP`, `&pd[st]=` and `&pd[country]=` to the address |
| Conversions API | `custom_data.opt_out_type`, with `st` and `country` in `user_data` |
| File upload | Follow the steps shown in Ads Manager |

To say that LDP does not apply, send empty values or leave the fields out.[^2]

**Mind the case.** Pinterest's LDP page hashes the state in capitals: we computed the SHA-256 of `CA` and `US`, and they match its samples.[^2] The Conversions API guide asks for the same `st` field hashed in lower case, and gives the flag as `ldp` where the LDP page says only `LDP` is processed.[^2][^3] The API specification contradicts itself: it asks for a lower-case country code, but its sample hash is that of `US` in capitals.[^5] The hashes of `CA` and `ca` are completely different, and an unrecognized state may mean the flag does nothing. Follow the LDP page for flagged events, and ask Pinterest support to confirm if you depend on it.
