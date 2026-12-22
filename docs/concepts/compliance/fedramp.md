---
title: "FedRAMP"
group: "Security"
order: 6
terms: ["FedRAMP"]
summary: "How a cloud service becomes certified for US federal agencies under the 2026 rules, which dates matter, and which web tools fall outside the program."
status: proven
checked: 2026-12-22
recheck: 2027-01-01
sources:
  - url: https://www.fedramp.gov/2026/authority/law/gsa/index.md
    quotes:
      - "provides a standardized, reusable approach to security assessment and authorization for cloud computing products and services that process unclassified information used by agencies"
  - url: https://www.fedramp.gov/2026/providers/updating/changes/index.md
    quotes:
      - "| FedRAMP authorization | FedRAMP Certification |"
      - "| Impact Levels / Low, Moderate, High | Certification Class / A, B, C, D |"
      - "believing that a \"FedRAMP authorization\" was a blanket risk acceptance that applied across the entire federal government (it is not)"
      - "Existing FedRAMP Rev5 Certifications will remain active until at least December 31, 2028, unless FedRAMP is otherwise directed."
      - "a transition away from Word and Excel-based templates to simplified JSON documents"
      - "The Consolidated Rules for 2026 take effect on July 4, 2026"
  - url: https://www.fedramp.gov/2026/providers/start/type/index.md
    quotes:
      - "FedRAMP 20x Certifications are processed directly by FedRAMP and do not require an active agency contract or sponsor."
      - "is currently the only option for cloud services that run their own infrastructure or require a FedRAMP Class D Certification"
      - "FedRAMP Rev5 Certifications typically require an active agency contract or sponsor in advance."
      - "Intended for cloud-native services built on FedRAMP Certified infrastructure or platforms."
  - url: https://www.fedramp.gov/2026/providers/updating/deadlines/index.md
    quotes:
      - "For FedRAMP Rev5, all new applications for FedRAMP Certification MUST follow all applicable Consolidated Rules for 2026."
      - "No new applications for FedRAMP Rev5 Certification will be accepted."
      - "all cloud service offerings that are not fully following the Consolidated Rules for 2026 will lose their FedRAMP Certification"
      - "will expire no later than December 31, 2028"
      - "Each Ruleset has a different set of mandatory adoption requirements aligned around a different date range"
  - url: https://www.fedramp.gov/2026/agencies/use/classes/index.md
    quotes:
      - "Certification Classes indicate the level of assurance provided, not the level of security or protection provided!"
      - "Adequate for use in pilots, during configuration and testing, or for extremely low or negligible risk use cases"
      - "Adequate for use in most Low impact agency information systems"
      - "Adequate for use in most Low or Moderate impact agency information systems"
      - "Adequate for use in most agency information systems regardless of the impact level"
      - "Agencies should not treat Certification Classes as one-for-one replacements for Low, Moderate, or High impact levels."
  - url: https://www.fedramp.gov/2026/providers/20x/a/fedramp-certification/
    quotes:
      - "from one of the following alternative security frameworks within the past 12 months"
      - "SOC 2 Type II"
      - "GovRAMP at any Impact Level"
      - "FedRAMP Rev5 (including FedRAMP Ready) at any historical Impact Level"
  - url: https://www.fedramp.gov/2026/providers/start/class/index.md
    quotes:
      - "cloud service providers that are looking to enter the federal market should start with a FedRAMP Class A Certification"
      - "generally should not go straight to FedRAMP Class C or Class D Certification unless they have an existing contract with a government agency"
  - url: https://www.fedramp.gov/2026/scope/index.md
    quotes:
      - "Only a federal agency can determine if their use case for a cloud service falls within the scope of FedRAMP."
      - "the specific agency use case for adoption is what matters, not the service itself"
      - "Public web analytics and uptime monitoring"
      - "Font libraries"
      - "Basic CAPTCHA services on public facing non-sensitive sites and forms"
      - "Social media and communications platforms used in accordance with agency social media policies"
      - "Search engines"
  - url: https://www.law.cornell.edu/uscode/text/44/3608
    quotes:
      - "the repeal of this section is effective on the date that is 5 years after Dec. 23, 2022"
  - url: https://www.fedramp.gov/2026/authority/law/agencies/index.md
    quotes:
      - "shall be presumed adequate for use in an agency authorization to operate cloud computing products and services"
      - "there is a demonstrable need for additional security requirements"
  - url: https://justice.gov/opa/pr/defense-and-aerospace-contractors-ilc-dover-and-ilc-astrospace-agree-pay-13m-resolve
    quotes:
      - "have agreed to pay $13 million to resolve allegations that they violated the False Claims Act"
      - "November 3, 2026"
      - "without requiring and ensuring that the third party met security requirements equivalent to the Federal Risk and Authorization Management Program (FedRAMP) Moderate baseline"
      - "allegations only and there has been no determination of liability"
  - url: https://www.fedramp.gov/2026/providers/start/path/index.md
    quotes:
      - "| **20x** | Class D | Coming In 2027 | Unavailable |"
---

FedRAMP is the US government's shared security review for cloud services that handle agencies' unclassified information.[^1] One certification can be reused by many agencies, so a vendor does not start over with each. It matters to you if you sell a cloud product to federal agencies, or build a site for one.

Most older guides are out of date. The rules were rewritten in 2026: an "authorization" is now called a certification, and the Low, Moderate and High levels became classes A to D.[^2]

## Two routes, one of them closing

| | 20x | Rev5 |
|---|---|---|
| Built for | Cloud-native services on infrastructure that is already certified | Services that run their own infrastructure, or need class D |
| Agency sponsor | Not needed | Typically needed |

The table follows FedRAMP's own comparison.[^3] A 20x route for class D is due in 2027.[^12] For most new products 20x is the better investment, because Rev5 stops taking applications in June 2027.[^4]

## Pick a class

A class describes how much proof the provider gives agencies, not how secure the product is.[^5]

| Class | Usually adequate for |
|---|---|
| A | Pilots, testing and uses with extremely low or negligible risk |
| B | Most low-impact systems |
| C | Most low- and moderate-impact systems |
| D | Most systems at any impact level |

FedRAMP tells agencies not to treat the classes as new names for the old levels.[^5] An agency still rates its own system under [FISMA](doc:concepts/compliance/fisma) and decides whether the service fits.

FedRAMP recommends that newcomers start with class A, and avoid starting at C or D without an agency contract that calls for it.[^7] Class A builds on an assessment completed in the past 12 months, and only three kinds count: [SOC 2](doc:concepts/compliance/soc-2) type 2, GovRAMP and FedRAMP Rev5. An ISO 27001 certificate is not on the list.[^6]

## Dates that matter

The 2026 rules took effect on July 4, 2026.[^2] The next dates are:[^4]

| Date | What happens |
|---|---|
| January 1, 2027 | New Rev5 applications must follow the 2026 rules in full |
| June 11, 2027 | No new Rev5 applications |
| February 1, 2028 | Services that do not fully follow the 2026 rules lose certification |
| December 31, 2028 | The 2026 rules expire at the latest, and newer ones take over |

Existing Rev5 certifications stay active until at least December 31, 2028, but their holders have work to do before then. Certification documents move from Word and Excel templates to JSON, for example.[^2] FedRAMP publishes different deadlines for each set of rules, so check the list for your type.[^4]

The law behind the program also has an end date. The section that creates FedRAMP is repealed on December 23, 2027 unless Congress acts.[^9]

## Certification is not permission

A certification does not let an agency switch your product on. Each agency still issues its own authorization to operate. It must presume that the FedRAMP assessment is adequate, but may ask for more if it shows a need.[^10] Believing that one certification covered the whole government is a mistake FedRAMP names as a reason for the new wording.[^2]

## Tools on a public agency website

Not every web service an agency uses needs FedRAMP. Its guidance lists public web analytics, uptime monitoring, font libraries and basic CAPTCHA on non-sensitive forms as examples of services with negligible risk. Search engines, and social media used under agency policy, are also out of scope.[^8]

The use decides, not the product, and only the agency can make the call.[^8] The same analytics tool may be out of scope on a public news page and in scope inside a benefits portal. If you are the contractor, get the agency's decision in writing before you add the tag.

## What a broken contract can cost

Certification is a requirement of federal customers, not a duty of every cloud company. The legal risk lies in breaking a contract that calls for it. One allegation in a $13 million False Claims Act settlement of November 2026 was that two aerospace companies stored controlled unclassified information with a cloud company without making sure it met requirements equivalent to the FedRAMP Moderate baseline. The settlement did not decide liability.[^11] The [FISMA page](doc:concepts/compliance/fisma#when-you-are-the-contractor) covers the contractor's side.
