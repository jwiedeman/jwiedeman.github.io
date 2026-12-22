---
title: "Virginia VCDPA"
group: "Privacy: United States"
order: 11
terms: ["VCDPA","Virginia Consumer Data Protection Act"]
summary: "What Virginia's privacy law asks of a website, why ad pixels may not be a \"sale\" there, and the 2026 ban on selling precise location."
status: proven
checked: 2026-12-22
recheck: 2027-03-31
sources:
  - url: https://law.lis.virginia.gov/vacodefull/title59.1/chapter53/
    quotes:
      - "control or process personal data of at least 100,000 consumers or (ii) control or process personal data of at least 25,000 consumers and derive over 50 percent of gross revenue from the sale of personal data"
      - "It does not include a natural person acting in a commercial or employment context."
      - "(iv) nonprofit organization; or (v) institution of higher education"
      - "means the exchange of personal data for monetary consideration by the controller to a third party"
      - "selected based on personal data obtained from that consumer's activities over time and across nonaffiliated websites or online applications"
      - "Advertisements based on activities within a controller's own websites or online applications"
      - "Processing personal data processed solely for measuring or reporting advertising performance, reach, or frequency."
      - "the controller shall clearly and conspicuously disclose such processing, as well as the manner in which a consumer may exercise the right to opt out of such processing"
      - "Not sell or offer for sale precise geolocation data concerning a consumer."
      - "within a radius of 1,750 feet"
      - "Not process sensitive data concerning a consumer without obtaining the consumer's consent"
      - "in all cases within 45 days of receipt of the request"
      - "Within 60 days of receipt of an appeal, a controller shall inform the consumer in writing"
      - "A controller shall conduct and document a data protection assessment of each of the following processing activities"
      - "limit a minor's use of such social media platform to one hour per day"
      - "The Attorney General shall have exclusive authority to enforce the provisions of this chapter."
      - "shall provide a controller or processor 30 days' written notice"
      - "civil penalties of up to $7,500 for each violation"
      - "Controllers shall not require a consumer to create a new account in order to exercise consumer rights"
      - "be subject to, a private right of action"
      - "financial institution or data subject to Title V of the federal Gramm-Leach-Bliley Act"
      - "To delete personal data provided by or obtained about the consumer"
      - "obtain a copy of the consumer's personal data that the consumer previously provided to the controller"
      - "opting the consumer out of the processing of such personal data for any purpose except for those exempted"
  - url: https://fpf.org/wp-content/uploads/2025/07/FPF-Effective-Dates-Chart-v1.7.pdf
    quotes:
      - "Right to Cure? Opt-Out Signals?"
      - "July 1, 2026 for location data amendment."
      - "January 1, 2023"
  - url: https://www.hunton.com/privacy-and-cybersecurity-law-blog/virginia-appeals-preliminary-injunction-barring-enforcement-of-age-based-restrictions-on-social-media-use
    quotes:
      - "On March 3, 2026, the Virginia Attorney General appealed a U.S. District Court's grant of a preliminary injunction"
  - url: https://netchoice.org/netchoice-v-miyares-virginia/
    quotes:
      - "On February 27, 2026, the district court granted NetChoice's motion for preliminary injunction."
      - "Virginia filed its reply brief on June 12, 2026."
---

The Virginia Consumer Data Protection Act lets Virginians opt out of targeted advertising and the sale of their data, and requires consent before you use sensitive data. It is narrower than [California's law](doc:concepts/compliance/ccpa-cpra): only exchanges for money count as sales, and the Attorney General must offer 30 days to fix a problem before suing. The statute is Code of Virginia §§ 59.1-575 to 59.1-584,[^1] in force since January 1, 2023.[^2]

## Who is covered

The law applies if you do business in Virginia or target its residents, and in a year handle the personal data of 100,000 residents, or of 25,000 while earning over half of gross revenue from selling personal data. Nonprofits, colleges, HIPAA-covered organizations and financial institutions under the Gramm-Leach-Bliley Act are exempt. People acting as employees or for a business do not count as consumers (§§ 59.1-575 and 576).[^1]

## What it means for tags

A sale is an exchange "for monetary consideration", so data that goes to an analytics or advertising company with no payment involved is generally not a sale here. Targeted advertising is a separate opt-out, and that one does reach retargeting: it covers ads chosen from a person's activity over time across unrelated sites. Ads based on activity on your own site are outside it, and so is processing done only to measure ad performance (§ 59.1-575).[^1]

If you use targeted advertising or sell data, you must say so clearly and explain how to opt out. You may not make people create an account to do it (§ 59.1-578).[^1]

The law has no duty to honor browser signals such as Global Privacy Control; the Future of Privacy Forum's tracker also lists Virginia as a state without one.[^2] Many [other states](doc:concepts/compliance/state-privacy-law-comparison) do require it, so most sites should honor the signal for everyone.

## Location data

Since July 1, 2026[^2] you may not sell precise location data or offer it for sale. The ban has no exception for consent. Precise means within 1,750 feet. Other uses of precise location still need consent, because it is sensitive data (§§ 59.1-575 and 578).[^1] An app that passes GPS coordinates to a partner for money has to stop, whatever its permission screen says.

## Requests and assessments

People can see, correct and delete their data, and take a copy of what they gave you. Deletion also covers data you obtained about them elsewhere, but for that data you may keep a minimal record of the request, or stop processing the data, instead of erasing it. Answer within 45 days, and answer an appeal within 60 (§ 59.1-577).[^1]

Before targeted advertising, selling data, or using sensitive data, write a data protection assessment. The Attorney General can demand to see it (§ 59.1-580).[^1]

## The one-hour social media rule is on hold

A 2025 amendment tells social media platforms to limit users under 16 to one hour a day unless a parent changes it (§ 59.1-577.1).[^1] It is still printed in the code, but a federal court blocked its enforcement with a preliminary injunction on February 27, 2026,[^4] and Virginia appealed on March 3.[^3] The last appeal brief was filed on June 12, 2026.[^4] We found no ruling on the appeal when we checked, so look for one before relying on this.

## Penalties

Only the Attorney General can enforce the law; individuals cannot sue. After a written notice you have 30 days to fix the violation and confirm in writing that it is fixed. If you do not, or if you break that promise, the penalty is up to $7,500 per violation (§ 59.1-584).[^1]
