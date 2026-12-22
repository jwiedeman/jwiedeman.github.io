---
title: Consent and privacy
summary: GoSquared sets first-party cookies lasting up to two years and stores data in the United States; it documents no consent mode, so load it after consent where the law requires, and note that useCookies off still keeps an ID in the browser tab.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.gosquared.com/support/articles/1647641-what-cookies-does-gosquared-use-
    quotes:
      - "This cookie lasts for 2 years."
      - "This cookie lasts for a max of 60 seconds or until the next pageview, whichever is sooner."
      - "This cookie has an expiry time of 2 years."
      - "gschat_au - for authenticating with the GoSquared Live Chat service."
  - url: https://www.gosquared.com/support/articles/2966596-the-information-gosquared-collects
    quotes:
      - "a randomly generated ID unique to the browser they are using"
      - "Out of the box, GoSquared only collects one piece of information that is regarded as Personally Identifiable Information (PII) - the visitor's IP address."
      - "Make sure your page titles and URLs don't contain any PII data."
      - "HTTP POST method rather than GET method"
      - "take care that your UTM links don't contain PII"
      - "The language setting of the browser."
      - "logged in raw form and archived to secure storage on Amazon S3"
  - url: https://d1l6p2sc9645hc.cloudfront.net/gosquared.js
    quotes:
      - 'A="gs_t_"+k.h,u=m.B(A)||0;'
      - "fa(+new v+(c?6E10:6E4))"
      - 'd.name=(d.name||"")+":_GS_:"+'
      - "c=N(a.h),c.H=a.i,c()"
      - "ri:f.O,ru:f.ia"
      - "sw:h.J,sh:h.I"
      - "aip:a.g(2)?1:n,tz:h.ba"
      - "/^utm_/.test(f[e])"
  - url: https://www.gosquared.com/docs/javascript-tracking-code/configuration/
    quotes:
      - "_gs('set', 'anonymizeIP', false);"
      - "Set to false to disable usage of cookies in the tracker"
      - "This will mean that certain parts of GoSquared will be inaccurate."
      - "Whether to track URL querystring parameters"
      - "Setting this value to true will prevent the visitors' IP address from being tracked."
  - url: https://www.gosquared.com/support/articles/1805590-can-i-anonymise-ip-addresses-when-tracking
    quotes:
      - "the anonymise option drops the last octet (8 bits) of the IP address"
      - "For IPv6 addresses, only the first 3 words will be tracked."
      - "this will only anonymise new IP addresses going forward"
      - "you may only see the country they are from rather than their city"
  - url: https://www.gosquared.com/gdpr-ready/
    quotes:
      - "By default, GoSquared Analytics anonymises the IP addresses of your website visitors."
      - "UK customers can sign and agree to our UK IDTA."
      - "EU customers can sign and agree to the EU SCCs."
      - "Our services are hosted in AWS's US East region."
      - "We have also been certified by IASME as compliant with the GDPR."
      - "Download our DPA instantly."
  - url: https://www.gosquared.com/legal/privacy/subprocessors/
    quotes:
      - "FullContact, Inc. Social data integration"
      - "Last reviewed: 12th April 2024."
      - "Amazon Web Services, Inc."
      - "SparkPost (Customer and Message Systems, Inc.)"
      - "Google Inc. Cloud Service Provider"
  - url: https://www.gosquared.com/support/articles/6725621-gosquared-access-to-your-account
    quotes:
      - "GoSquared will not access customer accounts without prior written permission from a representative of that account."
      - "All staff access and action within client accounts is logged and auditable."
  - url: https://www.gosquared.com/support/articles/8158364706-getting-started-with-gosquared-analytics
    quotes:
      - "_gs('set', 'anonymizeIP', true);"
order: 6
---

## What is stored on the visitor's device

GoSquared lists four cookies on your visitors' browsers.[^1] The tracker's code sets a fifth, `gs_t_`, when you record a transaction.[^3]

| Cookie | Holds | Lasts |
|---|---|---|
| `gs_u_GSN-…` | A random ID for the browser, with counts of visits and page views | 2 years |
| `gs_p_GSN-…` | Previous page in the session | Up to 60 seconds |
| `gs_v_GSN-…` | ID of an identified person | 2 years |
| `gs_t_GSN-…` | Time of the last transaction | About 2 years, from the code |
| `gschat_au` | Live chat session | Not stated |

## What is collected

Browser, device type, operating system, language, IP address and the location derived from it, and the address and title of each page viewed.[^2] The tracker's code also sends the referring address, screen size and time zone.[^3] GoSquared counts the IP address as the only personal data it collects out of the box. That stops being true if your page addresses, titles or UTM tags contain names or emails, so keep them out and submit forms with POST.[^2]

## Reduce it

| Option | Effect | Cost |
|---|---|---|
| `_gs('set', 'anonymizeIP', true)` | Drops the last part of IPv4 addresses and keeps the first three groups of IPv6[^5] | Location may be only the country. New data only[^5] |
| `_gs('set', 'useCookies', false)` | No cookies[^4] | GoSquared warns that some reports become inaccurate[^4] |
| `_gs('set', 'trackParams', false)` | Drops query strings from page addresses.[^4] The code keeps `utm_` tags[^3] | You lose other parameters in reports |

**Check `anonymizeIP` on older installs.** GoSquared's GDPR page says addresses are anonymized by default.[^6] What makes that true is a line in the snippet it now hands out;[^9] the option itself is off unless the page sets it.[^4] A snippet pasted without that line sends no such instruction.[^3]

**`useCookies` off is not the same as storing nothing.** When cookies are off, version 6.9.1950 of the tracker writes the visitor ID into `window.name` as the page unloads and reads it back on the next page in that tab.[^3] GoSquared does not document this; we read it in the code and did not test it. If your legal advice turns on storing nothing on the device, treat this setting as not enough.

## Consent

The snippet starts tracking as soon as it loads, and we found no consent mode in the documentation. Where you need [consent for cookies](doc:concepts/consent-and-privacy/cookie-consent), add the snippet only after the visitor agrees. That is our suggestion, not a GoSquared feature.

## Contracts and location

The company is British, but the service is hosted in Amazon's US East region. A data processing agreement can be downloaded, and there are transfer terms to sign: the IDTA for UK customers and standard contractual clauses for EU customers. GoSquared says it is certified by IASME as GDPR compliant.[^6]

Its list of subprocessors, last reviewed in April 2024, has four, all in the United States: Amazon Web Services, Google, FullContact and SparkPost.[^7] FullContact matters if you [identify people](doc:gosquared/setup/identify-users), since it supplies social data.

GoSquared says its staff enter a customer's account only with written permission, and that the access is logged.[^8] To erase a person or a project, see [Delete data](doc:gosquared/admin/delete-data).
