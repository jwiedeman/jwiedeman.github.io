---
title: Identify people
summary: Call _gs('identify') with an email or id when someone logs in to create a Contacts profile and join their past visits, unidentify at logout, and use Secure Mode to stop impersonation.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.gosquared.com/docs/javascript-tracking-code/identify-users/
    quotes:
      - "Calling the identify function creates or updates a profile in People."
      - "A cookie is also set that tracks the user's pageviews/events against their People profile."
      - "this may increase the chances of creating duplicate profiles with the same email address"
      - "This will prevent new data from being associated with the user."
  - url: https://www.gosquared.com/support/articles/1849191-customer-data-hub-faq
    quotes:
      - "GoSquared stores the sessions of all anonymous visitors for one month."
      - "All of their previous session history will be merged together into their new profile."
  - url: https://www.gosquared.com/docs/javascript-tracking-code/track-properties/
    quotes:
      - "Each GoSquared project can track up to 1000 custom properties. Above this limit, properties with new names will be ignored."
      - "it is automatically assigned a \"type\" based on the value you send"
      - "you can manually correct the property type by heading to Settings > Current Project > Contacts"
      - "such as if you send a numeric Unix timestamp and want it treated as a date"
      - "You can set properties on unidentified visitors and they'll be merged into the identified profile as soon as they become identified."
      - "email is used to look up additional information about an individual from publicly available sources"
  - url: https://www.gosquared.com/support/articles/2232663-custom-properties
    quotes:
      - "We have a 'last update wins' system."
  - url: https://d1l6p2sc9645hc.cloudfront.net/gosquared.js
    quotes:
      - '!h&&e&&(h="email:"+e)'
      - "e.s(13),H(e).ma(1)"
      - "Invalid auth signature"
      - "[0-9a-f]{64}"
  - url: https://www.gosquared.com/docs/javascript-tracking-code/secure-mode/
    quotes:
      - "This prevents a malicious visitor from being able to impersonate/spoof events"
      - "The signature is a SHA-256 HMAC in hex format."
      - "hmac.update('email-of-the-person');"
      - "Log-in and navigate to Settings > Current Project > General to generate a Secure Mode Secret for your project."
      - "Leave the Secure Mode toggle OFF until you have completed all the steps."
      - "any pageviews/events without a 'Person Signature' will be ignored"
      - "If the 'Person Signatures' don't match, we ignore their activity."
      - "GoSquared will automatically handle Secure Mode for anonymous visitors"
      - "test your Secure Mode implementation on a test site first"
  - url: https://www.gosquared.com/support/articles/2888777-merging-duplicate-profiles
    quotes:
      - "GoSquared will keep things tidy for you by automatically merging together all of the messages and data from the separate profiles into one profile"
      - "a merge cannot be undone"
      - "data from the destination profile will be kept"
  - url: https://www.gosquared.com/legal/privacy/subprocessors/
    quotes:
      - "Social data integration"
order: 3
---

```js
_gs('identify', {
  email: 'jane@example.com',
  name: 'Jane Kim',
  company_name: 'Initech',
  custom: { plan: 'pro', signed_up: '2026-03-03T15:00:00Z' }
});
```

This creates or updates a profile in **Contacts** and sets a cookie that ties later page views and events to it.[^1] Earlier anonymous visits in that browser are added too, but GoSquared keeps anonymous sessions for only one month,[^2] so a first visit from last quarter is lost. Call it after signup and after every login.

Identify by `email`. You can use `id` instead, but GoSquared warns of duplicate profiles, because its integrations look people up by email.[^1] If you need `id`, send `email` with it.

GoSquared uses the email to look up public information about the person,[^3] and its list of subprocessors includes a social data company, FullContact.[^8] Mention that in your privacy notice.

## Properties

Standard fields are listed under [Reserved person properties](doc:gosquared/reference/events#reserved-person-properties). Anything else goes inside `custom`, up to 1,000 names a project; new names after that are ignored.[^3]

GoSquared guesses a custom property's type from the value you send. A numeric Unix timestamp becomes a number, so send dates in ISO 8601. Correct a wrong type under **Settings → Current Project → Contacts**.[^3] The last update wins, whether it came from code or from someone editing the profile.[^4]

`_gs('properties', {...})` stores properties for an anonymous visitor and merges them when the person is identified.[^3] Leave `email` and `id` out of it: the current tracker treats either one as an identification.[^5]

## Log out

```js
_gs('unidentify');
```

New activity is then no longer tied to the person.[^1] The tracker also resets the visitor ID in the browser,[^5] so expect the next page view after a logout to count as a new visitor. That comes from reading the code, not from a test.

## Secure Mode

Anyone can open the browser console and call `identify` with another person's email. Secure Mode stops that.[^6] Your server signs the identifier with a secret and the page passes the signature on:

```js
_gs('identify', { email: 'jane@example.com' });
_gs('auth', 'PERSON_SIGNATURE');   // generated on your server
```

```js
// Node.js, on the server
const crypto = require('crypto');
const signature = crypto.createHmac('sha256', SECURE_MODE_SECRET)
  .update('jane@example.com').digest('hex');
```

1. Generate the secret under **Settings → Current Project → General** and leave the switch off.[^6]
2. Deploy the signature. It must be 64 lowercase hexadecimal characters; the tracker throws "Invalid auth signature" for anything else, including an empty string.[^5]
3. Try it on a test project, then turn the switch on.[^6]

From then on GoSquared ignores an identified person's activity if the signature is missing or does not match. Anonymous visitors need nothing.[^6] A mistake here loses data, so watch Contacts closely after switching.

## Duplicates

A person on two devices looks like two people until they are identified on both, when GoSquared merges them by itself. You can also merge two profiles by hand from Inbox. That cannot be undone, and where values conflict the destination profile's are kept.[^7] Inbox is the live chat product, [closed to new customers](doc:gosquared#old-product-names-in-the-help-center), so a newer account may not have the button.

Samples follow GoSquared's documentation; we have not run them.
