---
title: "FISMA"
group: "Security"
order: 7
terms: ["FISMA"]
summary: "What the US federal information security law requires of agencies, when it reaches contractors, and what it means for a government website."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.law.cornell.edu/uscode/text/44/3554
    quotes:
      - "information systems used or operated by an agency or by a contractor of an agency or other organization on behalf of an agency"
      - "Each agency shall develop, document, and implement an agency-wide information security program"
      - "to be performed with a frequency depending on risk, but no less than annually"
      - "security awareness training to inform personnel, including contractors"
      - "not later than 7 days after the date on which there is a reasonable basis to conclude that the major incident has occurred"
      - "commensurate with the risk and magnitude of the harm"
      - "the committees of Congress described in subsection"
  - url: https://www.law.cornell.edu/uscode/text/44/3551
    quotes:
      - "(Added Pub. L. 113–283, § 2(a), Dec. 18, 2014, 128 Stat. 3073.)"
      - "sections 3531 and 3541 of this title prior to repeal by Pub. L. 113–283"
  - url: https://www.law.cornell.edu/uscode/text/44/3553
    quotes:
      - "The Director shall oversee agency information security policies and practices"
      - "developing and overseeing the implementation of binding operational directives to agencies"
      - "to enforce accountability for compliance with such requirements"
  - url: https://www.law.cornell.edu/uscode/text/44/3555
    quotes:
      - "Each year each agency shall have performed an independent evaluation of the information security program"
      - "shall be performed by the Inspector General or by an independent external auditor"
  - url: https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.200.pdf
    quotes:
      - "Federal agencies must meet the minimum security requirements as defined herein through the use of the security controls in accordance with NIST Special Publication 800-53"
      - "the high water mark concept must be used to determine the overall impact level of the information system"
  - url: https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.199.pdf
    quotes:
      - "could be expected to have a limited adverse effect on organizational operations"
      - "could be expected to have a serious adverse effect on organizational operations"
      - "could be expected to have a severe or catastrophic adverse effect on organizational operations"
  - url: https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
    quotes:
      - "Unless directed by the governing procurement contract, this Directive does not apply to contractors"
      - "FCEB agencies must review all contracts to determine what modifications are necessary to comply"
      - "must complete remediation or mitigation action within the timeline (three days)"
      - "Is the vulnerable asset publicly exposed?"
      - "This Directive supersedes and hereby revokes BOD 19-02"
      - "Jun 10, 2026"
  - url: https://www.cisa.gov/directives
    quotes:
      - "This Directive supersedes and hereby revokes BOD 19-02 and BOD 22-01."
      - "require action on the part of certain federal agencies in the civilian Executive Branch"
      - "nor to certain systems operated by the Department of Defense or the Intelligence Community"
  - url: https://www.cisa.gov/news-events/directives/bod-18-01-enhance-email-and-web-security
    quotes:
      - "All publicly accessible Federal websites and web services provide service through a secure connection (HTTPS-only, with HSTS)"
      - "October 16, 2017"
      - "setting a DMARC policy of “reject” for all second-level domains and mail-sending hosts"
  - url: https://files.gao.gov/reports/GAO-26-108937/index.html
    quotes:
      - "OMB has not issued guidance for fiscal year 2026"
      - "Fiscal Year 2025 Guidance on Federal Information Security and Privacy Management Requirements, M-25-04 (Washington, D.C.: Jan. 15, 2025)"
  - url: https://justice.gov/opa/pr/defense-and-aerospace-contractors-ilc-dover-and-ilc-astrospace-agree-pay-13m-resolve
    quotes:
      - "have agreed to pay $13 million to resolve allegations that they violated the False Claims Act by failing to comply with cybersecurity requirements in their contracts"
      - "ILC allegedly had not fully implemented all cybersecurity controls in National Institute of Standards and Technology (NIST) Special Publications (SP) 800-171 and 800-53"
      - "allegations only and there has been no determination of liability"
---

FISMA is the law that makes each US federal agency run an information security program (44 U.S.C. § 3554). It also covers systems that a contractor runs on the agency's behalf, which is how it reaches private companies.[^1] If you do no work for an agency, directly or through another contractor, it does not apply to you.

The present law is the Federal Information Security Modernization Act of 2014, which replaced the earlier provisions.[^2] Texts that cite sections 3531 or 3541 describe older law.

## What agencies must do

Protection must match the harm that a breach would cause. Each agency has to assess risks, set policies, train staff and contractors, test its controls at least once a year, and plan its response to incidents. A major incident must be reported to Congress within 7 days of the point at which there is reason to believe it happened.[^1] An inspector general or outside auditor evaluates the program every year.[^4]

The Office of Management and Budget (OMB) sets policy and enforces it. The Department of Homeland Security issues binding directives,[^3] through its cybersecurity agency, CISA. These bind civilian agencies. National security systems and certain military and intelligence systems are exempt.[^8]

## Impact level decides the workload

The law leaves the details to federal standards. FIPS 199 rates a system by the harm that losing confidentiality, integrity or availability would do:[^6]

| Level | Expected harm |
|---|---|
| Low | Limited |
| Moderate | Serious |
| High | Severe or catastrophic |

The highest of the three ratings sets the level of the whole system. FIPS 200 then sends the agency to the control catalog, NIST SP 800-53.[^5] So one form that collects sensitive records can lift an otherwise simple website to a higher level and a much longer list of controls. Keep such forms on a separate system where you can.

## What it means for a government website

- **HTTPS and email.** A 2017 directive requires the public websites of those agencies to use HTTPS only, with [HSTS](doc:concepts/security/hsts-configuration). It also requires a DMARC policy of "reject" on agency domains.[^9]
- **Fast patching.** A directive of June 2026, BOD 26-04, replaced the earlier rules on known exploited vulnerabilities.[^8] The deadline now depends on factors such as whether the system is open to the public, and can be as short as three days.[^7] Public websites are the exposed case, so expect short deadlines for a CMS or plugin flaw.
- **Cloud services.** Hosting, forms and similar services may need [FedRAMP](doc:concepts/compliance/fedramp) certification.
- **Accessibility** comes from a different law, [Section 508](doc:concepts/compliance/section-508).

## When you are the contractor

Your contract is the document to read. BOD 26-04, for example, does not bind contractors unless the contract says so, but agencies must review their contracts to see what has to change.[^7] Look for the impact level, the control baseline, the incident reporting deadline, and who pays for the assessment.

The cost of failure usually comes through the contract as well. In 2026 two aerospace companies agreed to pay $13 million to settle False Claims Act allegations. One was that they had not fully put in place the NIST controls their federal contracts required. The settlement did not decide liability.[^11] Report gaps honestly, because a gap you disclose is a problem to fix, while a false statement about it can become a fraud case.

## Guidance for 2026 is late

OMB writes its FISMA instructions for a fiscal year at a time. Memo M-25-04, from January 2025, covers 2025. The Government Accountability Office reported that, as of July 2026, there was none for fiscal year 2026.[^10] We found none on OMB's list of memos on December 22, 2026, although that fiscal year ended in September. Check for a newer memo before you copy definitions or deadlines from an old one.
