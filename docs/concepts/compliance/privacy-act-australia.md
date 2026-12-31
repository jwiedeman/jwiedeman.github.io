---
title: "Privacy Act (Australia)"
group: "Privacy: rest of the world"
order: 7
summary: "Who must follow Australia's Privacy Act, what the 2026 tracking pixel decisions require, and the new rules on automated decisions and children."
status: proven
checked: 2026-12-30
recheck: 2027-02-15
sources:
  - url: https://www.legislation.gov.au/C2004A03712/2026-12-10/2026-12-10/text/original/epub/OEBPS/document_1/document_1.html
    quotes:
      - "Compilation date: 10 December 2026"
      - "if its annual turnover for the previous financial year is $3,000,000 or less"
      - "provides a health service to another individual and holds any health information"
      - "discloses personal information about another individual to anyone else for a benefit, service or advantage"
      - "the organisation or operator carries on business in Australia or an external Territory"
      - "an individual who is reasonably identifiable"
      - "An APP entity must not collect sensitive information about an individual unless"
      - "At or before the time or, if that is not practicable, as soon as practicable after, an APP entity collects personal information"
      - "it is impracticable to obtain that consent"
      - "the individual would not reasonably expect the organisation to use or disclose the information for that purpose"
      - "to notify the contents of the statement to each of the individuals who are at risk from the eligible data breach"
      - "provides a simple means by which the individual may easily request not to receive direct marketing communications"
      - "take such steps as are reasonable in the circumstances to ensure that the overseas recipient does not breach the Australian Privacy Principles"
      - "is taken, under section 16C, to have been done, or engaged in, by the APP entity"
      - "the entity has arranged for a computer program to make, or do a thing that is substantially and directly related to making, a decision"
      - "could reasonably be expected to significantly affect the rights or interests of an individual"
      - "the assessment is completed within 30 days"
      - "would be likely to result in serious harm to any of the individuals to whom the information relates"
      - "do so as soon as practicable after the entity becomes so aware"
      - "(a) $50,000,000;"
      - "3 times the value of that benefit"
      - "30% of the adjusted turnover of the body corporate during the breach turnover period"
      - "must not exceed 2,000 penalty units"
      - "must not exceed 200 penalty units"
      - "establishes a cause of action in tort for serious invasions of privacy"
  - url: https://www.allens.com.au/insights-news/insights/2026/07/tracking-pixels-targeted-advertising-and-compliance-lessons-from-recent-oaic-determinations/
    quotes:
      - "collecting sensitive information without individuals' consent, in contravention of APP 3.3"
      - "using or disclosing sensitive information for direct marketing purposes without consent, in contravention of APP 7.1"
      - "even without the identity of targeted individuals being known to Medmate or Monash"
      - "they each had control and authority over the collection of the tracking pixel data"
      - "the relevant decisions are likely to go to appeal or review, this is likely to take at least a year"
      - "The publication of a privacy policy in isolation is insufficient to notify individuals"
      - "a generic cookies consent pop-up will be insufficient where sensitive information is collected via tracking pixels"
      - "the mere act of visiting a health-related website"
      - "Retargeting individuals based on their online behaviour constitutes use of personal information for direct marketing purposes"
  - url: https://privacymatters.dlapiper.com/2026/06/australia-pixel-perfect-the-regulator-addresses-use-of-tracking-pixels/
    quotes:
      - "On 11 June 2026, the Office of the Australian Information Commissioner (OAIC) published two determinations"
      - "Both entities were ordered to cease use of tracking pixels until appropriate consent mechanisms were implemented"
  - url: https://digitalpolicyalert.org/change/21298-privacy-amendment-personal-data-protection-act-2026
    quotes:
      - "including data protection regulation for automated decision making enters into force"
  - url: https://idtechwire.com/australia-registers-childrens-online-privacy-code-requiring-services-to-check-whether-users-are-children/
    quotes:
      - "registered the Privacy (Children’s Online Privacy) Code 2026 on December 10"
      - "it will take effect 12 months after registration"
      - "social media services, relevant electronic services and designated internet services that are likely to be accessed by children"
      - "Children under 15 generally cannot give consent"
  - url: https://consultations.ag.gov.au/rights-and-protections/privacy-reform/
    quotes:
      - "Exposure Draft Privacy Amendment (Personal Data Protection) Bill 2026"
      - "Closed 18 Sep 2026"
  - url: https://www.legislation.gov.au/C2014A00093/2024-03-20/2024-03-20/text/original/epub/OEBPS/document_1/document_1.html
    quotes:
      - "5 times the pecuniary penalty specified for the civil penalty provision"
  - url: https://www.sparke.com.au/insights/a-new-era-for-privacy-in-australia-implications-of-privacy-act-reform-tranche-2/
    quotes:
      - "Location data, behavioural pattens, pseudonyms and unique identifiers are also going to come within the scope"
      - "a single 'fair and reasonable' test"
      - "within 72 hours (as opposed to 'as soon as practicable')"
      - "The absence of change to the small business exemption means"
---

Australia's national data protection law is the Privacy Act 1988. It sets 13 Australian Privacy Principles (APPs) for handling personal information. It has no cookie banner rule, but decisions in 2026 applied it squarely to advertising pixels. Section numbers here follow the compilation of 10 December 2026.[^1]

## Who is covered

A business with an annual turnover of A$3 million or less is generally exempt. The exemption is lost by, among others, health service providers that hold health information and businesses that disclose personal information for a benefit (section 6D). A foreign company is covered if it carries on business in Australia (section 5B).[^1]

A small shop that trades customer data for a service should not assume that it is exempt.

## Pixels count as collecting personal information

In June 2026 the regulator, the OAIC, published decisions against two health companies, Medmate and Monash IVF. Both had to stop using tracking pixels until they had proper consent.[^3] The reasoning, as summarized by the law firm Allens, reaches further than health:[^2]

- A person can be "reasonably identifiable" from pixel data if it lets a platform show them individual ads, even if the site never learns who they are.
- The site collects the data, not only the platform, because the site controls the pixel.
- A privacy policy alone is not enough notice.
- A generic cookie pop-up is not valid consent for sensitive information.

The Commissioner has acknowledged that the decisions are likely to be appealed or reviewed, and Allens expects that to take at least a year.[^2] Until a tribunal says otherwise, they show how the regulator reads the Act.

For a site about health, the pages someone views can themselves be sensitive information,[^2] which needs consent (APP 3.3). For other sites the main duties are notice at or before collection (APP 5) and a simple opt-out from direct marketing (APP 7). Marketing use that the person would not reasonably expect needs consent as well, unless asking is impracticable (APP 7.3).[^1] Retargeting counts as direct marketing in the Commissioner's reading.[^2]

## Sending data to overseas vendors

Before disclosing personal information abroad you must take reasonable steps to make sure the recipient follows the principles. In some circumstances its breach is treated as yours (APP 8.1).[^1]

## Data breaches

If you suspect a breach likely to cause serious harm, take all reasonable steps to assess it within 30 days (section 26WH). Once you have reasonable grounds to believe it happened, send the regulator a statement as soon as practicable (section 26WK) and notify the people affected or at risk (section 26WL).[^1]

## New since 10 December 2026

**Automated decisions.** Privacy policies must now explain decisions that a computer program makes, or substantially helps to make, if they could significantly affect someone's rights or interests and use personal information (APP 1.7).[^1] The rule started on 10 December 2026.[^4] Credit checks, fraud blocks and automated hiring screens are the likely cases on a website.

**Children.** The Children's Online Privacy Code was registered on 10 December 2026 and takes effect 12 months later. It covers social media and many other online services likely to be accessed by children. Under-15s generally cannot give consent under it, according to the trade site ID Tech.[^5]

## Penalties

| Contravention | Maximum for a company |
|---|---|
| Serious interference with privacy (section 13G) | The greatest of A$50 million, three times the benefit gained, or 30% of adjusted turnover for the period if the benefit cannot be determined |
| Other interference with privacy (section 13H) | 10,000 penalty units |
| Specific faults, such as a deficient privacy policy or no marketing opt-out (section 13K) | 1,000 penalty units |

The Act itself states the last two as 2,000 and 200 units;[^1] the maximum for a company is five times that under the Regulatory Powers Act (section 82).[^7] Individuals can also sue over a serious invasion of privacy (Schedule 2).[^1]

## A second round of reform is only a draft

The government consulted on an exposure draft of a further bill until 18 September 2026.[^6] It would widen personal information to cover identifiers and behavioral patterns, apply one "fair and reasonable" test to handling data, and set a 72-hour limit for reporting breaches. It keeps the small business exemption, according to the law firm Sparke Helmore.[^8] We found no bill before Parliament when this page was checked.
