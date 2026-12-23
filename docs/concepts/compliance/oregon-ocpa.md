---
title: "Oregon OCPA"
group: "Privacy: United States"
order: 8
terms: ["OCPA"]
summary: "Who Oregon's privacy law covers, including nonprofits and carmakers, the flat bans on selling location and children's data, and the end of the 30-day cure period."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.oregonlegislature.gov/bills_laws/ors/ors646A.html
    quotes:
      - "data of 100,000 or more consumers, other than personal data controlled or processed solely for the purpose of completing a payment transaction"
      - "data of 25,000 or more consumers, while deriving 25 percent or more of the"
      - "apply to a motor vehicle manufacturer and any affiliate of a motor vehicle manufacturer that controls or processes any personal data"
      - "organization that is established to detect and prevent fraudulent acts in connection with insurance"
      - "that is only and directly engaged in financial activities"
      - "An insurer, as defined in ORS 731.106"
      - "health information that a covered entity or business associate processes in accordance with"
      - "option, a list of specific third parties, other than natural persons, to which the controller has disclosed"
      - "means the exchange of personal data for monetary or other valuable consideration by the controller with a third party"
      - "if the controller has actual knowledge that, or willfully disregards whether, the consumer is under 16 years of age"
      - "identifies within a radius of 1,750 feet a consumer"
      - "send a signal to the controller that indicates"
      - "clear and conspicuous link to a webpage where the consumer or an authorized agent may opt out"
      - "including any business name under which the controller registered with the Secretary of State and any assumed business name"
      - "status as a victim of crime"
      - "sensitive data about a consumer without first obtaining the consumer"
      - "later than 15 days after receiving the revocation"
      - "request from a consumer without undue delay and not later than 45 days after receiving the request"
      - "shall retain for at least five years all data protection assessments"
      - "personal data for the purpose of targeted advertising"
      - "General may bring an action to seek a civil penalty of not more than $7,500 for each violation"
      - "create a private right of action to enforce a violation"
      - "January 1, 2026, subsection (1) of this section applies only to a controller that is a noncommercial educational broadcast station"
      - "Section 5 of this 2025 Act is repealed on July 1, 2026."
  - url: https://www.oregonlegislature.gov/bills_laws/lawsstatutes/2023orLaw0369.pdf
    quotes:
      - "Sections 1 to 9 of this 2023 Act do not apply before July 1, 2025, to the activities of an organization described in section 501(c)(3)"
      - "become operative on July 1, 2024"
      - "The amendments to section 5 of this 2023 Act by section 12 of this 2023 Act become operative on January 1, 2026."
  - url: https://www.oregonlegislature.gov/bills_laws/lawsstatutes/2025orLaw0251.pdf
    quotes:
      - "Approved by the Governor June 3, 2025"
      - "Effective date January 1, 2026"
  - url: https://olis.oregonlegislature.gov/liz/2025I1/Downloads/CommitteeMeetingDocument/311172
    quotes:
      - "Opened and closed more than 70 matters"
      - "Focused on facial violations"
      - "Shift to more robust enforcement"
      - "Universal Opt-Out provision in effect"
      - "25 about a list of specific third parties"
      - "Sale of precise geolocation data for all Oregonians"
  - url: https://www.oregonlegislature.gov/bills_laws/lawsstatutes/2025orLaw0163.pdf
    quotes:
      - "Relating to personal data obtained from a consumer’s use of a motor vehicle"
      - "Effective date September 26, 2025"
---

The Oregon Consumer Privacy Act (ORS 646A.570 to 646A.589) took effect on July 1, 2024 and reached charities a year later.[^2] Two rules catch people out: some data cannot be sold even with consent, and people can ask which companies, by name, received data.[^1] The guaranteed 30 days to fix a violation is gone.[^1]

## Who is covered

The law covers anyone who does business in Oregon, or offers products or services to its residents, and in a calendar year handles personal data of either (ORS 646A.572):[^1]

- 100,000 or more consumers, not counting data used only to complete a payment, or
- 25,000 or more, while earning 25% or more of gross revenue from selling personal data

Carmakers and their affiliates are covered at any size if they handle data from a person's use of a vehicle,[^1] since September 26, 2025.[^5]

Nonprofits are covered unless they were set up to detect and prevent insurance fraud. Health data handled under HIPAA is exempt, but a hospital's marketing site is not exempt just because HIPAA covers the hospital. Banks and insurers are exempt as organizations. A bank's affiliate or subsidiary is exempt only if it is "only and directly" engaged in financial activities.[^1]

## What you may never sell

Since January 1, 2026,[^3] a covered company may not sell:[^1]

- location data accurate to within 1,750 feet, for a person of any age
- any personal data of someone you know is under 16, or whose age you willfully disregard

Using that under-16 group's data for targeted advertising, or for profiling behind significant decisions, is banned too. The statute gives no consent exception for any of these. A sale is an exchange with a third party for money or other valuable consideration,[^1] so check ad and analytics SDKs that collect GPS location in return for a free service.

## What the site must do

1. **Link to an opt-out page** for targeted advertising, sales, and profiling behind significant decisions.[^1]
2. **Accept browser opt-out signals.** This has been required since January 1, 2026.[^2]
3. **Get consent for sensitive data.** Oregon's list includes status as a victim of crime. When someone withdraws consent, stop within 15 days.[^1]
4. **Name yourself in the privacy notice**, including the business name registered with the Secretary of State and any assumed name used in Oregon.[^1]
5. **Keep a list of recipients.** On request you must give a list of specific third parties. You may choose which kind: those that got this person's data, or those that got any personal data.[^1] The second is far easier to maintain, and a [third-party script inventory](doc:concepts/consent-and-privacy/third-party-scripts) gives you most of it.
6. **Write a data protection assessment** for targeted advertising, sales, sensitive data and risky profiling, and keep it five years.[^1]

Answer requests within 45 days.[^1]

## Enforcement

Only the attorney general can enforce the law, for up to $7,500 per violation. Individuals cannot sue.[^1]

The duty to offer a 30-day cure ended for nearly everyone on January 1, 2026. A leftover version for certain public broadcasters was repealed on July 1, 2026.[^1] While the cure period lasted, the state opened and closed more than 70 matters, mostly over faults visible from outside. In January 2026 its privacy unit told legislators to expect "more robust enforcement".[^4]

Other states differ; see the [state law comparison](doc:concepts/compliance/state-privacy-law-comparison).
