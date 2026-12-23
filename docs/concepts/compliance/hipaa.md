---
title: "HIPAA (health)"
group: "Privacy: United States"
order: 15
terms: ["HIPAA"]
summary: "Which health sites HIPAA covers, when an analytics or ad tag discloses patient data, and what has to be posted on the website."
status: proven
checked: 2026-12-22
recheck: 2027-07-01
sources:
  - url: https://www.law.cornell.edu/cfr/text/45/160.103
    quotes:
      - "A health care provider who transmits any health information in electronic form in connection with a transaction covered by this subchapter."
      - "(1) A health plan."
      - "(2) A health care clearinghouse."
      - "creates, receives, maintains, or transmits protected health information for a function or activity regulated by this subchapter"
      - "Relates to the past, present, or future physical or mental health or condition of an individual"
      - "With respect to which there is a reasonable basis to believe the information can be used to identify the individual."
  - url: https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/index.html
    quotes:
      - "Tracking technologies on a regulated entity's user-authenticated webpages generally have access to PHI."
      - "when the individual visits a regulated entity's webpage and makes an appointment with a health care provider or enters symptoms in an online tool"
      - "if tracking technologies on a regulated entity's patient portal login page or registration page collect an individual's login information or registration information, that information is a disclosure of PHI"
      - "webpage that provides information about the hospital's job postings or visiting hours"
      - "the Court vacated the guidance to the extent it provides that HIPAA obligations are triggered in"
      - "do not constitute a valid HIPAA authorization"
      - "it is insufficient for a tracking technology vendor to agree to remove PHI from the information it receives or de-identify the PHI before the vendor saves the information"
      - "signing an agreement containing the elements of a BAA does not make a tracking technology vendor a business associate"
      - "for example a Customer Data Platform39 vendor, that will enter into a BAA with the regulated entity to de-identify online tracking information"
      - "as well as an individual's IP address or geographic location, device IDs, or any unique identifying code"
      - "The contents of this document do not have the force and effect of law"
      - "the HIPAA Rules do not apply to health information that an individual enters into a mobile app offered by an entity that is not regulated by HIPAA"
  - url: https://privacylaw.proskauer.com/2024/09/articles/hipaa-1/hhs-ocr-withdraws-appeal-following-unlawful-declaration-of-online-tracking-technologies-bulletin/
    quotes:
      - "On August 29, 2024, the Office for Civil Rights of the United States Department of Health and Human Services (\"HHS-OCR\") withdrew its appeal"
  - url: https://www.law.cornell.edu/cfr/text/45/164.508
    quotes:
      - "a covered entity must obtain an authorization for any use or disclosure of protected health information for marketing"
  - url: https://ag.ny.gov/press-release/2023/attorney-general-james-secures-300000-newyork-presbyterian-hospital-failing
    quotes:
      - "Most third-party companies received the user's IP address and the URL of the webpage that had loaded or the link that was clicked."
      - "the URL of the search result page would include \"spine-surgery\" and the third party would receive that health information about the user"
      - "NYP has agreed to pay $300,000"
      - "NYP formally reported the incident affected over 54,000 people"
  - url: https://www.law.cornell.edu/cfr/text/45/164.402
    quotes:
      - "is presumed to be a breach unless the covered entity or business associate, as applicable, demonstrates that there is a low probability that the protected health information has been compromised"
  - url: https://www.law.cornell.edu/cfr/text/45/164.404
    quotes:
      - "without unreasonable delay and in no case later than 60 calendar days after discovery of a breach"
  - url: https://www.law.cornell.edu/cfr/text/45/164.520
    quotes:
      - "A covered entity that maintains a web site that provides information about the covered entity's customer services or benefits must prominently post its notice on the web site"
  - url: https://www.dwt.com/blogs/privacy--security-law-blog/2026/11/hhs-finalizes-hipaa-rule-on-access-and-npp-changes
    quotes:
      - "Covered entities also must post a fee schedule on their website (if they have one)"
      - "By July 19, 2027: Post a compliant fee schedule on their website"
      - "will need to revise their NPPs (again) by July 19, 2027"
      - "The current 30-day deadline is replaced with"
      - "no later than 15 calendar days after receipt of the request"
  - url: https://hklaw.com/en/insights/publications/2026/07/hipaa-security-rule-amendments-now-projected-for-july-2027
    quotes:
      - "In January 2025, the U.S. Department of Health and Human Services' Office for Civil Rights (OCR) published a proposed rule to strengthen the HIPAA Security Rule."
      - "HIPAA Security Rule Amendments Now Projected for July 2027"
  - url: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-102/section-102.3
    quotes:
      - "Minimum 2024 141 145"
      - "due to willful neglect and was not corrected during the 30-day period"
      - "did not know and by exercising reasonable diligence, would not have known"
      - "Minimum 2024 71,162 73,011 Maximum 2024 2,134,831 2,190,294"
      - "Calendar Year Cap 2024 2,134,831 2,190,294"
  - url: https://public-inspection.federalregister.gov/2026-21524.pdf
    quotes:
      - "HHS will continue to use the 2025 civil monetary penalty levels because there will be no cost-of-living adjustment for 2026."
  - url: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-318
    quotes:
      - "This part does not apply to HIPAA-covered entities"
      - "A breach of security includes an unauthorized acquisition of unsecured PHR identifiable health information in a personal health record that occurs as a result of a data breach or an unauthorized disclosure."
  - url: https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising
    quotes:
      - "has agreed to pay a $1.5 million civil penalty for violating the rule"
      - "for failing to notify consumers and others of its unauthorized disclosures of consumers' personal health information to Facebook, Google, and other companies"
  - url: https://www.govinfo.gov/content/pkg/FR-2019-04-30/html/2019-08530.htm
    quotes:
      - "HHS will apply a different cumulative annual CMP limit for each of the four penalties tiers in the HITECH Act."
      - "This exercise of enforcement discretion is effective indefinitely."
---

HIPAA depends on who runs the site, not on how sensitive the topic is. It covers health plans, health care clearinghouses and providers that send health information electronically for standard transactions such as billing, plus the vendors ("business associates") that handle patient data for them (45 CFR § 160.103).[^1] On a covered site, an ordinary analytics or ad tag can disclose patient data without anyone intending it.

## When a tag discloses patient data

Protected health information (PHI) is information that relates to a person's health, care or payment for care and that could reasonably identify them.[^1] An IP address or a device ID can be the identifying half.[^2] The page can be the health half.

The HHS Office for Civil Rights (OCR) sorts pages this way in its bulletin on tracking technologies.[^2] The bulletin is guidance and says itself that it lacks the force of law.[^2]

| Page | OCR's view |
|---|---|
| Patient portal, or anything behind a login | Tags generally have access to PHI |
| Portal login and registration forms | PHI, if the tag collects what is typed |
| Appointment booking or symptom checker, no login needed | PHI, if the tag collects an email address or the reason for the visit |
| Job postings, visiting hours | Not PHI |
| Public page about a condition or a doctor | Contested; see below |

On June 20, 2024 a federal court in Texas struck out the part of the bulletin that treated an IP address plus a visit to a public page about a condition or provider as enough to trigger HIPAA.[^2] HHS dropped its appeal that August.[^3] The rest of the bulletin is still on the HHS site.

The leak is often in the URL. New York's Attorney General found that NewYork-Presbyterian's tags sent third parties the visitor's IP address and the page address, so a search for "spine surgery" arrived with those words in it. The hospital paid $300,000 and reported the incident as affecting over 54,000 people.[^5]

## What makes a tag lawful

A vendor may receive PHI only if a Privacy Rule permission applies and the vendor has signed a business associate agreement (BAA), or if the patient has signed a HIPAA authorization.[^2] Marketing uses need the authorization, with narrow exceptions (§ 164.508(a)(3)).[^4] OCR rules out the usual shortcuts:[^2]

- A cookie banner is not a HIPAA authorization.
- A vendor's promise to strip out PHI after receiving it is not enough.
- A signed BAA does not turn a vendor into a business associate if it does not otherwise meet the definition.

If a vendor will not sign, OCR's suggested route is an intermediary that will, such as a customer data platform, which removes identifying data before passing anything on.[^2] The simpler choice is to keep third-party tags off booking, search, login and portal pages altogether. Check what the remaining ones send; see [personal data in tags and URLs](doc:concepts/consent-and-privacy/pii-exposure).

If PHI does go to a vendor without permission, it is presumed to be a breach unless a risk assessment shows a low probability of compromise (§ 164.402).[^6] Patients must be told within 60 days of discovery at the latest (§ 164.404).[^7]

## What the website must show

A covered entity whose site describes its services must post its notice of privacy practices prominently on it (§ 164.520(c)(3)).[^8]

A Privacy Rule update issued in November 2026 adds to this. According to the law firm Davis Wright Tremaine, by July 19, 2027 covered entities must post a fee schedule for copies of records on their website, and nearly all must revise their privacy notice. The deadline for answering a records request falls from 30 days to 15.[^9]

The larger rewrite of the Security Rule, proposed in January 2025, is not final. As of July 2026 it was projected for July 2027.[^10]

## Penalties

Federal penalties run from $145 per violation, where the organization could not reasonably have known, to $2,190,294 for willful neglect left uncorrected. The regulation sets the same calendar-year cap, $2,190,294, for every level of fault.[^11] Since 2019, though, HHS has applied lower yearly caps to the less serious levels as a matter of enforcement policy, with no end date.[^15] HHS made no inflation adjustment for 2026, so the 2025 amounts still apply.[^12]

## Health sites HIPAA does not cover

Data that people type into an app from a company outside HIPAA is not protected by HIPAA.[^2] The FTC's Health Breach Notification Rule (16 CFR Part 318) may apply instead. It covers personal health records held by companies outside HIPAA, and it counts an unauthorized disclosure as a breach, not only a hack.[^13] GoodRx agreed to pay $1.5 million in 2023 for not telling users that it had disclosed their health information to Facebook, Google and others.[^14]
