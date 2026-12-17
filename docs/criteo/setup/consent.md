---
title: Consent and identity
summary: You must collect consent before any Criteo tag fires where the law requires it, either through a TCF consent platform that the OneTag reads or by holding the tag back; hashed emails and phone numbers then extend reach.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.criteo.com/kb/guide/en/introduction-to-the-criteo-onetag-8fjCDwCENw.md
  - https://help.criteo.com/kb/guide/en/transparency-and-consent-framework-bbFLejr6XZ.md
  - https://help.criteo.com/kb/guide/en/criteo-onetag-advanced-settings-M2TiX6m90K.md
  - https://help.criteo.com/kb/guide/en/understanding-first-party-data-k2tUNqdhkV.md
  - https://www.criteo.com/privacy/
  - https://en.wikipedia.org/wiki/Criteo
order: 3
---

Under Criteo's terms, in every country where consent is required, you are responsible for getting valid consent before any Criteo tag fires. The e-commerce plugins and GTM containers do not do this for you.

## Two ways to comply

1. **Use a TCF consent platform.** The OneTag supports IAB Europe's Transparency and Consent Framework. A CMP running in TCF mode passes each visitor's choices to Criteo, and Criteo applies them.
2. **Hold the tag back.** Fire the OneTag only after the visitor agrees to Criteo, for example with a consent trigger in your tag manager.

This matters in practice: in June 2023 France's data protection authority, the CNIL, fined Criteo €40 million, mainly for not checking that the people whose data it processed had consented.

## Identity

Criteo identifies browsers with its own cookie and, where you send them, with stable IDs from your own systems:

| Identifier | Event | Notes |
|---|---|---|
| Hashed email | `setEmail` | Lowercase, trimmed, then SHA-256 (and MD5 during Criteo's migration). Plain text only where the law permits |
| Hashed phone | `setSha256HashedPhoneNumber` | E.164 format before hashing |
| CRM ID | `setCustomerId` | Hashed, never plain |
| Visitor ID | `setRetailerVisitorId` | Your own first-party cookie value |

Criteo says hashed emails reach people on browsers that restrict cookies, such as Safari and Firefox, and let it recognize the same person on several devices. Criteo stores only hashes.

If you send emails or phone numbers, Criteo asks you to say in your privacy policy that they may be shared, hashed, with advertising partners, and to let visitors refuse through your consent banner.

## Retention and opt-out

Criteo's privacy policy says it keeps data for [[fact:criteo#data_retention]], then deletes or aggregates it. People can opt out of Criteo in their browser through the link on Criteo's privacy page, and US residents can use its "Do Not Sell or Share" page.

The lifetime of Criteo's own cookie is not stated on its privacy page.
