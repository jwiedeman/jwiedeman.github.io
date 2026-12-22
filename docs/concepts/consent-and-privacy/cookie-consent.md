---
title: "Cookie banners"
group: "Consent"
order: 1
terms: ["cookie banner", "consent banner"]
summary: "What a cookie banner has to do after the click: hold tags back, record the choice, repeat it on every page and undo it on request."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_202005_consent_en.pdf
    quotes:
      - "Guidelines 05/2020 on consent under Regulation 2016/679"
      - "a controller could retain information on the session in which consent was expressed, together with documentation of the consent workflow at the time of the session, and a copy of the information that was presented to the data subject at that time"
      - "It would not be sufficient to merely refer to a correct configuration of the respective website."
      - "actions such as scrolling or swiping through a webpage or similar user activity will not under any circumstances satisfy the requirement of a clear and affirmative action"
      - "There is no specific time limit in the GDPR for how long consent will last."
      - "If the processing operations change or evolve considerably then the original consent is no longer valid."
      - "There is no possibility to access the content without clicking on the “Accept cookies” button. Since the data subject is not presented with a genuine choice, its consent is not freely given."
  - url: https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf
    quotes:
      - "the contrast between the text and the button background is so minimal that the text is unreadable to virtually any user"
      - "such as an icon (small hovering and permanently visible icon) or a link placed on a visible and standardized place"
      - "the features of cookies change regularly, which prevents the establishment of a stable and reliable list of such essential cookies"
      - "to demonstrate the « essentiality » of the cookies listed"
      - "cookies allowing website owners to retain the preferences expressed by users, regarding a service, should be deemed essential"
      - "withdrawal of consent must be as easy as to give consent"
      - "could be manifestly misleading for users"
      - "might think they have to refuse twice in order not to have their personal data processed"
  - url: https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies
    quotes:
      - "A cookie is associated with a particular domain and scheme"
      - "we have also set the HttpOnly attribute, to disable JavaScript access to the cookie"
  - url: https://www.google.com/about/company/user-consent-policy-help/
    quotes:
      - "publishers are required to adopt a Google-certified CMP which has integrated with the IAB Europe's Transparency and Consent Framework (TCF) when serving personalized ads to users in the EEA, the UK and Switzerland"
      - "Google does not require advertisers to use a CMP from the partner Program"
  - url: https://iabeurope.eu/wp-content/uploads/TCF_V-CMP_comms_TCFpoliciesV5.0.bAndSpecificationsV2.4ConfirmationOf-theTimeline_160726_IABEurope.pdf
    quotes:
      - "October 23, 2026 Deadline for CMPs to implement the new disclosures in web environments"
      - "February 23, 2027 Deadline for CMPs to implement the new disclosures in mobile app and CTV environments"
  - url: https://iabeurope.eu/all-you-need-to-know-about-the-transition-to-tcf-v2-3/
    quotes:
      - "TC Strings created before 28 February 2026 without a disclosedVendors segment remain valid after 28 February 2026."
      - "kept record of which Vendors were disclosed at the time TC Strings were initially created"
      - "TC Strings created after 28 February 2026 without this segment will be considered invalid."
  - url: https://privacy.ca.gov/2026/11/federal-express-to-change-practices-and-pay-close-to-3-million-fine-over-ccpa-privacy-violations/
    quotes:
      - "to pay an administrative fine of $2.975 million"
      - "its cookie controls—which were supposed to address online tracking technologies—did not work properly"
---

A banner is the visible part of a switch. If the switch is not wired to your tags, the banner is worse than none, because it makes a promise the site breaks. In November 2026 California fined FedEx $2.975 million in a case where, among other failures, its cookie controls did not work properly.[^7]

What the law asks of the wording and buttons is in [ePrivacy Directive](doc:concepts/compliance/eprivacy-directive#what-the-banner-has-to-do) for Europe and [CCPA](doc:concepts/compliance/ccpa-cpra#what-the-site-must-do) for California. They work in opposite directions: in Europe a tag waits for a yes, in California it may run until a no. One banner for everyone has to follow the stricter rule or change by region.

## Whether you need one

You need consent for storage and tracking that the visitor did not ask for. A site with only [exempt cookies](doc:concepts/compliance/eprivacy-directive#what-is-exempt), such as login and cart, has nothing to ask. Dropping a tag nobody uses is often cheaper than running a banner for it.

## Jobs the banner has to do

1. **Hold the tags back.** Nothing that needs consent may run first. [Tracking before consent](doc:concepts/consent-and-privacy/tracking-without-consent) has the methods and the test.
2. **Record the choice.** EU regulators suggest keeping details of the session, the consent process as it was then, and a copy of what the visitor was shown. Pointing to a correctly configured site is not enough.[^1] So keep old versions of the banner text.
3. **Remember it, including a no.** A cookie that keeps a preference the visitor expressed counts as essential,[^2] so storing a refusal needs no consent.
4. **Repeat it on every page.** Google's tags, for one, [do not store the answer](doc:concepts/consent-and-privacy/consent-mode-v2#mistakes-that-break-it).
5. **Undo it.** In Europe, withdrawing must be as easy as agreeing. Give visitors an always visible icon, or a link in a standard place such as the footer.[^2]

Withdrawal is the job most often left half done. Stopping new tags does not remove cookies that are already there. Your page can expire cookies on its own domain, except those marked `HttpOnly`, which JavaScript cannot touch; your server has to expire those. A cookie belongs to one domain,[^3] so it cannot delete a vendor's. For those, stop every request to the vendor. The French regulator has [fined a company for reading cookies after withdrawal](doc:concepts/compliance/cnil-guidelines#what-it-fines).

## Designs EU regulators object to

- Treating scrolling or swiping as agreement.[^1]
- Blocking the page until the visitor clicks "Accept".[^1] France [judges such walls case by case](doc:concepts/compliance/cnil-guidelines#the-banner).
- A refuse button whose text is too faint to read.[^2]
- A second list of "legitimate interest" switches in a deeper layer, which can make people think they have to refuse twice.[^2]
- Calling a marketing cookie "essential". Cookies change often, and the site owner is the one who must prove the label.[^2] Scan again after each new tag.

## How long an answer lasts

The GDPR sets no period. If what you do with the data changes considerably, the old consent is no longer valid.[^1] Adding an advertising vendor is a good reason to ask again. France calls [six months](doc:concepts/compliance/cnil-guidelines#the-banner) good practice, for a refusal as well as a yes.

## Build or buy

A site with one or two tags can manage with a small script of its own. A consent management platform (CMP) earns its price when you need regional rules, translations, scans and stored records.

One group has no choice. Publishers who show personalized Google ads in the EEA, the UK or Switzerland must use a Google-certified CMP that supports the Transparency and Consent Framework (TCF), the ad industry's standard consent signal. Google does not require advertisers to use one from its list.[^4]

If you use the TCF, keep the CMP current. Consent strings created after 28 February 2026 without the list of vendors shown to the visitor are invalid.[^6] Version 2.4 added new texts that CMPs had to show on websites by 23 October 2026, and must show in mobile and TV apps by 23 February 2027.[^5] A hosted CMP may update itself; a self-hosted one is yours to update.
