---
title: "Digital Markets Act (EU)"
group: "Email, calls and content"
order: 6
terms: ["Digital Markets Act"]
summary: "Who the EU's gatekeepers are, and what the rules on them change for advertisers, publishers, app makers and shops that depend on them."
status: proven
checked: 2026-12-22
recheck: 2027-03-31
sources:
  - url: http://publications.europa.eu/resource/cellar/b4326c28-49cd-11ed-92ed-01aa75ed71a1.0006.03/DOC_1
    quotes:
      - "it achieves an annual Union turnover equal to or above EUR 7,5 billion in each of the last three financial years"
      - "at least 45 million monthly active end users established or located in the Union and at least 10 000 yearly active business users established in the Union"
      - "at least EUR 75 billion in the last financial year"
      - "within 6 months after a core platform service has been listed in the designation decision"
      - "It shall apply from 2 May 2023."
      - "process, for the purpose of providing online advertising services, personal data of end users using services of third parties that make use of core platform services of the gatekeeper"
      - "unless the end user has been presented with the specific choice and has given consent"
      - "shall not repeat its request for consent for the same purpose more than once within a period of one year"
      - "shall not prevent business users from offering the same products or services to end users through third-party online intermediation services or through their own direct online sales channel at prices or conditions that are different"
      - "to communicate and promote offers, including under different conditions, to end users acquired via its core platform service"
      - "upon the advertiser’s request, with information on a daily basis free of charge, concerning each advertisement placed by the advertiser"
      - "upon the publisher’s request, with free of charge information on a daily basis, concerning each advertisement displayed on the publisher’s inventory"
      - "the data necessary for advertisers and publishers to carry out their own independent verification of the advertisements inventory"
      - "effective, high-quality, continuous and real-time access to, and use of, aggregated and non-aggregated data, including personal data"
      - "when the end users opt in to such sharing by giving their consent"
      - "shall not treat more favourably, in ranking and related indexing and crawling, services and products offered by the gatekeeper itself"
      - "fines not exceeding 10 % of its total worldwide turnover in the preceding financial year"
      - "fines up to 20 % of its total worldwide turnover in the preceding financial year"
      - "in relation to the same core platform service as it was found to have committed in a non-compliance decision adopted in the 8 preceding years"
  - url: https://digital-markets-act.ec.europa.eu/gatekeepers_en
    quotes:
      - "On 6 September 2023 the European Commission designated for the first time six gatekeepers - Alphabet, Amazon, Apple, ByteDance, Meta, Microsoft"
      - "On 13 May 2024, the Commission also designated under the DMA, Booking as a gatekeeper"
      - "In total, 23 core platform services provided by those gatekeepers are currently designated."
      - "Google Play | Case DMA.100002"
      - "Alphabet's online advertising service | Case DMA.100010"
      - "Amazon Advertising | Case DMA.100016"
      - "iPadOS | Case DMA.100047"
      - "TikTok | Case DMA.100040"
      - "Meta Ads | Case DMA.100035"
      - "LinkedIn | Case DMA.100017"
      - "On 23 April 2025, Meta was undesignated for its online intermediation service Facebook Marketplace"
  - url: https://europa.eu/newsroom/ecpc-failover/pdf/ip-26-2704_en.pdf
    quotes:
      - "Brussels, 8 December 2026"
      - "Amazon, with respect to Amazon Web Services (AWS), and Microsoft, with respect to Microsoft Azure (Azure)"
      - "can be used to undertake an investigation into potential gatekeeper status when the quantitative threshold is not met"
      - "When carrying out a qualitative investigation, as in this case"
      - "Amazon and Microsoft have six months to ensure that AWS and Azure are compliant with the relevant obligations under the DMA"
  - url: https://digital-markets-act.ec.europa.eu/commission-finds-apple-and-meta-breach-digital-markets-act-2025-04-23_en
    quotes:
      - "Meta breached the DMA obligation to give consumers the choice of a service that uses less of their personal data"
      - "fined Apple and Meta with €500 million and €200 million respectively"
      - "Apple breached its anti-steering obligation"
  - url: https://digital-markets-act.ec.europa.eu/commission-fines-google-eur890-million-breaches-digital-markets-act-2026-07-23_en
    quotes:
      - "a fine of €460 million and a fine of €430 million respectively"
      - "Google gives preferential treatment to its own services, including shopping, hotels, transport and sports results"
      - "went beyond what is considered compliant with the DMA"
  - url: https://digital-markets-act.ec.europa.eu/about-dma/dma-review-qa_en
    quotes:
      - "it is too early for legislative changes"
      - "high refusal rates for data sharing and combination across gatekeeper services"
---

Regulation (EU) 2022/1925 puts duties on a handful of very large platforms, which it calls gatekeepers. Your site has no duties under it. What it gives you is rights against the platforms you advertise on, sell through or publish with, and it explains several changes in how their tools behave in Europe.

## Who is a gatekeeper

The Commission presumes a company is one if it passes size tests: €7.5 billion of EU turnover in each of the last three years or €75 billion of market value, and a service with at least 45 million monthly users and 10,000 yearly business users in the EU. Duties apply six months after a service is designated.[^1]

The services designated, according to the Commission's list:[^2]

| Company | Services |
|---|---|
| Alphabet | Search, YouTube, Play, Maps, Shopping, Chrome, Android, online advertising |
| Amazon | Marketplace, Amazon Advertising |
| Apple | App Store, iOS, iPadOS, Safari |
| Booking | Booking.com |
| ByteDance | TikTok |
| Meta | Facebook, Instagram, WhatsApp, Messenger, Meta Ads |
| Microsoft | LinkedIn, Windows |

AWS and Azure were added on 8 December 2026 and have six months to comply. They were designated on other criteria, such as lock-in, because a company can be named without meeting the size tests.[^3] Facebook Marketplace came off the list in 2025.[^2]

## Why ad platforms ask you for consent signals

Article 5(2) bars a gatekeeper from doing four things unless the user has given consent of [GDPR](doc:concepts/compliance/gdpr) quality. One is to process, for advertising, personal data from other companies' sites and apps that use its services. Another is to combine data across services. If the user refuses, the gatekeeper may ask again only once a year.[^1]

The first of those describes a website carrying a gatekeeper's advertising tag. The gatekeeper needs consent that only your site can collect, so it has a reason of its own to demand proof from you. Expect smaller remarketing audiences in the EU: the Commission reports high refusal rates for combining data across gatekeeper services.[^6] How Google's version works is in [Google consent mode](doc:concepts/consent-and-privacy/consent-mode-v2).

This does not replace your own duty to ask before setting cookies, which comes from the [ePrivacy Directive](doc:concepts/compliance/eprivacy-directive).

## What you can ask for

Each of these is free, but only on request:[^1]

| If you are | You can get | Article |
|---|---|---|
| An advertiser | Daily figures for each ad: price, fees, and what the publisher received, or its daily average if the publisher does not agree | 5(9) |
| A publisher | Daily figures for each ad shown: what you were paid, the fees, and what the advertiser paid, or its daily average if the advertiser does not agree | 5(10) |
| Either | Access to the gatekeeper's measurement tools and the data to verify ads independently | 6(8) |
| A seller or app maker | Continuous, real-time access to data from your own use of the platform and your customers'. Personal data only if the customer opts in | 6(10) |

You also gain freedoms you do not have to request. You may offer different prices on your own site or elsewhere, and tell customers you gained through the platform about those offers. The platform may not rank its own services above yours.[^1]

## Enforcement so far

Fines can reach 10% of worldwide turnover, or 20% for repeating a similar breach on the same service within eight years.[^1]

- **April 2025:** Apple, €500 million, for limiting how app makers point customers to outside offers, and Meta, €200 million, for not giving people a choice of a service that uses less of their data.[^4]
- **July 2026:** Google, €460 million for favoring its own shopping, hotel, transport and sports results in Search, and €430 million over the limits and fees on Google Play for sending customers elsewhere.[^5]

If you depend on search traffic in those categories, the Search decision is the one to follow, since the Commission ordered Google to end the breach.[^5] The Commission's 2026 review concluded that it was too early to change the law itself.[^6]

The [Digital Services Act](doc:concepts/compliance/dsa-digital-services-act) is a separate law about content and advertising on platforms, and it does reach smaller ones.
