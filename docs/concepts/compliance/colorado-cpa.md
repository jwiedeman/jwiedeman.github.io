---
title: "Colorado CPA"
group: "Privacy: United States"
order: 4
terms: ["Colorado Privacy Act"]
summary: "Colorado requires sites to honor Global Privacy Control, can count unpaid data swaps as sales, covers nonprofits, and fines up to $20,000 per violation."
status: proven
checked: 2026-12-22
recheck: 2027-01-01
sources:
  - url: https://coag.gov/resources/colorado-privacy-act/
    quotes:
      - "The law applies to entities, including nonprofits, that conduct business in Colorado"
      - "it means 100,000 Colorado residents"
      - "derive revenue or receive a discount on the price of goods or services from the sale of personal data and process or control the personal data of at least 25,000 consumers"
      - "a Controller must obtain Consent to use Personal Data obtained through a Bona Fide Loyalty Program for Targeted Advertising"
      - "Exclusively online companies that interact directly with consumers need only provide an email address for submitting requests."
      - "Only the Attorney General and District Attorneys can enforce the CPA."
      - "Biometric data that is used for identifying an individual."
      - "Data controllers must respond to consumer requests within 45 days of receiving the request."
      - "codified at C.R.S. Sections 6-1-1301 through 6-1-1315"
      - "The state legislature created this council during the 2026 legislative session"
  - url: https://colorado.public.law/statutes/crs_6-1-1303
    quotes:
      - "means the exchange of personal data for monetary or other valuable consideration by a controller to a third party"
  - url: https://colorado.public.law/statutes/crs_6-1-1306
    quotes:
      - "Effective July 1, 2024, a controller that processes personal data for purposes of targeted advertising or the sale of personal data shall allow consumers"
      - "in a clear, conspicuous, and readily accessible location outside the privacy notice"
      - "the consent takes precedence over any choice reflected through the universal opt-out mechanism"
      - "must also allow the consumer to revoke the consent as easily as it is affirmatively provided"
      - "Within forty-five days after receipt of an appeal"
  - url: https://coag.gov/uoom/
    quotes:
      - "Currently, GPC is the only UOOM considered valid by The Department."
      - "businesses must include an explanation of how requests using UOOMs (including GPC) will be processed within their privacy policy"
  - url: https://www.law.cornell.edu/regulations/colorado/4-CCR-904-3-5.08
    quotes:
      - "for the associated browser or device, and, if known, for the Consumer"
      - "a Controller may not require a Consumer to login or otherwise Authenticate themself"
      - "the Controller may display on its website \"Opt-Out Preference Signal Honored\""
  - url: https://content.leg.colorado.gov/sites/default/files/2025a_276_signed.pdf
    quotes:
      - "WITHIN A RADIUS OF ONE THOUSAND EIGHT HUNDRED FIFTY FEET."
      - "(e) PRECISE GEOLOCATION DATA."
      - "A controller shall not process OR SELL a consumer's sensitive data without first obtaining the consumer's consent"
  - url: https://leg.colorado.gov/bills/sb24-041
    quotes:
      - "regardless of the volume of or amount of revenue derived from that activity"
      - "For targeted advertising, selling the minor's personal data"
      - "Effective October 1. 2025"
      - "is required to implement an age verification or age-gating system"
  - url: https://content.leg.colorado.gov/sites/default/files/2024a_041_signed.pdf
    quotes:
      - "THIS SUBSECTION (1)(d)(II) IS REPEALED, EFFECTIVE DECEMBER 31, 2026."
      - "TO ENFORCE SECTION 6-1-1305.5, 6-1-1308.5, OR 6-1-1309.5"
      - "\"MINOR\" MEANS ANY CONSUMER WHO IS UNDER EIGHTEEN YEARS OF AGE."
  - url: https://colorado.public.law/statutes/crs_6-1-1311
    quotes:
      - "a violation of this part 13 is a deceptive trade practice"
      - "This subsection (1)(d) is repealed, effective January 1, 2025."
  - url: https://colorado.public.law/statutes/crs_6-1-112
    quotes:
      - "a civil penalty of not more than twenty thousand dollars for each such violation"
      - "shall constitute a separate violation with respect to each consumer or transaction involved"
  - url: https://portal.ct.gov/ag/press-releases/2025-press-releases/connecticut-california-and-colorado-announce-joint-investigative-privacy-sweep
    quotes:
      - "the coalition sent letters to businesses that do not appear to be processing consumer requests to opt out of the sale of their personal information submitted via the GPC"
      - "This sweep reinforces the three states' 2025 Data Privacy Day educational efforts"
  - url: https://www.venable.com/insights/publications/2026/07/2026-mid-year-state-privacy-law-update
    quotes:
      - "Colorado's amended AI law takes effect January 1, 2027."
---

The Colorado Privacy Act lets residents opt out of targeted advertising, the sale of their data and some profiling. Its most practical rule for a website is that a Global Privacy Control signal is a valid opt-out, and has been since July 1, 2024.[^4] The law is C.R.S. §§ 6-1-1301 to 6-1-1315.[^1]

## Who is covered

The law applies if you do business in Colorado or target its residents, and in a year you either:[^1]

- handle the personal data of 100,000 Colorado residents, or
- handle the data of 25,000 residents and earn revenue, or get a discount, from selling personal data

Two things widen the net. Nonprofits are covered,[^1] unlike in [Virginia](doc:concepts/compliance/virginia-vcdpa) or [Utah](doc:concepts/compliance/utah-ucpa). And a sale is any exchange "for monetary or other valuable consideration" (§ 6-1-1303),[^2] so giving data to an ad company in return for a service or a lower price can count.

## Honor the browser signal

If you sell data or use it for targeted advertising, you must accept opt-outs from a "universal opt-out mechanism" (§ 6-1-1306).[^3] The Attorney General keeps the list of valid ones, and Global Privacy Control is the only entry.[^4]

- Apply the opt-out to the browser or device, and to the person if you know who they are. You may not require a login first (Rule 5.08).[^5]
- Explain in your privacy policy how you handle these signals (Rule 6.03).[^4]
- Put an opt-out link in the privacy notice and also somewhere easy to find outside it.[^3]
- You may show a message such as "Opt-Out Preference Signal Honored".[^5] Colorado makes this optional; [California requires it](doc:concepts/compliance/ccpa-cpra#what-the-site-must-do).

A visitor's consent overrides the signal, but only after a clear notice of what they are agreeing to, and withdrawing consent must be as easy as giving it (§ 6-1-1306).[^3] A generic "Accept all" button is a weak basis for ignoring the signal.

In 2025 Colorado, Connecticut and California jointly wrote to businesses that appeared to ignore it.[^11]

## Where consent is required

**Sensitive data.** You need consent to use it or sell it. Since 2025 that includes location within 1,850 feet,[^6] a slightly wider circle than [Virginia's](doc:concepts/compliance/virginia-vcdpa#location-data) 1,750 feet. The Attorney General's FAQ still shows an older list without location,[^1] so follow the statute.

**Loyalty programs.** The Attorney General says you need consent to use data from a loyalty program for targeted advertising.[^1]

**Minors.** Since October 1, 2025, an online service that knows a user is under 18, or deliberately ignores it, needs consent before using their data for targeted advertising or selling it. For children under 13 a parent must give it. This rule has no size limit. You do not have to verify ages.[^7][^8]

## Requests

Answer within 45 days. A business that operates only online can take requests by email alone.[^1] If you refuse, people can appeal, and you have 45 days to answer that too (§ 6-1-1306).[^3]

## Penalties, and the last fix period

A violation is a deceptive trade practice.[^9] The penalty is up to $20,000 each, counted separately for every consumer or transaction involved (§ 6-1-112).[^10] The Attorney General and district attorneys enforce the law; individuals cannot sue.[^1]

The general 60-day period to fix a problem ended on January 1, 2025.[^9] The rules for minors kept their own 60-day period, and that one is repealed on December 31, 2026.[^8]

## Related changes

A separate Colorado law on automated decisions takes effect on January 1, 2027.[^12] The 2026 legislature also created an advisory council on privacy. Its role is only advisory.[^1]
