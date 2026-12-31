---
title: Privacy, GDPR and consent
summary: Fathom Analytics sets no cookies, but it processes IP addresses and stores its records in the US, and its own guide says this is not a universal exemption from consent. What to check for your banner, contract and privacy notice.
status: proven
checked: 2026-12-30
sources:
  - url: https://usefathom.com/docs/troubleshooting/cookies
    quotes:
      - "Fathom Analytics doesn't use cookies or similar technologies in our analytics"
      - "We process personal data (IP Address and User-Agent) on your behalf."
      - "we're not in a position to offer legal advice"
      - "No cookies, so no consent banner for analytics"
  - url: https://usefathom.com/legal/compliance/eprivacy-compliant-website-analytics
    quotes:
      - "it is not a universal exemption from consent"
      - "Updated September 8, 2026"
      - "Receiving information in a request does not, by itself, establish that the activity falls outside Article 5(3)."
      - "If you need consent, make sure analytics loads only after the visitor has given it and that withdrawal is respected."
  - url: https://cdn.usefathom.com/script.js
    quotes:
      - 'window.localStorage&&window.localStorage.getItem("blockFathomTracking")'
      - 'window.localStorage.setItem("blockFathomTracking",!0),alert("You have blocked Fathom for yourself on this website.")'
      - 'trackingEnabled()&&((img=document.createElement("img"))'
  - url: https://usefathom.com/legal/compliance/gdpr-compliant-website-analytics
    quotes:
      - "Hashing or a fixed period of time alone does not settle that question."
      - "you generally act as the controller"
  - url: https://usefathom.com/data
    quotes:
      - "We store the anonymized visitor hash alongside the pageview details in our analytics database."
  - url: https://usefathom.com/features/data-isolation
    quotes:
      - "The anonymous data is then stored on our main US servers"
  - url: https://usefathom.com/docs/troubleshooting/cookiebot
    quotes:
      - "you can add data-cookieconsent=\"ignore\" on the Fathom script"
      - "CookieBot incorrectly assumes that all analytics are the same"
  - url: https://usefathom.com/docs/start/dpa
    quotes:
      - "If you are subject to the GDPR (aka you process website traffic from anyone in the EU), you should sign it."
      - "That said, our DPA is optional"
  - url: https://usefathom.com/legal/dpa
    quotes:
      - "you can download it here, sign it, and send it back to dpa@usefathom.com"
      - "Amazon Web Services, Inc. (AWS) Infrastructure hosting USA* (non-EEA data subjects)"
      - "BunnyWay d.o.o. Content Delivery Network Slovenia"
  - url: https://usefathom.com/legal/terms/subprocessors
    quotes:
      - "ClickHouse, Inc. Analytics database hosting United States"
  - url: https://usefathom.com/docs/start/policy
    quotes:
      - "Use this as a starting point rather than a complete privacy notice for your website."
      - "Add your own lawful basis and any information about visitor rights or controls that your notice needs."
  - url: https://usefathom.com/docs/script/script-advanced
    quotes:
      - "By default, we collect data on every visitor to your website, regardless of them having DNT turned on or not."
      - "then update your code to include data-honor-dnt=\"true\""
  - url: https://usefathom.com/docs/script/firewall
    quotes:
      - "go to Settings, then Sites, click on your site, then click the Firewall tab"
      - "Once you add one or more allowed domains, this means data coming from any other domain will be blocked instantly."
      - "You could use a wildcard: 100.100.100.*"
      - "Currently only IPv4 addresses are supported for wildcards"
  - url: https://usefathom.com/docs/script/local
    quotes:
      - "The best option is to add your live website to Allowed domains in your site firewall settings."
      - "including www. or the non-www version (or both)"
      - "This also prevents non-live pageviews from counting against your plan quota."
      - "fathom.blockTrackingForMe();"
  - url: https://usefathom.com/docs/script/exclude-visits
    quotes:
      - "fathom.enableTrackingForMe();"
      - "We store the option you've selected in your browser's local storage"
      - "You can clear the data stored in local storage by clearing your browser's cookies and site data"
  - url: https://usefathom.com/docs/troubleshooting/duplicate-pathnames
    quotes:
      - "If your canonical points to a different host or path than the one the visitor is on, you'll see data attributed to that canonical URL instead."
order: 3
---

Fathom Analytics sets no cookies. It does process each visitor's IP address and user agent, which it calls personal data,[^1] and it keeps the resulting records in the US.[^6] If the GDPR applies to your site, you are still generally the controller,[^4] so you need a contract with Fathom, a privacy notice and a decision about consent.

## Do you need consent?

Fathom sets no cookies and says it uses nothing similar.[^1] Its site menu sums that up as "no consent banner".[^1] Its own ePrivacy guide, revised in September 2026, is more careful: the design "is not a universal exemption from consent", and taking information from a request rather than a cookie does not settle the matter.[^2] The [EU regulators' guidelines](doc:concepts/compliance/eprivacy-directive#it-covers-more-than-cookies) say the same. The answer depends on the countries you serve, since some have an [exemption for audience measurement](doc:concepts/compliance/eprivacy-directive#what-is-exempt).

Two facts for whoever decides:

- Fathom processes the IP address and user agent on your behalf.[^1] It describes the stored visitor hash as anonymized,[^5] while its GDPR guide says that hashing alone does not prove data anonymous.[^4]
- Before each hit the script looks in local storage for one entry, `blockFathomTracking`, to see whether this browser has opted out.[^3] It writes nothing unless someone opts out, but a privacy scan may list the read.

If you decide that consent is needed, load the script only after it is given. None of the script's documented options is about consent,[^12] so [hold the tag back](doc:concepts/consent-and-privacy/tracking-without-consent#hold-a-tag-back) in the page or tag manager.

If you decide that it is not, make sure your banner agrees. Cookiebot blocks Fathom like any other analytics, and `data-cookieconsent="ignore"` on the script tag exempts it.[^7]

## Offer an opt-out

Calling `fathom.blockTrackingForMe()` stops tracking in that browser, on that website.[^3] You can put it behind a button in your privacy notice. It shows a fixed pop-up message in English,[^3] and clearing site data undoes it.[^15]

Do Not Track is ignored unless you add `data-honor-dnt="true"` to the tag.[^12]

## Contract, transfers and notice

Under the GDPR you are generally the controller,[^4] and a [processor contract](doc:concepts/compliance/gdpr#what-you-owe-and-by-when) is required. Fathom calls signing its agreement optional, but tells anyone subject to the GDPR to do it.[^8] Download it from Fathom's site, sign it and email it back.[^9]

European visitors' IP addresses are [handled in the EU](doc:fathom-analytics#data-location), and the records made from them are stored in the US.[^6] The agreement lists two companies that touch personal data, BunnyWay in Slovenia and AWS in the US, the latter for visitors from outside the EEA.[^9] The database host, ClickHouse in the US, is on the separate subprocessor list.[^10] Read both for a transfer assessment.

Fathom offers a paragraph for your privacy notice and says it is a starting point only. You still have to add your lawful basis and the visitor's rights.[^11]

## Exclude your own visits

Start with the domain list. It keeps out visits from any other hostname, local and staging copies included, and they no longer use up your plan.[^14] Check copies whose canonical tag names the live site: Fathom records the canonical address,[^16] so they may pass the list. We have not tested that case.

| To exclude | Do this |
|---|---|
| Staging and local copies | In the site's **Firewall** tab, under **Domains**, allow only your live domains. List `www.` and the bare domain separately if you use both[^13][^14] |
| An office | **Firewall → IPs**, block the address. A wildcard such as `100.100.100.*` works for IPv4 only[^13] |
| One browser | Run `fathom.blockTrackingForMe();` in its console on your site. `fathom.enableTrackingForMe();` undoes it[^15] |

This stops future visits. To clean up past ones, use a [data removal](doc:fathom-analytics/admin/data-retention#remove-unwanted-visits).
