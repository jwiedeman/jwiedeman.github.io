---
title: "First-party data"
group: "Start here"
order: 4
terms: ["first-party data"]
summary: "Data you collected yourself from your own visitors and customers. What the label does and does not say about cookies, consent and uploads to ad platforms."
status: proven
checked: 2026-12-22
sources:
  - url: https://california.public.law/codes/civil_code_section_1798.140
    quotes:
      - "The business with whom the consumer intentionally interacts and that collects personal information from the consumer as part of the consumer's current interaction with the business"
      - "A service provider to the business."
      - "means a person who is not any of the following"
      - "updated Jan. 1, 2026"
  - url: https://www.forrester.com/blogs/straight-from-the-source-collecting-zero-party-data-from-customers/
    quotes:
      - "Data that a customer intentionally and proactively shares with a brand, which can include preference center data, purchase intentions, personal context"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "There is no special kind of cookie that constitutes a third-party cookie."
      - "Trackers executing script in the first-party context often make use of first-party storage to save and recall cross-site tracking information."
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website."
      - "ITP detects third-party CNAME cloaking and third-party IP address cloaking requests and caps the expiry of any cookies set in the HTTP response to 7 days."
  - url: https://www.cnil.fr/fr/cookies-solutions-pour-la-mesure-daudience
    quotes:
      - "peuvent être exemptés de consentement sous certaines conditions"
      - "pour le compte exclusif de l'éditeur"
      - "conduire à un recoupement des données avec d'autres traitements"
  - url: https://oag.ca.gov/privacy/ccpa
    quotes:
      - "sharing refers specifically to sharing for cross-context behavioral advertising"
      - "Businesses cannot sell or share your personal information after they receive your opt-out request"
  - url: https://www.edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf
    quotes:
      - "Such identifiers can be derived from persistent personal data (name and surname, email, phone number, etc.), that is hashed on the user's device"
      - "This includes any result from information storage in the sense of Article 5(3) ePD as described above (either by the same party that would later gain access or by another third party)."
      - "In the context of unique identifier collection on websites or mobile applications, the entity collecting is instructing the browser"
  - url: https://gdpr-info.eu/recitals/no-26/
    quotes:
      - "Personal data which have undergone pseudonymisation, which could be attributed to a natural person by the use of additional information should be considered to be information on an identifiable natural person."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters
    quotes:
      - "Contact Information is information that personally identifies individuals, such as names, email addresses, and phone numbers, that we use for matching purposes only."
      - "Our systems are designed to not accept customer information that is unhashed Contact Information, unless noted below."
  - url: https://adexchanger.com/adexplainer/adexplainer-what-is-first-party-data
    quotes:
      - "First-party data is data that is collected by a single entity via its direct relationship with the end user."
      - "which describes a subset of first-party data"
  - url: https://www.law.cornell.edu/regulations/california/11-CCR-7050
    quotes:
      - "it cannot use a list of customer email addresses provided by Business S to identify users on the social media company's platform to serve advertisements to them"
      - "A person who contracts with a business to provide cross-context behavioral advertising is a third party and not a service provider or contractor"
---

First-party data is what you collect yourself from people who deal with you: orders, accounts, support requests, newsletter signups, and what visitors do on your site. AdExchanger, a trade publication, defines it the same way, as data collected by one company through its direct relationship with the person.[^9] The word describes who collected it and from whom. It does not say that you may use it freely.

"First-party data" is mostly a marketing term. California's privacy law comes close from the other side: a "third party" is anyone other than the business the person is intentionally dealing with, its service providers and its contractors.[^1] Some marketers also use "zero-party data", Forrester's name for what a customer deliberately tells you, such as preferences or purchase plans.[^2] It is a subset of first-party data.[^9]

## A first-party cookie is something else

The two terms are often mixed up. "First-party" for a cookie only means that its domain matches the site in the address bar; there is no separate kind of cookie.[^3] An advertising tag can set a first-party cookie on your domain and send its contents to the advertiser.[^3] The cookie is then first-party, but the vendor holds the data too, and what it does with it depends on your contract.

The reverse also happens. Your order database is first-party data with no cookie involved, and it is the part that lasts. Browsers erode the rest: Safari deletes cookies written by JavaScript after 7 days without interaction with the site. It also applies a 7-day cap to server-set cookies when it detects that your subdomain points to another company's server.[^3]

## It does not replace consent

- **Europe.** Cookie rules look at whether you store or read something on the device, not at whose cookie it is.[^6] The French regulator exempts audience measurement from consent only under conditions. Among others, it must serve the site's publisher alone, and must not be combined with other data processing.[^4] Joining analytics to your customer list breaks the second one.
- **California.** Having collected the list yourself does not help. The state's rules give the example of a shop that hands customer email addresses to a social network so that it can show them ads: the network cannot do that as the shop's service provider. Whoever does cross-context advertising for you is a third party.[^10] Giving it the data is "sharing", which must stop when the person opts out.[^5] [CCPA and CPRA](doc:concepts/compliance/ccpa-cpra) has the details.

## Hashing does not make it anonymous

Ad platforms match your customers to their users by email address or phone number, hashed before it is sent. Meta, for example, rejects most contact details that are not hashed, and uses them for matching.[^8] If a platform can find the person with it, it still identifies the person.

European rules say the same. Data that can be tied to someone with additional information is still personal data.[^7] The European Data Protection Board adds that collecting such a hashed identifier through a website falls under the ePrivacy Directive.[^6] Ask for permission that covers the upload, not only the newsletter. See [enhanced conversions](doc:concepts/tracking/enhanced-conversions).

## What is worth collecting

1. **A stable customer ID.** Create it in your own database and use it in every tool, so that systems can be joined without passing emails around. See [user IDs](doc:concepts/tracking/user-id-tracking).
2. **Orders, refunds and cancellations, from the server.** These do not depend on a browser or an ad blocker.
3. **Where a new customer came from.** Save the campaign parameters with the order or signup, while you still have them.
4. **The permission itself.** Store what was agreed to, when, and the wording shown. Without it you cannot tell later which records you may use.
5. **A direct answer.** "How did you hear about us?" at checkout covers podcasts and word of mouth, which no tag can see.

Give people a reason to sign in or subscribe, such as order history, saved carts or stock alerts. A login that gives nothing in return is skipped or filled with false details.

Keep less than you could. Every field is something to secure, to hand over when a person asks for their data, and to delete on time. [Data retention](doc:concepts/consent-and-privacy/data-retention) covers the limits.
