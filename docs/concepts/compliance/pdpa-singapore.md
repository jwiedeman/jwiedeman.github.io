---
title: "PDPA (Singapore)"
group: "Privacy: rest of the world"
order: 5
summary: "Singapore's rules for cookies, marketing messages, data protection officers and breaches, including the end-2026 deadline for NRIC numbers as passwords."
status: proven
checked: 2026-12-22
recheck: 2027-01-01
sources:
  - url: https://www.pdpc.gov.sg/-/media/files/pdpc/pdf-files/advisory-guidelines/ag-on-key-concepts/advisory-guidelines-on-key-concepts-in-the-pdpa-17-may-2022.pdf
    quotes:
      - "regardless of whether they are formed or recognised under the law of Singapore or whether they are resident or have an office or place of business in Singapore"
      - "The Data Protection Provisions do not apply to business contact information."
      - "deemed consent by notification does not apply to the purpose of sending direct marketing messages"
      - "providing a pre-checked box and requiring action to opt-out) as appropriate for obtaining consent"
      - "Organisations cannot rely on the legitimate interests exception to send direct marketing messages."
      - "where direct marketing messages are sent to Singapore telephone numbers via voice call, text or fax"
      - "Section 11(5) of the PDPA requires an organisation to make available the business contact information of at least one individual"
      - "readily accessible part of the organisation’s official website"
      - "Data breaches that meet the criteria of significant scale are those that involve the personal data of 500 or more individuals."
      - "any contract that imposes a standard of protection that is comparable to that under the PDPA"
      - "Company A must comply with the Transfer Limitation Obligation"
      - "within 30 days of the time by which it will be able to respond"
      - "ADVISORY GUIDELINES ON KEY CONCEPTS IN THE PDPA (Revised 29 April 2026)"
  - url: https://pdpc.gov.sg/-/media/files/pdpc/pdf-files/advisory-guidelines/ag-on-selected-topics/advisory-guidelines-on-the-pdpa-for-selected-topics-(revised-may-2024).pdf
    quotes:
      - "Consent is not needed for cookies that do not collect personal data."
      - "for Internet activities that the user has clearly requested, there may not be a need to seek consent"
      - "Where targeting of advertisements involves the collection and use of personal data through cookies, the individual’s consent is required."
      - "the mere failure of an individual to actively manage his browser settings does not imply that the individual has consented"
      - "the obligation is on the third party organisation to obtain the consent required to collect such personal data"
      - "may not be personal data when viewed in isolation"
      - "the more data points associated to a unique IP address an organisation collects, the more likely that an individual may be identifiable"
  - url: https://sso.agc.gov.sg/Act/PDPA2012?ProvIds=P16A-
    quotes:
      - "no later than 3 calendar days after the day the organisation makes that assessment"
      - "results in, or is likely to result in, significant harm to an affected individual"
      - "the organisation must also notify each affected individual"
  - url: https://sso.agc.gov.sg/Act/PDPA2012?ProvIds=P19-
    quotes:
      - "a person must not send a specified message addressed to a Singapore telephone number unless the person has"
      - "gave clear and unambiguous consent to the sending of the specified message to that Singapore telephone number"
  - url: https://sso.agc.gov.sg/Act/PDPA2012?ProvIds=pr48J-
    quotes:
      - "whose annual turnover in Singapore exceeds $10 million — 10% of the annual turnover in Singapore of the organisation"
      - "in any other case — $1 million"
  - url: https://www.allenandgledhill.com/sg/publication/articles/32360/private-organisations-must-cease-use-of-nric-numbers-for-authentication-by-31-december-2026
    quotes:
      - "will have until 31 December 2026 to phase out the use of full or partial NRIC numbers for authentication"
      - "for failing to make reasonable security arrangements to protect personal data"
      - "From 1 January 2027, PDPC may impose directions or financial penalties for such misuse."
  - url: https://www.mddi.gov.sg/newsroom/responsible-use-of-nric-numbers-across-public-and-private-sectors/
    quotes:
      - "Private organisations will have until 31 December 2026 to phase out the use of NRIC numbers for authentication."
      - "This includes using NRIC numbers (whether in full or part) as default passwords"
---

Singapore's Personal Data Protection Act 2012 applies to organizations whether or not they are formed or have an office in Singapore. Business contact details, such as a work email given for business reasons, fall outside its data protection rules.[^1] The regulator is the Personal Data Protection Commission (PDPC), and its guidelines say more about websites than the Act does.

## Cookies: consent depends on the data and the purpose

There is no general cookie banner rule. The PDPC's guidelines sort the cases like this:[^2]

| Use | Consent |
|---|---|
| Cookies that collect no personal data | Not needed |
| Something the user clearly asked for, such as filling a cart or staying logged in | May not need to be sought |
| Personal data used to target advertising | Required |

Browser settings can express consent, but a visitor who has never touched them has not agreed to anything. An IP address alone may not be personal data. The more activity you tie to it, the more likely it is to become so.[^2]

If a third party collects data through your site and you do not, the duty to obtain consent is the third party's.[^2] Do not lean on that too hard: once the data also reaches your own reports or audiences, you are collecting too.

## Marketing messages need an active yes

The Act has softer routes than express consent, including notice with a chance to opt out, and a legitimate interests exception. Neither covers direct marketing messages. The PDPC also rejects pre-ticked boxes for this purpose.[^1]

Calls, texts and faxes to Singapore numbers have a second layer, the Do Not Call registry.[^1] You must check the number before sending, unless the person gave clear and unambiguous consent that you can show (section 43).[^4]

## Duties with a number attached

- **Data protection officer.** Someone must be designated, and a business contact published. The PDPC accepts an easily found place on your website.[^1]
- **Breach.** Notify the PDPC within three calendar days of concluding that a breach is notifiable, and usually the people affected as well when significant harm is likely (sections 26B and 26D).[^3] A breach is notifiable if it is likely to cause significant harm or involves 500 or more people.[^1]
- **Access request.** If you cannot answer within 30 days, say within those 30 days when you will.[^1]
- **Transfers.** Using a cloud service in another country counts. You need, for example, a contract that gives protection comparable to the Act.[^1]

## Stop using NRIC numbers as passwords by 31 December 2026

Private organizations have until 31 December 2026 to stop using full or partial national identity (NRIC) numbers for authentication, according to the responsible ministry.[^7] From 1 January 2027 the PDPC may penalize it as a security failure, per the law firm Allen & Gledhill.[^6] Check for default passwords, password-protected PDF statements and account recovery questions built on the NRIC.

## Penalties

The cap for breaking the data protection rules is 10% of annual turnover in Singapore if that turnover exceeds S$10 million, and S$1 million otherwise (section 48J).[^5]
