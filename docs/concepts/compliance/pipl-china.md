---
title: "PIPL (China)"
group: "Privacy: rest of the world"
order: 3
terms: ["PIPL"]
summary: "What China's Personal Information Protection Law asks of a site with visitors there: separate consent, a local representative, and a filing for most exports of sensitive data."
status: proven
checked: 2026-12-22
sources:
  - url: http://en.npc.gov.cn.cdurl.cn/2021-12/29/c_694559.htm
    quotes:
      - "for the purpose of providing products or services for natural persons inside the People's Republic of China"
      - "analyzing or evaluating the behaviors of natural persons within the territory of the People's Republic of China"
      - "can process personal information of an individual only if one of the following circumstances exists"
      - "other circumstances as provided by laws or administrative regulations"
      - "except under the circumstances specified in Subparagraphs (2) to (7) of the preceding paragraph"
      - "the individual consent shall be voluntary, explicit, and fully informed"
      - "Personal information processors shall provide convenient ways for individuals to withdraw their consents."
      - "shall not refuse to provide products or services for an individual on the grounds that the individual withholds his consent"
      - "shall inform the individuals of the recipient's name and contact information, the purposes and means of processing and the categories of personal information to be processed, and shall obtain the individuals' separate consent"
      - "options not specific to their personal characteristics or with convenient means for individuals to refuse"
      - "may not apply unreasonable differential treatment to individuals in terms of transaction prices"
  - url: http://en.npc.gov.cn.cdurl.cn/2021-12/29/c_694559_2.htm
    quotes:
      - "as well as the personal information of a minor under the age of 14 years"
      - "For the processing of sensitive personal information, individual's separate consent shall be obtained."
      - "medical health status, financial accounts, and the person's whereabouts"
      - "the processor shall inform the individuals of the overseas recipient's name and contact information"
      - "over the overseas recipient, etc., and shall obtain individual's separate consent"
      - "passing the security assessment organized by the national cyberspace department"
      - "obtaining personal information protection certification from the relevant specialized institution"
      - "in accordance with the standard contract formulated by the national cyberspace department"
  - url: http://en.npc.gov.cn.cdurl.cn/2021-12/29/c_694559_3.htm
    quotes:
      - "shall set up specialized agencies or designate representatives within the territory of the People's Republic of China"
      - "a fine of not more than RMB 50 million yuan or not more than five percent of the previous year's turnover"
      - "a fine of not more than RMB one million yuan shall be imposed"
      - "impose a fine of not less than RMB 100,000 yuan but not more than RMB 1 million yuan upon each of the directly liable persons in charge"
      - "a personal information processor shall immediately take remedial measures and notify"
      - "shall assess in advance the impact on personal information protection"
      - "entrusting personal information processing to another party, providing personal information for another party"
      - "This Law shall come into force as of November 1st , 2021."
  - url: https://www.chinalawtranslate.com/en/%E4%BF%83%E8%BF%9B%E5%92%8C%E8%A7%84%E8%8C%83%E6%95%B0%E6%8D%AE%E8%B7%A8%E5%A2%83%E6%B5%81%E5%8A%A8%E8%A7%84%E5%AE%9A/
    quotes:
      - "cumulatively provided less than 100,000 persons' personal information (not including sensitive personal information) overseas"
      - "of between 100,000 and 1 million people overseas, or provide the sensitive personal information of up to 10,000 people overseas"
      - "personal information of more than 1 million people (not including sensitive personal information) or the sensitive personal information of more than 10,000 people"
      - "such as for cross-border purchases, cross-border delivery"
      - "they shall perform obligations such as giving notice, obtaining the individuals' independent consent"
  - url: https://www.arnoldporter.com/en/perspectives/advisories/2026/02/china-data-privacy-and-cybersecurity-2025-year-in-review
    quotes:
      - "which took effect on January 1, 2026"
      - "these entities must designate a personal information protection officer"
      - "that process the personal information of more than one million individuals"
  - url: https://privacymatters.dlapiper.com/2025/02/china-mandatory-data-protection-compliance-audits-from-1-may-2025/
    quotes:
      - "effective 1 May 2025"
      - "personal data of more than 10 million individuals"
      - "at least once every two years"
  - url: https://chambers.com/practice-guides/guides/data-protection-privacy-2026/china/law-and-practice
    quotes:
      - "with the purpose of providing products or services to such individuals or analysing or evaluating their behaviour, this also constitutes CBDT"
---

The Personal Information Protection Law has been in force since 1 November 2021.[^3] It covers companies outside China that provide products or services to people inside it, or analyze or evaluate their behavior (Article 3).[^1] The second test can catch a site that sells nothing in China but runs behavioral analytics on visitors there. This page uses the English translation published by the National People's Congress and unofficial translations of the later rules; the Chinese texts prevail.

## Consent, and then separate consent

Article 13 is a closed list of grounds. Contract, legal duty and published information are on it. A general "legitimate interests" ground is not, so what the [GDPR](doc:concepts/compliance/gdpr) allows on that basis usually needs consent here. Consent must be voluntary, explicit and informed, and you may not refuse service because someone declines, unless the data is necessary for the service.[^1]

Some steps need **separate consent**, meaning a specific yes that is not bundled into the general one:

- giving personal information to another company that decides for itself how to use it (Article 23)[^1]
- processing sensitive information, which includes health, financial accounts, whereabouts and anything about a child under 14 (Articles 28 and 29)[^2]
- sending personal information abroad (Article 39)[^2]

Article 13 lifts the consent requirement where another ground applies, such as a contract with the person.[^1] Advertising and analytics rarely have one.

For a third-party advertising tag the first and third can apply at once, and the notice has to name the recipient. A banner that says "we and our partners use cookies" does not do that.

Marketing pushed by automated profiling must come with a non-personalized option or an easy way to refuse. Using a profile to charge people unreasonably different prices is prohibited (Article 24).[^1]

## Which export route applies

Collecting data directly on a server abroad counts as an export if the law covers your site, according to the Chambers practice guide.[^7] Besides notice and separate consent, Article 38 asks for one of three mechanisms: a security assessment by the regulator, certification, or the official standard contract.[^2] Rules from 2024 set the thresholds, counted from 1 January each year for companies that do not run critical infrastructure:[^4]

| People whose data is exported | Mechanism |
|---|---|
| Under 100,000, nothing sensitive | None |
| 100,000 to 1 million, nothing sensitive | Standard contract or certification |
| Sensitive data, up to 10,000 people | Standard contract or certification |
| Over 1 million, or sensitive data of over 10,000 | Security assessment |

Data that must go abroad to fulfill a contract with the person, such as a cross-border purchase, is exempt from the mechanisms.[^4] Marketing data about the same customer is a different purpose, so do not count on the exemption for it. Certification rules took effect on 1 January 2026.[^5]

There is no small-company exemption for sensitive data. One form that collects health details from visitors in China and stores them abroad can require a contract.

## Duties for a foreign company

Appoint a representative or office in China and report its contact details to the authorities (Article 53). Assess the impact before exporting data, passing it to a vendor or another company, or handling sensitive data (Article 55). After a breach, act and notify immediately (Article 57).[^3]

Two duties depend on size. Above 1 million people, name a protection officer and file the details with the regulator.[^5] Above 10 million, audit your compliance at least every two years, a rule in effect since 1 May 2025.[^6]

## Penalties

Serious violations can cost up to RMB 50 million or 5% of the previous year's turnover. The people responsible can be fined up to RMB 1 million each (Article 66).[^3]

Hosting inside China brings in the [Cybersecurity Law](doc:concepts/compliance/cybersecurity-law-china) and a site permit as well.
