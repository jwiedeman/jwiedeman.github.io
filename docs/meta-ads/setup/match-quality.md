---
title: Customer data and Event Match Quality
summary: Which customer details to send with events, how to normalize and hash them, and how Event Match Quality scores the result from 1 to 10.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/
  - https://developers.facebook.com/docs/meta-pixel/advanced/advanced-matching/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/verifying-setup/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
order: 6
---

Meta can only attribute an event, or optimize toward it, if it can match the event to a Facebook or Instagram account. Unmatched events still appear as counts. Customer details sent with the event are how matching works, beyond cookies.

## Event Match Quality

Events Manager gives each server event type a score from 1 to 10 for how well its customer details can match people. Meta suggests aiming for [[fact:meta-ads#emq_target]] and says a higher score can lower cost per action. Click the score to see which fields are missing. The score exists for web events only.

## The fields

| Key | Field | Hash? | Normalize before hashing |
|---|---|---|---|
| `em` | Email | Yes | Trim, lowercase |
| `ph` | Phone | Yes | Digits only, with country code, no leading zeros: `16505551212` |
| `fn`, `ln` | First, last name | Yes | Lowercase, no punctuation, UTF-8 |
| `db` | Date of birth | Yes | `YYYYMMDD` |
| `ge` | Gender | Yes | `f` or `m` |
| `ct` | City | Yes | Lowercase, no spaces: `newyork` |
| `st` | State | Yes | Two-letter code, lowercase |
| `zp` | Postal code | Yes | Lowercase, no spaces; first five digits in the US |
| `country` | Country | Yes | ISO two-letter code, lowercase. Send it even if all customers are in one country |
| `external_id` | Your customer ID | Recommended | Same format everywhere you send it |
| `client_ip_address` | Visitor's IP | **No** | IPv6 preferred if the visitor has one |
| `client_user_agent` | Visitor's browser string | **No** | Required for website events |
| `fbc` | Click ID | **No** | See [click IDs and cookies](doc:meta-ads/setup/click-ids) |
| `fbp` | Browser ID | **No** | See [click IDs and cookies](doc:meta-ads/setup/click-ids) |

Hashing is SHA-256 of the normalized value, as lowercase hex. Meta rejects unhashed contact details on the server. Meta's Business SDKs hash for you. Each field accepts one value or a list.

## In the browser: advanced matching

The pixel can send the same fields:

- **Automatic:** turn on automatic advanced matching in the dataset's settings. The pixel then reads matching form fields when they are submitted.
- **Manual:** pass them as the third argument to `init`. The pixel hashes them before sending.

```js
fbq('init', 'PIXEL_ID', {em: 'jsmith@example.com', external_id: 'CUST-42'});
```

Manual values count only if they are in the `init` call. This follows Meta's documented syntax and was not run against a live dataset.

## What raises the score

1. Send `fbp`, `fbc`, IP and user agent with every website server event. The pixel sends these automatically; the server must add them.
2. Add hashed email and phone wherever the visitor has given them: checkout, login, lead forms.
3. Send `external_id` on both sides when the visitor is signed in.
4. Make the server send the same identifiers the browser does.

Send only what your privacy notice covers and your visitors agreed to. See [Consent](doc:meta-ads/setup/consent).
