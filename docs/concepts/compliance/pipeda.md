---
title: "PIPEDA (Canada)"
group: "Privacy: rest of the world"
order: 2
terms: ["PIPEDA"]
summary: "Which Canadian and foreign sites the federal privacy law covers, when opt-out consent is enough for tracking, and the bill that would replace it."
status: proven
checked: 2026-12-22
recheck: 2027-02-15
sources:
  - url: https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/P-8.6.xml
    quotes:
      - "collects, uses or discloses in the course of commercial activities"
      - "means information about an identifiable individual"
      - "only for purposes that a reasonable person would consider are appropriate in the circumstances"
      - "would understand the nature, purpose and consequences of the collection, use or disclosure of the personal information to which they are consenting"
      - "An organization should generally seek express consent when the information is likely to be considered sensitive. Implied consent would generally be appropriate when the information is less sensitive."
      - "not later than thirty days after receipt of the request"
      - "creates a real risk of significant harm to an individual"
      - "as soon as feasible after the organization determines that the breach has occurred"
      - "a fine not exceeding $100,000"
      - "award damages to the complainant, including damages for any humiliation that the complainant has suffered"
      - "order an organization to correct its practices"
  - url: https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-2003-374.xml
    quotes:
      - "in respect of the collection, use and disclosure of personal information that occurs within the Province of Quebec"
      - "other than a federal work, undertaking or business"
  - url: https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-2004-219.xml
    quotes:
      - "in respect of the collection, use and disclosure of personal information that occurs within the Province of Alberta"
  - url: https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-2004-220.xml
    quotes:
      - "in respect of the collection, use and disclosure of personal information that occurs within the Province of British Columbia"
  - url: https://gowlingwlg.com/en/insights-resources/articles/2017/canada-s-federal-court-awards-damages-against-a-fo
    quotes:
      - "the physical location of the website operator or host server is not determinative"
      - "the website directly targeted Canadians by listing Canadian case law, and the majority of visitors were from Canada"
      - "pay $5,000 in damages"
  - url: https://webiis08.mondaq.com/canada/advertising-marketing-branding/211896/online-behavioural-advertising-guidelines-released
    quotes:
      - "collected in the context of OBA will generally constitute personal"
      - "Individuals are made aware of the purposes for the OBA, at or before the time of collection"
      - "Individuals are informed of the various parties involved in the OBA"
      - "the opt-out takes effect immediately and is persistent"
      - "The information collected is non-sensitive in nature (i.e. not health or financial information)."
      - "The information is destroyed or made de-identifiable as soon as possible."
      - "if users cannot block or prevent OBA, it should not be used"
  - url: https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-2018-64.xml
    quotes:
      - "for 24 months after the day on which the organization determines that the breach has occurred"
  - url: https://www.parl.ca/legisinfo/en/bill/45-1/c-36
    quotes:
      - "At second reading in the House of Commons"
      - "Debate at second reading on Monday, November 30, 2026"
  - url: https://lop.parl.ca/sites/default/files/researchpublications/legislativesummaries/pdf/45-1/pv_45-1-c36-e.pdf
    quotes:
      - "maximum penalty that is the higher of $10 million or 3% of an organization’s gross global revenue"
      - "requires organizations to carry out a privacy impact assessment before any personal information is disclosed or transferred outside Canada"
      - "rather than the Privacy Commissioner of Canada, the responsibility for ensuring compliance with the PPCDA"
      - "a maximum fine not exceeding the higher of $25 million or 5% of an organization’s gross global revenue"
      - "The Commission is established by Bill C-34"
      - "the PPCDA may not come into force until the Commission is established"
  - url: https://www.loeb.com/en/insights/publications/2011/12/canadian-privacy-commissioner-issues-guidelines-__
    quotes:
      - "no device fingerprinting and no to any new covert tracking technique"
      - "The Guidelines discourage companies from tracking children"
      - "Individuals are able to easily opt-out of the practice"
---

The Personal Information Protection and Electronic Documents Act covers personal information an organization handles in the course of commercial activity (section 4).[^1] It is looser than the [GDPR](doc:concepts/compliance/gdpr) on consent and much weaker on penalties, and a bill to replace it is before Parliament.

## Which law applies where

Quebec, Alberta and British Columbia have their own private-sector laws. An organization covered by one is exempt from PIPEDA for what it does within Quebec,[^2] Alberta[^3] or British Columbia.[^4] Federally regulated businesses do not get the exemption.[^2] The exemption also stops at the provincial border, and a national site will usually answer to more than one law. Read the Quebec act separately, because meeting PIPEDA does not show that you meet it.

A foreign site can be covered too. In 2017 the Federal Court applied PIPEDA to a Romanian website that republished Canadian court decisions, holding that the location of the operator and server does not decide the matter. What counted was Canadian content, targeting of Canadians and effects felt in Canada. The operator was ordered to pay CA$5,000 in damages.[^5]

## Tracking can run on opt-out consent, within limits

Consent is valid only if the people you address would understand what is collected, why, and with what consequences (section 6.1). Schedule 1 calls for express consent when information is sensitive and accepts implied consent when it is less so. Even with consent, the purpose must be one a reasonable person would find appropriate (section 5(3)).[^1]

The Privacy Commissioner's guidelines on behavioral advertising apply this to tracking. We could not open the regulator's own page, so this section follows two law firm summaries from 2011 and 2012. Opt-out consent is acceptable if:[^6]

- people are told the purpose and the parties involved, at or before collection
- opting out works immediately and lasts
- the data is not sensitive, which rules out health and finance
- the data is destroyed or de-identified as soon as possible

If a visitor cannot block a tracking method, it should not be used for this.[^6] The Commissioner named [device fingerprinting](doc:concepts/consent-and-privacy/fingerprinting) as one such method. The guidelines also discourage tracking children.[^10]

So a banner that loads advertising tags first and offers an opt-out can be lawful under PIPEDA, while the same banner fails in the EU. A clinic, pharmacy or lender should ask first. Email and text marketing falls under a stricter law, [CASL](doc:concepts/compliance/casl-anti-spam).

## Requests and breaches

Answer an access request within 30 days (section 8). Report a breach to the Commissioner, and tell the people affected, as soon as feasible if it creates a real risk of significant harm (section 10.1).[^1] Keep a record of every breach for 24 months, including the ones you did not have to report.[^7]

## Enforcement is slow, for now

Fines of up to CA$100,000 exist only for specific offenses, such as knowingly failing to report a breach or obstructing an investigation (section 28). For anything else a complainant has to go to the Federal Court, which can order changes and award damages (section 16).[^1]

## Bill C-36 would replace it

Bill C-36, the Protecting Privacy and Consumer Data Act, was still at second reading in the House of Commons when this page was checked, last debated on 30 November 2026.[^8] As introduced, it would:[^9]

- allow penalties of up to CA$10 million or 3% of global revenue, whichever is higher, and court fines of up to CA$25 million or 5% for offenses
- require a privacy impact assessment before personal information leaves Canada
- hand enforcement to a new commission

None of that is law. The commission itself depends on another bill, C-34, and the new act cannot start before the commission exists.[^9] The assessment for transfers is the part that would touch most sites, since common analytics and advertising vendors store data abroad.
