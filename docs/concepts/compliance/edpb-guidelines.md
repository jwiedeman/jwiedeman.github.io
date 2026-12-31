---
title: "EDPB guidelines"
group: "Privacy: Europe and UK"
order: 3
terms: ["European Data Protection Board"]
summary: "What the European Data Protection Board's guidelines are, whether they bind you, which ones decide questions about consent, tracking and analytics, and which are still drafts."
status: proven
checked: 2026-12-30
recheck: 2027-03-31
sources:
  - url: https://gdpr-info.eu/art-70-gdpr/
    quotes:
      - "The Board shall ensure the consistent application of this Regulation."
      - "issue guidelines, recommendations and best practices in order to encourage consistent application of this Regulation"
  - url: https://gdpr-info.eu/art-65-gdpr/
    quotes:
      - "the Board shall adopt a binding decision in the following cases"
  - url: https://gdpr-info.eu/art-94-gdpr/
    quotes:
      - "shall be construed as references to the European Data Protection Board established by this Regulation"
  - url: https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_202005_consent_en.pdf
    quotes:
      - "actions such as scrolling or swiping through a webpage or similar user activity will not under any circumstances satisfy the requirement of a clear and affirmative action"
      - "must not be made conditional on the consent of a user to the storing of information, or gaining of access to information already stored, in the terminal equipment of a user (so called cookie walls)"
      - "There is no specific time limit in the GDPR for how long consent will last."
      - "Adopted on 4 May 2020"
  - url: https://www.edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf
    quotes:
      - "Version 2.0 Adopted on 7 October 2024"
      - "14 November 2023 Adoption of the Guidelines for public consultation"
      - "aim to provide a clear understanding of the technical operations covered by Article 5(3) of the ePrivacy Directive"
  - url: https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf
    quotes:
      - "Adopted on 17 January 2023"
      - "a vast majority of authorities considered that the absence of refuse/reject/not consent options on any layer with a consent button"
  - url: https://www.edpb.europa.eu/system/files/2024-04/edpb_opinion_202408_consentorpay_en.pdf
    quotes:
      - "In most cases, it will not be possible for large online platforms to comply with the requirements for valid consent if they confront users only with a binary choice"
      - "This Opinion focuses on ‘consent or pay’ models implemented by ‘controllers of ‘large online platforms’"
  - url: https://www.edpb.europa.eu/documents/guideline/guidelines-12024-on-processing-of-personal-data-based-on-article-61f-gdpr_en
    quotes:
      - "Guidelines 1/2024 on processing of personal data based on Article 6(1)(f) GDPR"
      - "10 November 2026"
      - "Guidelines 1/2024 - Version 2.0"
  - url: https://www.edpb.europa.eu/system/files/2026-02/edpb_work-programme_2026-2027_en.pdf
    quotes:
      - "Guidelines on “consent or pay” models"
  - url: https://www.edpb.europa.eu/documents/guideline/joint-guidelines-on-the-interplay-between-the-digital-markets-act-and-the_en
    quotes:
      - "Joint Guidelines on the Interplay between the Digital Markets Act and the General Data Protection Regulation v1"
      - "Public consultation closed"
  - url: https://www.stibbe.com/publications-and-insights/edpb-adopts-four-sets-of-guidelines-on-anonymisation-web-scraping-fines
    quotes:
      - "The EDPB adopted version 2.0 of Guidelines 3/2025 on 17 September 2026."
      - "the EDPB proposes a framework based on three criteria: no record isolation, no linkage and no inference"
      - "if one of them is not met, further analysis is required"
      - "Three are new: on anonymisation (Guidelines 02/2026)"
  - url: https://www.edpb.europa.eu/our-work-tools/general-guidance/guidelines-recommendations-best-practices_en
    quotes:
      - "Guidelines 03/2026 on web scraping in the context of generative AI"
      - "- 30 October 2026"
      - "- 12 February 2026"
      - "Guidelines 02/2026 on Anonymisation"
      - "Consultations closed for feedback"
  - url: https://cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ
    quotes:
      - "Conseil d'État a estimé, le 19 juin 2020, que la CNIL ne pouvait pas interdire, par principe, cette pratique"
  - url: https://www.edpb.europa.eu/documents/guideline/guidelines-012025-on-pseudonymisation_en
    quotes:
      - "17 January 2025"
      - "Guidelines 01/2025 v1"
  - url: https://www.edpb.europa.eu/system/files/2025-12/edpb-recommendations-202502-mandatory-user-accounts_en.pdf
    quotes:
      - "Version 1.0 Adopted on 03 December 2025"
      - "Adopted - version for public consultation"
      - "Company A cannot impose the creation of an account because the personal data necessary for the execution of the sales contract can be collected without requiring an account"
      - "Company A can provide a guest mode option"
      - "can be justified only for a very limited - though non-exhaustive - set of purposes, such as offering a subscription service"
---

EDPB guidelines are the European Data Protection Board's published reading of the [GDPR](doc:concepts/compliance/gdpr), issued so that national regulators apply it the same way.[^1] They are not legislation, and a court can disagree with them. They matter because the regulators who would investigate you wrote them.

The Board also issues binding decisions, but those settle disputes between regulators over particular cases.[^2] Its predecessor was the Article 29 Working Party,[^3] so papers numbered "WP" are the same line of guidance in older form.

## The ones that matter for a website

| Document | What it settles |
|---|---|
| Guidelines 05/2020 on consent[^4] | Scrolling or swiping is never consent. Access must not depend on accepting cookies (a cookie wall). There is no fixed lifetime for consent |
| Guidelines 2/2023 on Article 5(3), final October 2024[^5] | Which techniques count as reading from or storing on a device. The results are in [ePrivacy Directive](doc:concepts/compliance/eprivacy-directive#it-covers-more-than-cookies) |
| Cookie banner taskforce report, January 2023[^6] | Most authorities find a banner with an accept button and no way to refuse unlawful |
| Opinion 08/2024 on "consent or pay"[^7] | Large platforms will in most cases not get valid consent from a choice between only tracking and paying |
| Guidelines 1/2024 on legitimate interest, version 2.0 dated 10 November 2026[^8] | How to justify processing under Article 6(1)(f) |

The "consent or pay" opinion is about large online platforms.[^7] A small publisher should not read it as either a ban or a permission. General guidelines on the model are on the Board's 2026-2027 work program.[^9]

## Check whether it is a draft

The Board normally adopts a guideline twice: version 1 for public consultation, then a final version. The gap can be long. Guidelines 2/2023 took from November 2023 to October 2024.[^5] Look for "Version 2.0" on the cover before you build a policy on one, because the text can change.

State of the relevant drafts when this page was checked:

- **Anonymisation (02/2026).** The consultation has closed.[^12] As summarized by the law firm Stibbe, data is safely anonymous if no one can isolate a record, link it or infer from it. Failing one of the three calls for further analysis, not an automatic no.[^11] That matters for any vendor who calls its data anonymous.
- **Digital Markets Act and GDPR, joint with the Commission.** The Board's page offers only version 1.[^10] It bears on how [gatekeepers](doc:concepts/compliance/dma-digital-markets-act) ask for consent.
- **Pseudonymisation (01/2025).** Dated January 2025. The Board's page offers only version 1.[^14]
- **Web scraping for generative AI (03/2026).** Consultation closed on 30 October 2026.[^12]
- **Forced customer accounts (Recommendations 2/2025).** The draft says that, as a rule, a shop cannot make people create an account for a one-time purchase, because the order needs no account. It suggests a guest checkout, and accepts forced accounts only for a few purposes, such as subscriptions.[^15] Consultation closed on 12 February 2026,[^12] and we found no final version.

The guidelines on the [Digital Services Act](doc:concepts/compliance/dsa-digital-services-act) and the GDPR became final on 17 September 2026, according to Stibbe.[^11]

## Where national regulators differ

A guideline is not the last word in every country. The Board rejects cookie walls,[^4] yet France's highest administrative court ruled in 2020 that the French regulator could not ban them on principle, and the regulator now judges them case by case.[^13] If most of your visitors are in one country, read that country's regulator as well. For France, see [CNIL guidelines](doc:concepts/compliance/cnil-guidelines). The UK left the system and follows [its own regulator](doc:concepts/compliance/ico-gdpr-guidelines).
