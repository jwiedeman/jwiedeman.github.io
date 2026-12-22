---
title: "Enhanced conversions"
group: "Identity and attribution"
order: 8
terms: ["enhanced conversions"]
summary: "Matching a sale to an ad by hashed email or phone instead of a cookie, and why each ad platform needs the address cleaned up differently before hashing."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/google-ads/api/docs/conversions/upload-offline
    quotes:
      - "supplementing your conversions with first-party conversion data"
      - "to signed-in customers who engaged with your ad"
      - "For any domain other than gmail.com or googlemail.com, do not remove periods or plus suffixes from the username."
      - "Format phone numbers according to the E.164 standard."
      - "You must opt in to enhanced conversions and accept the customer data terms"
      - "Set to GRANTED or DENIED on the Consent object."
      - "E.164 format, SHA-256 hex"
  - url: https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
    quotes:
      - "Remove all dots (.) from the user portion of the email address."
      - "Remove any alias (e.g., +alias) from the end of the user portion."
      - "Normalize the phone number to E.164 format with country code (e.g., +14255551234)."
      - "To improve conversion measurement (enhanced conversions)"
      - "ec81f3ac7b2b19675bab9d54cf416f9f18cff87c97da5cca82c0f0891bc40602"
      - "c59475d96e9f01d7d18d06cfad84dd02333207f02c0c2c5663ef2782cda0390e"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/
    quotes:
      - "Trim any leading and trailing spaces. Convert all characters to lowercase."
      - "Remove symbols, letters, and any leading zeros. Phone numbers must include a country code"
      - "62a14e44f765419d10fea99367361a727c12365e2520f32218d505ed9aa0f62f"
      - "that we use for matching purposes only"
      - "the hashing is done automatically"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api?view=li-lms-2026-11
    quotes:
      - "remove the leading + and all formatting so that only digits remain, then apply SHA256"
      - "e323ec626319ca94ee8bff2e4c87cf613be6ea19919ed1364124e16807ab3176"
      - "Starting with the 202611 version, use SHA256_PHONE"
  - url: https://www.ftc.gov/policy/advocacy-research/tech-at-ftc/2024/07/no-hashing-still-doesnt-make-your-data-anonymous
    quotes:
      - "Companies should not act or claim as if hashing personal information renders it anonymized."
      - "including hashed email addresses"
      - "the FTC brought a case against an online counseling service BetterHelp"
  - url: https://gdpr-info.eu/recitals/no-26/
    quotes:
      - "Personal data which have undergone pseudonymisation, which could be attributed to a natural person by the use of additional information should be considered to be information on an identifiable natural person."
  - url: https://webkit.org/blog/18438/blocking-identity-resolution-infrastructure/
    quotes:
      - "In our iOS, iPadOS, macOS, and visionOS 27 releases, Safari and WebKit block network access to identity resolution infrastructure"
      - "The blocking is done on the domain level"
      - "submit unique, randomized email addresses to every new website"
      - "As an iCloud+ subscriber"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-faq?view=li-lms-2026-11
    quotes:
      - "Yes, it's recommended to convert emails to lowercase before hashing them for better match rates."
      - "When enhanced conversion tracking is enabled, LinkedIn automatically adds a click ID to the end of landing page URLs"
---

Enhanced conversions attach a customer's own details, usually an email address or phone number, to a conversion. The ad platform compares them with its signed-in users and credits the ad that person engaged with.[^1] It works when the click ID or cookie is gone. "Enhanced conversions" is the name Google and Microsoft use;[^1][^2] Meta matches customer details in the same way without the name.[^3] LinkedIn's "enhanced conversion tracking" is something else: a click ID added to the landing page address.[^8]

It recovers matches, not sales. It cannot help when the buyer uses a different address for the shop than for the ad platform, or has no account there.

## One hash does not fit every platform

The details are hashed with SHA-256 before they are compared. A hash either matches exactly or not at all, so a stray capital letter or space ruins it. Google, Microsoft and Meta all want emails trimmed and lowercased, and then they part ways:

| Platform | Email | Phone |
|---|---|---|
| Google Ads | Remove dots and `+` suffixes only for `gmail.com` and `googlemail.com`[^1] | E.164, with the `+`[^1] |
| Microsoft Advertising | Remove dots and `+` suffixes for every domain[^2] | E.164, with the `+`[^2] |
| Meta | Trim and lowercase; no other change is documented[^3] | Digits only, country code first, no `+`[^3] |
| LinkedIn | Lowercase; its FAQ mentions nothing else[^8] | Digits only, no `+`, from API version 202611[^4] |

So the same phone number has two different valid hashes, and `jane.doe@example.com` needs one hash for Google and another for Microsoft. A single "hashed email" column in a customer database will quietly fail on one of them. Store the plain value where you are allowed to, and hash for each destination as you send.

```javascript
import { createHash } from 'node:crypto';

const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const tidy = (email) => email.trim().toLowerCase();
const strip = (email) => {
  const [user, domain] = tidy(email).split('@');
  return `${user.split('+')[0].replaceAll('.', '')}@${domain}`;
};

const emailHash = {
  meta: (e) => sha256(tidy(e)),
  google: (e) => sha256(/@(gmail|googlemail)\.com$/.test(tidy(e)) ? strip(e) : tidy(e)),
  microsoft: (e) => sha256(strip(e)),
};

// The phone number must already be in E.164 form, such as +14255551234
const phoneHash = {
  google: (p) => sha256(p),
  microsoft: (p) => sha256(p),
  meta: (p) => sha256(p.slice(1)),
  linkedin: (p) => sha256(p.slice(1)),
};
```

We ran this in Node.js. Its results equal the sample hashes published by Meta (email), Microsoft (email and phone) and LinkedIn (phone).[^2][^3][^4] It was not tested by uploading to a live account.

Hash once. Some tools, such as Meta's Business SDK, hash plain values for you.[^3] Before you give such a tool a value that is already hashed, check that it accepts one. A hash of a hash matches nobody.

## Hashed is still personal data

Anyone who already holds the same email address can compute the same hash, which is exactly how the matching works. The US Federal Trade Commission says companies should not claim that hashing makes data anonymous, and in its case against the counseling service BetterHelp it alleged that health data, including hashed emails, was shared with Facebook.[^5] Under the GDPR, coded data that can be tied back to a person with other information remains personal data.[^6]

In practice:

- Get consent for advertising where the law requires it, and send nothing for people who refused. Google's upload has a field that states the person's choice.[^1]
- Do not send conversions that reveal something sensitive, such as a medical booking, with an identity attached.
- Name the ad platforms as recipients in your privacy notice.

[Personal data in analytics](doc:concepts/consent-and-privacy/pii-exposure) covers accidental leaks of the same data.

## Limits that are growing

Safari and other WebKit browsers in Apple's version 27 systems block network access to third-party "identity resolution" services, which collect email addresses from pages to build tracking IDs. The block is by domain.[^7] WebKit's post does not list the domains, so we cannot say whether any ad platform's own tag is affected. Hide My Email, part of Apple's paid iCloud+, can also give each site a different random address,[^7] which will match no ad account.

## Set it up

- [Google Ads](doc:google-ads/setup/enhanced-conversions)
- [Microsoft Advertising](doc:microsoft-advertising/setup/enhanced-conversions)
- [Meta match quality](doc:meta-ads/setup/match-quality)
- [TikTok advanced matching](doc:tiktok-ads/setup/advanced-matching)

For sales that close away from the website, see [offline conversions](doc:concepts/tracking/offline-tracking).
