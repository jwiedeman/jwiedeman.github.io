---
title: Customer data and Event Match Quality
summary: Which customer details to send with events, how to normalize and hash them, which combinations Meta rejects, and how Event Match Quality scores the result from 1 to 10.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
    quotes:
      - "You can use only matched events for ads attribution and ad delivery optimization."
      - "but you can still use them for basic measurement"
      - "Event Match Quality is currently available only for web events."
      - "An event is considered invalid if it only includes customer information parameters that consist of one of the following combinations, (or a subset thereof)."
      - "`ct` + `country` + `st` + `zp` + `ge` + `client_user_agent`"
      - "`db` + `client_user_agent` * `fn` + `ge` * `ln` + `ge`"
      - "email address (`em`)"
      - "Also include the `external_id` and `event_id` event parameters for all events."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/verifying-setup/
    quotes:
      - "Event Match Quality is scored from 1 to 10."
      - "Having a high Event Match Quality score can help decrease your cost per action. Where possible, we typically recommend that you aim for an Event Match Quality score of 6.0 or higher."
      - "You can click on Event Match Quality score to view additional details and recommendations"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/
    quotes:
      - "Trim any leading and trailing spaces. Convert all characters to lowercase."
      - "Remove symbols, letters, and any leading zeros. Phone numbers must include a country code to be used for matching"
      - "Lowercase only with no punctuation. If using special characters, the text must be encoded in UTF-8 format."
      - "We accept the YYYYMMDD format"
      - "We accept gender in the form of an initial in lowercase."
      - "Lowercase only with no punctuation, no special characters, and no spaces."
      - "Use lowercase with no spaces and no dash. Use only the first 5 digits for U.S. zip codes."
      - "Use the lowercase, 2-letter country codes"
      - "even if all of your country codes are from the same country"
      - "**Hashing recommended.**"
      - "it should be in the same format as when sent via the"
      - "IPV6 is preferable over IPV4 for IPV6-enabled users. The `client_ip_address` user data parameter must never be hashed."
      - "The `client_user_agent` is required for website events shared using the"
      - "This information is automatically added to events sent through the browser, but it must be manually configured for events sent through the server."
      - "Our systems are designed to not accept customer information that is unhashed Contact Information"
      - "the hashing is done automatically"
      - "string or list&lt;string&gt;"
      - "UK zip code: m11ae"
  - url: https://developers.facebook.com/docs/meta-pixel/advanced/advanced-matching/
    quotes:
      - "Values will be hashed automatically by the pixel using SHA-256"
      - "Be sure to place advanced matching parameters in the pixel base code or the values will not be treated as manual advanced matching values."
      - "as a third parameter"
      - "To [automatically implement advanced matching]"
  - url: https://raw.githubusercontent.com/facebook/facebook-nodejs-business-sdk/main/CHANGELOG.md
    quotes:
      - "a user agent alone is not one"
      - "Set another match key on such events, such as email, phone, `external_id`, `fbc`, or the client IP address (with the user agent)."
  - url: https://developers.facebook.com/documentation/ads-commerce/gateway-products/conversions-api-gateway/match-more-events
    quotes:
      - "keeps the customer information your events already include in a cookie in each visitor"
      - "browser for up to 90 days"
      - "in the European Union"
      - "off by default"
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/external-id
    quotes:
      - "In subsequent events, you can send us an event containing only `external_id`."
      - "matches expire periodically"
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/gdpr/
    quotes:
      - "capture field values unless you include them as part of [Advanced Matching]"
order: 6
---

Meta can only attribute an event, or optimize toward it, if it can match the event to an account. Unmatched events still count for basic measurement.[^1] Customer details sent with the event are how matching works, beyond cookies.

## Event Match Quality

Events Manager gives server events a score from 1 to 10 for how well their customer details can match people. Meta suggests aiming for [[fact:meta-ads#emq_target]] and says a high score can lower cost per action.[^2] Click the score to see recommendations.[^2] The score exists for web events only.[^1]

## The fields

All of these come from Meta's parameter list:[^3]

| Key | Field | Hash? | Normalize before hashing |
|---|---|---|---|
| `em` | Email | Yes | Trim, lowercase |
| `ph` | Phone | Yes | Digits only, with country code, no leading zeros: `16505551212` |
| `fn`, `ln` | First, last name | Yes | Lowercase, no punctuation, UTF-8 |
| `db` | Date of birth | Yes | `YYYYMMDD` |
| `ge` | Gender | Yes | `f` or `m` |
| `ct` | City | Yes | Lowercase, no spaces or punctuation: `newyork` |
| `st` | State | Yes | Two-letter code in the US, lowercase |
| `zp` | Postal code | Yes | Lowercase, no spaces or dash: `m11ae`; first five digits in the US |
| `country` | Country | Yes | ISO two-letter code, lowercase. Send it even if all customers are in one country |
| `external_id` | Your customer ID | Recommended | Same format everywhere you send it |
| `client_ip_address` | Visitor's IP | **No** | IPv6 preferred if the visitor has one |
| `client_user_agent` | Visitor's browser string | **No** | Required for website events |
| `fbc` | Click ID | **No** | See [click IDs and cookies](doc:meta-ads/setup/click-ids) |
| `fbp` | Browser ID | **No** | See [click IDs and cookies](doc:meta-ads/setup/click-ids) |

Hashing is SHA-256 of the normalized value. On the server, Meta is built to refuse contact details that are not hashed, and its Business SDK hashes for you. The contact fields accept one value or a list.[^3]

## Combinations Meta rejects

An event is invalid if all it has is one of these sets, or part of one:[^1]

- City, country, state, postal code, gender and user agent
- Date of birth and user agent
- First name and gender
- Last name and gender

A user agent alone is not enough either. Add another identifier, such as email, phone, `external_id`, `fbc` or the IP address.[^5]

## In the browser: advanced matching

The pixel can send the same fields:

- **Automatic:** turn it on in Events Manager.[^4] The pixel can then use what visitors type into your forms, which it otherwise does not capture.[^8]
- **Manual:** pass them as the third argument to `init`. The pixel hashes them before sending.[^4]

```js
fbq('init', 'PIXEL_ID', {em: 'jsmith@example.com', external_id: 'CUST-42'});
```

Manual values count only if they are in the base code's `init` call.[^4] This follows Meta's documented syntax and was not run against a live dataset.

## What raises the score

1. Send `fbp`, `fbc`, IP and user agent with every website server event. The browser adds IP and user agent by itself; your server must be told to.[^3]
2. Add hashed email and phone wherever the visitor has given them: checkout, login, lead forms.
3. Send `external_id` on both sides when the visitor is signed in. Once Meta has linked it to a person, later events can match on that ID alone, though the link expires from time to time.[^7]
4. If you use the one-click [Conversions API with Meta](doc:meta-ads/setup/server-side#choose-how-to-connect), look at **Match more events to your customers** in the dataset's settings. It keeps hashed details in a cookie for up to 90 days and adds them to later events. It is off by default and not available to businesses in the EU.[^6]

Send only what your privacy notice covers and your visitors agreed to. See [Consent](doc:meta-ads/setup/consent).
