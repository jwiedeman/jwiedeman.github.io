---
title: GDPR, consent and visitor IDs
summary: Umami's tracker sets no cookies but hashes IP and user agent into a session ID that lasts a calendar month by default. Distinct IDs and session data link visits to your users and make the data personal.
status: proven
checked: 2026-12-22
sources:
  - url: https://umami.is/docs/faq
    quotes:
      - "Umami's web tracker does not use cookies. Whether your website needs a cookie notice depends on the other services you use and applicable requirements."
      - "GDPR compliance depends on how you configure and use it."
  - url: https://umami.is/docs/metric-definitions
    quotes:
      - "The IP address is processed during this calculation but is not stored as a field in the analytics session record."
      - "may also be recorded in operational or security logs managed by Umami or its providers"
      - "it is not a guarantee of absolute anonymity"
      - "By default, Umami generates an anonymous session identifier by hashing the website ID, visitor IP address, browser User-Agent, and a rotating salt."
      - "UTM parameters are extracted from the URL query string and stored with each event."
      - "Customers can also supply Distinct IDs to link activity across sessions and rotation periods."
      - "Ad click IDs are automatically captured from URL query parameters when present."
  - url: https://umami.is/docs/environment-variables
    quotes:
      - "Rotates at the start of each month (UTC). This is the default."
      - "Rotates at the start of each day (UTC)."
      - "Uses a fixed salt derived from that value, so the salt never rotates."
      - "ENABLE_CLIENT_SALT# v3.5.0"
      - "Without this variable, client salts are ignored. Umami Cloud already accepts client salts."
  - url: https://umami.is/docs/tracker-configuration
    quotes:
      - "Accepts hourly, daily, weekly, or monthly."
      - "It adds to the server salt and never replaces it, so it can split sessions further but cannot merge them."
      - "The value is visible in your page's HTML, so use an internal user ID or a hash rather than an email address. It has a 50-character limit."
      - "The value is read once, when the script loads."
      - "Use this if you don't want to collect search parameters from the URL."
      - "Use this if you don't want to collect the hash value from the URL."
      - "To cancel the send, return a falsy value."
      - "The handler must be a function on window that is defined before the tracker script loads."
      - "Do Not Track (DNT) is a deprecated browser feature with limited support, and its standardization has been discontinued."
      - "It is not a comprehensive privacy or consent-management solution"
  - url: https://umami.is/docs/distinct-ids
    quotes:
      - "Setting a Distinct ID does not merge sessions together"
      - "Umami automatically looks up every other session linked to that same ID and combines their activity into one timeline"
      - "umami.identify({ id: '[email protected]', name: 'Bob', plan: 'pro' });"
  - url: https://gdpr-info.eu/art-4-gdpr/
    quotes:
      - "an identifiable natural person is one who can be identified, directly or indirectly, in particular by reference to an identifier such as a name, an identification number, location data, an online identifier"
  - url: https://umami.is/docs/replays
    quotes:
      - "moderate masks all input fields; strict masks all inputs and all text on the page."
      - "The recorder is a separate script that you add in addition to your existing Umami tracker script"
  - url: https://umami.is/docs/cloud/faq
    quotes:
      - "Umami Cloud offers US and EU data regions, selected during account setup."
      - "The region field in account settings is read-only after setup."
      - "It does not mean that all processing takes place within that region"
  - url: https://umami.is/pricing
    quotes:
      - "Yes, Umami is fully GDPR and CCPA compliant."
      - "This means you can use Umami without a cookie consent banner"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/lib/crypto.ts
    quotes:
      - "if (startOfPeriod) { return hash(startOfPeriod(createdAt).toUTCString()); } return hash(value);"
order: 4
---

Umami's tracker sets no cookies, and whether using it complies with the GDPR depends on how you configure and use it, according to its documentation.[^1] Whether you still need consent is not something Umami can settle for you, and its own pages disagree. The pricing page calls it fully GDPR compliant and usable without a banner.[^9] The documentation adds that a notice depends on your other services and the rules that apply to you.[^1] Rely on the second.

What it does do is turn the website ID, IP address, user agent and a salt into a session ID. The IP address is used for that and for location, but not stored in the analytics records. On Cloud it may still appear in operational logs. Umami calls the result "not a guarantee of absolute anonymity".[^2] For how regulators look at identifiers built from the device, read [fingerprinting](doc:concepts/consent-and-privacy/fingerprinting).

## How long one browser keeps the same ID

| Setting | Session ID changes |
|---|---|
| Default | At the start of each calendar month, UTC[^3] |
| `SALT_ROTATION=day` or `week` (self-hosted) | At the start of each day or week, UTC[^3] |
| `SALT_ROTATION` set to any other text | Never[^3] |
| `data-salt-rotation="hourly"`, `"daily"` or `"weekly"` on the script tag | That often[^4] |

The script-tag setting works on Cloud. A self-hosted server needs v3.5.0 and ignores it unless you set `ENABLE_CLIENT_SALT`.[^3] It can only split sessions further, never join them.[^4]

Daily rotation is the easiest version to defend in a privacy review. It costs you returning visitors and retention, because everyone is new each morning. Watch for typos in `SALT_ROTATION`: `dayly` is "any other text", and gives you a permanent identifier without an error.[^10]

## Distinct IDs

A Distinct ID is your own identifier for a logged-in user, up to 50 characters:[^4]

```html
<script defer src="https://analytics.example.com/script.js" data-website-id="WEBSITE_ID" data-distinct-id="USER_ID"></script>
```

The attribute is read once, when the script loads.[^4] In a single-page app, call `umami.identify('USER_ID')` after login. Adding an object, as in `umami.identify('USER_ID', { plan: 'pro' })`, also saves session properties. Each device keeps its own session, and the visitor's profile shows them as one timeline.[^5]

Umami's own examples use an email address and a name.[^5] Do not copy them: the same documentation warns that the attribute is visible in your page's HTML and recommends an internal ID or a hash.[^4] Either way the data is now about an identifiable person, which is the GDPR's definition of personal data.[^6] Salt rotation no longer protects anyone you identify, because the ID links them across rotation periods.[^2]

## Keep personal data out

- `data-exclude-search="true"` and `data-exclude-hash="true"` drop the query string and the fragment.[^4] Umami reads UTM tags and ad click IDs from the query string,[^2] so the first one also costs you campaign reports.
- `data-before-send` names a function that can change or cancel each payload. Define it before the tracker loads.[^4] Use it to clean paths such as `/users/jane@example.com` while keeping campaign tags.
- Session replays need a second script. By default they mask form fields but not other text on the page; the `strict` level masks both.[^7]
- `data-do-not-track="true"` obeys a browser signal that is deprecated and has limited support. Umami says it is not consent management.[^4]

## Consent banners

Umami's documentation describes no consent mode. If you decide it may run without consent, check that your banner is not blocking the script, because many block everything they recognize as analytics. If you decide it needs consent, load the script only after the visitor agrees. `data-before-send` can cancel events until then,[^4] but we found nothing that stores them to send later.

On Cloud you choose the US or EU data region at signup and cannot change it yourself later. The region covers storage, not every step of processing.[^8]
