---
title: Consent and identity
summary: You must collect consent before any Criteo tag fires where the law requires it, either through a TCF consent platform that the OneTag reads or by holding the tag back; hashed emails and phone numbers then extend reach.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.criteo.com/kb/guide/en/introduction-to-the-criteo-onetag-8fjCDwCENw.md
    quotes:
      - "it is our clients and publisher partners' responsibility to collect valid consent of their users prior to any Criteo tags being fired."
      - "through our e-commerce platform plugin does not automatically collect user consent"
  - url: https://help.criteo.com/kb/guide/en/transparency-and-consent-framework-bbFLejr6XZ.md
    quotes:
      - "When set to TCF mode, your websites automatically provide us with your users' choices, which will be enforced by Criteo, because OneTag supports IAB’s TCF."
      - "trigger Criteo’s OneTag only when the user has consented to work with Criteo"
  - url: https://help.criteo.com/kb/guide/en/criteo-privacy-ccpa-compliance-76nId6tTkT.md
    quotes:
      - "Criteo’s identification number within the framework is 91."
  - url: https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2026-03-04/482872
    quotes:
      - "Lecture du mercredi 4 mars 2026"
      - "le responsable de traitement doit être en mesure, à tout moment, de fournir la preuve du recueil valable du consentement de l'utilisateur"
      - "En ce qui concerne les manquements à l'article 7 du RGPD"
      - "il appartenait à ces derniers de recueillir le consentement des personnes concernées, n'est pas de nature, comme l'a à bon droit relevé la CNIL, à exonérer la société Criteo"
      - "ne précisait pas certaines des obligations respectives des responsables de traitement"
      - "la délibération du 15 juin 2023"
      - "en fixant à 40 000 000 d'euros la sanction pécuniaire"
      - "ne supprimait pas de ses bases les identifiants individuels"
      - "La requête de la société Criteo est rejetée."
  - url: https://help.criteo.com/kb/guide/en/criteo-onetag-advanced-settings-M2TiX6m90K.md
    quotes:
      - "Criteo is migrating from hashing our emails via MD5/SHA256MD5 to SHA256."
      - "please **prioritize the SHA256 format**"
      - "Converted to lowercase."
      - "In some countries, it is not allowed to pass clear-text email addresses to third parties due to local legislation"
      - "format including the country code, without the leading \"+\" sign (so only 15 digits, at most)"
      - "particularly on browsers that are more privacy-focused and therefore restrictive on cookies in their default settings, such as Firefox, Safari, and Edge"
      - "You need to ensure your Website Privacy Policy clearly informs your website visitors that email addresses may be collected and shared with third-parties"
      - "they can do so by selecting their preferred options in your website user cookie compliance banner (CMP)"
  - url: https://help.criteo.com/kb/guide/en/all-criteo-onetag-events-and-parameters-vZbzbEeY86.md
    quotes:
      - "The result that is passed to the tag must not be sent in plain value, it needs to be encrypted (MD5 or SHA256)"
      - "sessions for an unauthenticated user. Example: First party cookie id"
  - url: https://www.criteo.com/privacy/
    quotes:
      - "We retain data for 13 months from the date of collection"
      - "act as joint data controllers"
      - "Consent collected by advertisers and publishers on their websites, apps or other platforms."
      - "Information for U.S. residents"
      - "You have the right to request that Criteo stops selling or sharing your personal information"
  - url: https://www.criteo.com/privacy/disable-criteo-services-on-internet-browsers/
    quotes:
      - "Your choice will be saved in a dedicated cookie stored in your browser."
      - "we invite you to repeat the operation from each of them"
order: 3
---

Under Criteo's terms, in every country where consent is required, you must get valid consent before any Criteo tag fires. The e-commerce plugins do not do this for you.[^1]

## Two ways to comply

1. **Use a TCF consent platform.** The OneTag reads the choices recorded under IAB Europe's Transparency and Consent Framework, and Criteo enforces them. The platform has to be switched to TCF mode.[^2] Criteo is vendor 91 on the framework's list,[^3] so check that it appears in your banner.
2. **Hold the tag back.** Fire the OneTag only after the visitor has agreed to Criteo.[^2] In Google Tag Manager this is a [consent setting or trigger on each Criteo tag](doc:google-tag-manager/setup/consent), including the loader.

A banner that is not in TCF mode does nothing for Criteo by itself. In that case, you have to block the tag.

## Why "Criteo handles it" is not an answer

Criteo's privacy notice says it relies on consent collected by advertisers and publishers, and that both are joint controllers with it for the cookie.[^7]

France's data protection authority, the CNIL, fined Criteo €40 million in June 2023, and the Conseil d'État upheld the fine on March 4, 2026. The court said a controller that relies on consent must be able to prove, at any time, that it was validly collected (GDPR Article 7(1)). Contracts that left collection to partner sites did not excuse Criteo. It also confirmed that Criteo's agreements with partner sites had been incomplete (Article 26), and that Criteo had only stopped showing personalized ads to people who asked for erasure, instead of deleting their identifiers.[^4]

For your site, this means keeping the record of each choice, not only showing the banner. See [cookie consent](doc:concepts/consent-and-privacy/cookie-consent).

## Identifiers you can send

| Identifier | Event | Format |
|---|---|---|
| Email | `setEmail` | Trimmed, lowercase, then SHA-256. Criteo is moving away from MD5; send both during the change if you can, SHA-256 if you can send one[^5] |
| Phone | `setSha256HashedPhoneNumber` | Country code and number, digits only without the `+`, then SHA-256[^5] |
| Customer ID | `setCustomerId` | From your CRM; hashed, never plain[^6] |
| Visitor ID | `setRetailerVisitorId` | A lasting ID for logged-out visitors, such as your own first-party cookie value[^6] |

Criteo also accepts plain-text emails, but warns that some countries forbid sending them to third parties.[^5] Hash them yourself.

The gain is reach on browsers that restrict cookies, such as Safari and Firefox. The condition is disclosure: your privacy policy must say that emails or phone numbers may be shared with advertising partners in hashed form, and your consent banner must let visitors refuse.[^5] Treat the hash like the email itself and send it only after consent.

## Retention and opt-out

Criteo says it keeps data for [[fact:criteo#data_retention]], then deletes or aggregates it, and that US residents can ask it to stop selling or sharing their data.[^7] A visitor can also [turn Criteo off in the browser](https://www.criteo.com/privacy/disable-criteo-services-on-internet-browsers/). That choice is stored in a cookie, so it covers one browser and disappears when cookies are cleared.[^8]
