---
title: "PCI DSS"
group: "Security"
order: 1
terms: ["PCI DSS"]
summary: "What the payment card security standard asks of an online store, what card data you may keep, and how your checkout design and marketing tags change the work."
status: proven
checked: 2026-12-30
sources:
  - url: https://www.pcisecuritystandards.org/standards/pci-dss/
    quotes:
      - "Entities that store, process, or transmit cardholder data (CHD) and/or sensitive authentication data (SAD) or could impact the security of the cardholder data environment (CDE)."
      - "is at the discretion of organizations that manage compliance programs, such as a payment brand, acquirer, or other entity"
  - url: https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1
    quotes:
      - "PCI DSS v4.0 will be retired on 31 December 2024. After that point, PCI DSS v4.0.1 will be the only active version of the standard supported by PCI SSC."
      - "There are no additional or deleted requirements in this revision."
  - url: https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a
    quotes:
      - "Requirements 6.4.3, 11.6.1, and 12.3.1 become effective as of 31 March 2025"
      - "merchants with account data functions completely outsourced to PCI DSS validated and compliant third parties"
      - "Removal of PCI DSS Requirements 6.4.3 and 11.6.1 for payment page security"
      - "The SAQ A version published in January 2025"
      - "they do not remove or diminish the underlying requirements within PCI DSS"
  - url: https://www.pcisecuritystandards.org/faqs/1588/
    quotes:
      - "The merchant has confirmed that their site is not susceptible to attacks from scripts that could affect the merchant's e-commerce system(s)."
      - "only applies to e-commerce merchants with a webpage that includes a TPSP's/payment processor's embedded payment page/form"
      - "does not apply to e-commerce merchants with a webpage that redirects customers from the merchant's webpage to a TPSP/payment processor"
      - "Using techniques such as, but not limited to, those detailed in PCI DSS Requirements 6.4.3 and 11.6.1"
      - "Obtaining confirmation from the merchant's PCI DSS compliant TPSP/payment processor"
  - url: https://docs.report-uri.com/compliance/pci-dss-6-4-3/
    quotes:
      - "A method is implemented to confirm that each script is authorized."
      - "A method is implemented to assure the integrity of each script."
      - "An inventory of all scripts is maintained with written business or technical justification as to why each is necessary."
      - "Requirement 6.4.3 applies to every script loaded and executed on a payment page."
  - url: https://docs.report-uri.com/compliance/pci-dss-11-6-1/
    quotes:
      - "to the security-impacting HTTP headers and the script contents of payment pages as received by the consumer browser"
      - "11.6.1 requires the detection mechanism to run at least weekly, or at a frequency set by your own targeted risk analysis under Requirement 12.3.1"
  - url: https://www.pcisecuritystandards.org/faqs/1604/
    quotes:
      - "external vulnerability scanning by a PCI SSC Approved Scanning Vendor (ASV) for merchant e-commerce webpages, even where payment processing is fully outsourced to a third party"
      - "Redirect transactions to a TPSP"
  - url: https://report-uri.com/pci-dss
    quotes:
      - "Merchants whose own page can affect the security of the payment transaction answer 6.4.3 and 11.6.1 as questions, in full, with evidence."
      - "The broadest questionnaire. 6.4.3 and 11.6.1 apply as written, alongside the rest of PCI DSS."
  - url: https://aw.visa.com/run-your-business/small-business/information-security/compliance-validation.html
    quotes:
      - "Merchants processing over 6 million Visa transactions annually (all channels)"
      - "Merchants processing 1 million to 6 million Visa transactions annually (all channels)"
      - "Merchants processing 20,000 to 1 million Visa e-commerce transactions annually"
      - "Merchants processing less than 20,000 Visa e-commerce transactions annually and all other merchants processing up to 1 million Visa transactions annually"
      - "Annual Report on Compliance (ROC) by Qualified Security Assessor (QSA)"
      - "may be escalated to a higher validation level"
  - url: https://www.pcisecuritystandards.org/faqs/1592/
    quotes:
      - "The provider's only service is providing scripts not related to payment processing"
      - "The provider's scripts cannot impact the security of cardholder data and/or sensitive authentication data."
  - url: https://www.pcisecuritystandards.org/faqs/1581/
    quotes:
      - "validation to PCI DSS Requirement 6.4.3 for 3DS scripts is not required"
      - "Any script run outside of the purpose of performing a 3DS functionality is subject to PCI DSS requirement 6.4.3."
  - url: https://paymentnavi.com/?p=186357
    quotes:
      - "the current version is 4.0.1"
      - "targeting the second quarter of 2028 (April-June)"
  - url: https://www.pcisecuritystandards.org/faqs/1331/
    quotes:
      - "SAQs should not be used as a \"guide\" for determining the applicability of PCI DSS requirements unless explicitly reviewed, discussed and agreed upon"
  - url: https://www.pcisecuritystandards.org/glossary/
    quotes:
      - "Cardholder data may also appear in the form of the full PAN plus any of the following: cardholder name, expiration date and/or service code."
      - "card verification codes, full track data (from magnetic stripe or equivalent on a chip), PINs, and PIN blocks"
  - url: https://www.pcisecuritystandards.org/faqs/1280/
    quotes:
      - "It is not permitted to retain card verification codes once the specific purchase or transaction for which it was collected has been authorized."
      - "The requirement that prohibits retaining sensitive authentication data after authorization applies even if that data is encrypted."
      - "Card verification codes are not needed for card-on-file or recurring transactions"
      - "A customer's request or approval for an entity to retain a card verification code has no validity for PCI DSS"
  - url: https://www.pcisecuritystandards.org/faqs/1491/
    quotes:
      - "PCI DSS does not consider SSL or early TLS to be strong cryptography"
      - "This includes, at a minimum, TLS versions 1.0 and 1.1. All versions of SSL also do not meet the PCI DSS definition of strong cryptography."
      - "every TLS implementation, irrespective of the protocol version, must apply strong cryptography"
  - url: https://listings.pcisecuritystandards.org/pdfs/pci_fs_data_storage.pdf
    quotes:
      - "Only the PAN, expiration date, service code, or cardholder name may be stored, and merchants must use technical precautions for safe storage"
      - "Do not store cardholder data unless there is a legitimate business need"
---

PCI DSS is the security standard for payment card data. It applies to anyone who stores, processes or transmits that data, or who could affect its security.[^1] The last part matters to web teams: a store that never sees a card number still controls the page around the payment form, and every script on it.

The current version is 4.0.1.[^12] It replaced 4.0 as the only active version at the end of 2024, without adding or removing requirements.[^2] The council plans the next version for the second quarter of 2028, according to its regional director for Japan and South Korea, as reported by the trade site Paymentnavi.[^12] The standard is an industry rule, not a statute. The PCI council writes it, and the card brands and your acquiring bank decide whether and how you must prove compliance.[^1]

## Your checkout design decides the workload

SAQ A is the self-assessment questionnaire for merchants whose handling of card data is completely outsourced to compliant providers.[^3] What it asks about scripts depends on how the customer reaches the provider:

| Checkout | Script security under PCI DSS |
|---|---|
| Redirect to the provider's page | SAQ A, and its script condition does not apply[^4] |
| Provider's form in an iframe on your page | SAQ A, if you can confirm the site is not susceptible to script attacks[^4] |
| Your own page can affect the payment | SAQ A-EP, with requirements 6.4.3 and 11.6.1 in full, according to Report URI, a security vendor[^8] |
| You handle card data yourself | SAQ D, with both requirements in full, according to the same vendor[^8] |

Redirecting costs some control over the look of the checkout and saves the most work. SAQ A does not end your duties in either case: it includes external scans of your site by an approved scanning vendor, even when you only redirect.[^7]

Ask your acquirer which questionnaire it will accept before you build. Its answer is the one that counts.

## What you may store

| Data | After the payment is authorized |
|---|---|
| Card number, cardholder name, expiry date, service code (cardholder data[^14]) | May be kept if the business needs it and it is protected[^17] |
| CVV, CVC or CID code, full magnetic stripe or chip data, PIN and PIN block (sensitive authentication data[^14]) | Must not be kept by a merchant, even encrypted[^15] |

Recurring payments and saved cards are no exception for the CVV: they do not need it, and the customer's permission does not help.[^15] Look for codes in places nobody planned, such as form logs, support emails, call recordings and session replays.

## SSL and early TLS do not pass

PCI DSS names no required TLS version, but no version of SSL counts as strong cryptography, and neither do TLS 1.0 and 1.1.[^16] Turn them off on the server, and allow only strong cipher suites on what remains.

## Marketing tags on the payment page

Two requirements for scripts took effect on 31 March 2025.[^3] The descriptions here follow Report URI's guides, which quote the standard.

- **6.4.3** covers every script that runs on a payment page. Each one must be authorized, protected against tampering, and listed in an inventory with a written reason for being there.[^5] Scripts that only perform 3D Secure checks do not have to be validated against it.[^11]
- **11.6.1** calls for a mechanism that alerts you to unauthorized changes to scripts and security headers as the customer's browser receives them. It must run at least weekly, or as often as your own risk analysis sets.[^6]

The council removed both from SAQ A in the version published in January 2025, but the requirements remain in the standard. In their place, a merchant with an embedded form must confirm that its site is not susceptible to script attacks.[^3] There are two ways to do that: use protections like those in 6.4.3 and 11.6.1, or get confirmation from the payment provider that its form, installed as instructed, protects your page.[^4] Get that confirmation in writing.

A tag manager makes all of this harder, because anyone with publishing rights can add a script to the checkout. The simplest fix is to load no tag manager, chat widget or session recorder on the payment step, and to record the purchase on the confirmation page. If a tag has to stay, a [Content Security Policy](doc:concepts/security/csp-violations) controls where scripts may load from, and [Subresource Integrity](doc:concepts/security/subresource-integrity) pins files that do not change. Tags whose vendor updates them without notice cannot be pinned.

An analytics or ad vendor does not count as a third-party service provider in your assessment, as long as scripts unrelated to payment are the only service it provides and they cannot affect the security of card data.[^10] On a page with your own card form, that last condition is hard to show.

## How large merchants prove it

Visa sorts merchants into four levels by yearly Visa transactions. These are the bands on its Aruba site; confirm yours with your acquirer.[^9]

| Level | Yearly Visa transactions |
|---|---|
| 1 | Over 6 million |
| 2 | 1 to 6 million |
| 3 | 20,000 to 1 million online |
| 4 | Under 20,000 online, or up to 1 million in total |

Level 1 needs a yearly report by a qualified assessor.[^9] In that kind of assessment, do not assume that the lighter SAQ A list applies because your checkout is outsourced: the council says the questionnaires are not a guide to which requirements apply unless your acquirer or the card brand agrees.[^13] A merchant that has had card data stolen can be moved up a level.[^9]
