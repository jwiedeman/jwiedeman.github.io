---
title: "California Delete Act and DROP"
group: "Privacy: United States"
order: 3
terms: ["Delete Act"]
summary: "How California's one-request deletion system for data brokers works, which businesses count as brokers, and what changes on January 1, 2027."
status: proven
checked: 2026-12-22
recheck: 2027-01-01
sources:
  - url: https://california.public.law/codes/civil_code_section_1798.99.80
    quotes:
      - "a business that knowingly collects and sells to third parties the personal information of a consumer with whom the business does not have a direct relationship"
  - url: https://privacy.ca.gov/2026/07/drop-data-broker-deletions-how-do-they-work/
    quotes:
      - "lets consumers send one request to over 600 data brokers"
      - "no raw personal information is stored in DROP or ever shared with data brokers"
      - "data brokers must first standardize and hash their own data before comparing it"
      - "data brokers must ensure your information remains deleted should the data broker collect it again in the future"
      - "These data brokers still may have your data, but can no longer sell or share it."
      - "mobile advertising ID, connected TV ID, and vehicle identification number"
      - "Status updates can take up to 90 days to show up in DROP."
  - url: https://privacy.ca.gov/drop-for-data-brokers/
    quotes:
      - "data brokers will be required to process deletion requests at least once every 30 days effective January 1, 2027"
      - "Starting August 1, 2026, data brokers must begin processing DROP requests at least once every 45 days."
      - "This year's fee is $6,000"
      - "data brokers that operated in 2025 must register in 2026"
  - url: https://privacy.ca.gov/wp-content/uploads/sites/357/2026/12/data_broker_reg_delete_act_statute_eff_20270101.pdf
    quotes:
      - "at least once every 30 days and do all of the following"
      - "An entity to the extent that it is covered by the federal Fair Credit Reporting Act"
      - "An entity to the extent that it is covered by the Gramm-Leach-Bliley Act"
      - "An entity to the extent that it is covered by the Insurance Information and Privacy Protection Act"
      - "to the extent their processing of personal information is exempt under Section 1798.146"
      - "Within 30 days after receiving a request made pursuant to this section, process all deletion requests"
      - "the data broker shall not sell or share new personal information of the consumer unless the consumer requests otherwise"
      - "Direct all service providers or contractors associated with the data broker to delete all personal information in their possession"
      - "Beginning January 1, 2028, and every three years thereafter, a data broker shall undergo an audit by an independent third party"
      - "This section shall become operative on July 1, 2027."
      - "may bring a civil action, on behalf of a judge or elected official"
  - url: https://privacy.ca.gov/wp-content/uploads/sites/357/2026/12/data_broker_drop_reg_eff_20270101.pdf
    quotes:
      - "The annual fee to register as a data broker is $9,500"
      - "the consumer must intend to interact with the business"
      - "it sells about the consumer that it collected outside of a \"first party\" interaction with the consumer"
      - "A data broker must access the DROP to download its selected consumer deletion list(s) at least once every 45 calendar days."
      - "\"Registration period\" means January 1-31 of each calendar year."
  - url: https://california.public.law/codes/civil_code_section_1798.99.82
    quotes:
      - "An administrative fine of two hundred dollars ($200) for each day the data broker fails to register"
      - "An administrative fine of two hundred dollars ($200) for each deletion request for each day the data broker fails to delete information"
  - url: https://www.gov.ca.gov/2026/08/13/icymi-california-takes-historic-action-against-data-brokers/
    quotes:
      - "Over 475,000 Californians have already requested their data to be deleted"
  - url: https://www.hunton.com/privacy-and-cybersecurity-law-blog/cppa-fines-nevada-marketing-firm-for-violation-of-californias-delete-act
    quotes:
      - "a Nevada-based marketing firm, $56,600 for failing to register as a data broker"
      - "sold custom audience segments for targeted advertising without registering as a data broker"
  - url: https://privacy.ca.gov/2026/09/calprivacy-continues-enforcement-blitz-with-action-against-virginia-data-broker/
    quotes:
      - "to pay a $36,400 fine"
      - "SalesIntel Research sells consumers' personal information and offers more than 200 million professional contacts"
      - "de-anonymizes your website traffic to reveal which accounts are actively researching you"
  - url: https://california.public.law/codes/civil_code_section_1798.99.86
    quotes:
      - "It is reasonably necessary for the data broker to maintain the personal information to fulfill a purpose described in subdivision (d) of Section 1798.105."
      - "The accessible deletion mechanism shall not charge a consumer to make a request"
  - url: https://privacy.ca.gov/drop/about-drop-and-the-delete-act/
    quotes:
      - "In 2023, the Legislature passed the Delete Act (Senate Bill 362, Chapter 709, Statutes of 2023)."
      - "DROP launched in January 2026 and data brokers began processing requests in August 2026."
---

The Delete Act lets a Californian send one free request that tells every registered data broker to delete their data and stop selling it. The tool is DROP, the Delete Request and Opt-out Platform. It opened in January 2026, and brokers have had to act on its requests since August 2026.[^11] By mid-August more than 475,000 people had used it.[^7]

This is separate from asking one company to delete what it holds, which is a [right under the CCPA](doc:concepts/compliance/ccpa-cpra#what-the-site-must-do). An ordinary business that does not sell data about strangers has no duties under the Delete Act.

## Are you a data broker?

A data broker is a business that knowingly collects and sells personal information about people with whom it has no direct relationship (Civil Code § 1798.99.80).[^1] Activity already covered by federal credit reporting or financial privacy law, California insurance privacy law, or the medical exemptions in the CCPA is left out.[^4] Three cases surprise people:

- **Having customers does not exempt you.** You are still a broker for data you sell about them that you gathered outside their dealings with you. Collecting data straight from a person is not enough either; they must have meant to interact with you.[^5]
- **Selling audiences counts.** The state fined ROR Partners, a marketing firm, $56,600 for selling custom advertising audiences without registering.[^8]
- **Business contact lists count.** SalesIntel Research, which sells professional contacts, was fined $36,400 for failing to register on time. It also sells a tool that claims to reveal which companies are behind anonymous website traffic and supplies a contact there.[^9]

If you only buy from companies like these, you are not a broker, but expect purchased lists, enrichment and lookalike audiences to lose Californians over time. Ask suppliers for their registration.

## How a request is matched

DROP does not hand brokers a list of names. It scrambles each identifier by hashing it. Brokers hash their own records the same way and compare. People can add a mobile advertising ID, connected TV ID or vehicle number to improve the match.[^2]

| Result | What it means[^2] |
|---|---|
| Record deleted | Matched and deleted |
| Record exempted | Matched, but the law lets the broker keep it |
| Record opted out of sale | The identifier matched several people, so the broker may keep the data but not sell or share it |
| Record not found | No match, or no data |

A result can take up to 90 days to show.[^2] Deletion is not a one-time event: the broker must keep deleting data it collects later, may not sell new data about the person, and must pass the instruction to its service providers.[^4]

Brokers may keep data that is reasonably necessary for the same exceptions that apply to CCPA deletion (§ 1798.99.86).[^10]

## What brokers must do, and when

| | 2026 | From January 1, 2027 |
|---|---|---|
| Collect and process requests | At least every 45 days[^3] | At least every 30 days[^4] |
| Annual registration fee | $6,000[^3] | $9,500[^5] |

Registration runs from January 1 to 31[^5] and covers the year before, so a company that acted as a broker in 2026 registers in January 2027.[^3]

The 30-day cycle comes from AB 883. The state's regulations for 2027 still say 45 days for downloading the lists,[^5] but the statute says 30,[^4] and the agency tells brokers to follow it.[^3]

Two more dates follow. From July 1, 2027, government lawyers can sue a broker on behalf of judges and elected officials whose requests it ignores. From January 1, 2028, brokers need an independent audit every three years.[^4]

## Penalties

The fine is $200 for each day a broker is unregistered. For missed deletions it is $200 per request per day (§ 1798.99.82),[^6] which grows fast: ignoring 1,000 requests for 30 days comes to $6 million.
