---
title: "Data Governance Act (EU)"
group: "Email, calls and content"
order: 9
terms: ["Data Governance Act"]
summary: "The EU law on data marketplaces, reuse of protected public data and data altruism, and why most websites can ignore it."
status: proven
checked: 2026-12-22
sources:
  - url: http://publications.europa.eu/resource/cellar/b3c148c3-e2d6-11ec-a534-01aa75ed71a1.0006.03/DOC_1
    quotes:
      - "conditions for the re-use, within the Union, of certain categories of data held by public sector bodies"
      - "a notification and supervisory framework for the provision of data intermediation services"
      - "a framework for voluntary registration of entities which collect and process data made available for altruistic purposes"
      - "It shall apply from 24 September 2023."
      - "which aims to establish commercial relationships for the purposes of data sharing between an undetermined number of data subjects and data holders on the one hand and data users on the other"
      - "without establishing a commercial relationship between data holders and data users"
      - "that are used by multiple legal persons in a closed group"
      - "shall not use the data for which it provides data intermediation services for purposes other than to put them at the disposal of data users and shall provide data intermediation services through a separate legal person"
      - "shall not be dependent upon whether the data holder or data user uses other services provided by the same data intermediation services provider"
      - "shall submit a notification to the competent authority for data intermediation services"
      - "shall designate a legal representative in one of the Member States in which those services are offered"
      - "the data intermediation services provider may start the activity subject to the conditions laid down in this Chapter"
      - "provide data subjects with tools to both give and withdraw consent"
      - "the data intermediation services provider shall maintain a log record of the data intermediation activity"
      - "This Regulation does not create any obligation on public sector bodies to allow the re-use of data"
      - "The duration of an exclusive right to re-use data shall not exceed 12 months."
      - "operate on a not-for-profit basis"
      - "Member States shall lay down the rules on penalties applicable to infringements"
      - "shall comply with the obligations set out in Chapter III by 24 September 2025"
  - url: https://digital-strategy.ec.europa.eu/en/policies/data-intermediary-services
    quotes:
      - "This page maintains a public register of all data intermediation services providers offering their services in the European Union."
      - "Any data and metadata acquired can be used only to improve the data intermediation service."
      - "they cannot directly use the data that they intermediate for financial profit"
  - url: https://digital-strategy.ec.europa.eu/en/policies/data-governance-act-explained
    quotes:
      - "so-called data intermediaries, such as data marketplaces"
      - "A public sector body will have up to 2 months to take a decision on a reuse request."
      - "The Commission created the European register for protected data held by the public sector (ERPD)"
      - "and wherever personal data is concerned, the General Data Protection Regulation (GDPR) applies"
  - url: https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)
    quotes:
      - "Repealing Regulation 2022/868"
      - "Awaiting committee decision"
  - url: https://www.cuatrecasas.com/en/global/intellectual-property/art/digital-omnibus-eu-council-establishes-position
    quotes:
      - "integrate the Data Governance Act, the Open Data Directive, and the Regulation on the free flow of non-personal data into the Data Act"
---

Most websites have nothing to do under Regulation (EU) 2022/868. Collecting your own visitors' data, sending it to an analytics vendor or running ads is the [GDPR](doc:concepts/compliance/gdpr)'s subject, not this act's. The Data Governance Act, which has applied since 24 September 2023, covers three narrower things: services that broker data between others, reuse of protected data held by public bodies, and a voluntary register for "data altruism" organizations.[^1]

## Do you run a data intermediary?

This is the part that can catch a private company. A data intermediation service sets up commercial relationships for sharing data between an open-ended number of people or companies that hold data and those who want to use it.[^1] The Commission's example is a data marketplace.[^3] A public EU register names the providers that have notified.[^2]

These are outside the definition:[^1]

- a business that collects data, adds substantial value and licenses the result, without connecting holders and users to each other
- a service used only by one data holder, or by a closed group such as a supplier network

So a classic data broker or enrichment vendor is generally not an intermediary. It still answers to the GDPR for personal data.

## What an intermediary must do

You notify the national authority before you start, and may begin once the notification is in. A provider outside the EU that offers the service there must appoint a legal representative.[^1] The main conditions in Article 12 are:[^1]

- Do not use the data for anything except passing it to users, and run the service in a separate legal entity.
- Do not tie prices or terms to whether the customer buys your other services.
- If you collect consent from individuals, give them tools to withdraw it as well.
- Keep a log of the activity.

The first condition rules out the usual business model of selling or building products on the data that passes through. Intermediaries may charge for the service, and may use what they collect about its use only to improve it.[^2] Services that already existed on 23 June 2022 had until 24 September 2025 to comply.[^1]

Penalties are set by each country.[^1] There is no EU-wide cap of the kind the GDPR has.

## Using protected public data

The act sets conditions for reusing public-sector data that cannot be published openly, such as data covered by privacy or trade secrets. It does not oblige any public body to release it. Exclusive deals are mostly banned, and where allowed they last at most 12 months.[^1] Public bodies have up to two months to decide on a request, and a European register lists what is available.[^3]

## It may be folded into another law

The Commission's Digital Omnibus proposal would repeal this act[^4] and move its content into the Data Act.[^5] Parliament's file still showed the proposal awaiting a committee decision when this page was checked.[^4] If you are planning an intermediary service, follow that file before you design around Article 12.
