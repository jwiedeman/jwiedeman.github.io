---
title: Privacy and consent
summary: No cookies, IP addresses or visitor identifiers are stored, and the vendor says no consent is needed. EU guidance on reading data from a device is wider than that argument, so the answer depends on the country. Do Not Track visitors are skipped by default.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.simpleanalytics.com/what-we-collect
    quotes:
      - "We do NOT set any cookies (or use similar technologies)"
      - "We drop the IP address from every single request."
      - "We collect the language of the device being used by a visitor."
      - "Collecting the dimensions of a user’s browser window (innerWidth and innerHeight as viewport) and device dimensions (screen.width and screen.height)"
      - "we collect them based on the visitors time zone"
      - "we truncate it from Chrome/78.0.3904.108 into Chrome/78.0.0.0"
      - "We only collect and store the first part of the URL."
      - "From script version 12, we also collect the names of URL parameters that have a value, like search."
      - "in a percentage with increments of 5%"
  - url: https://docs.simpleanalytics.com/compliance
    quotes:
      - "Simple Analytics is PECR compliant and does not need consent."
      - "We do not rely on techniques to store or gain access to information within users’ devices."
      - "Article 5(3) of the EU’s ePrivacy Directive protects data stored on end-user devices. Simple Analytics complies effortlessly by not collecting such data."
  - url: https://www.edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf
    quotes:
      - "Additional examples would include JavaScript code, where the accessing entity instructs the browser of the user to send asynchronous requests with the targeted information."
      - "the notion of information includes both non-personal data and personal data"
      - "it would have to be assessed if a consent is needed or whether an exemption under Article 5(3) ePD could apply"
  - url: https://docs.simpleanalytics.com/ignore-metrics
    quotes:
      - "When you ignore referrer, we also drop UTM codes, query parameter names and the ref param from pageviews"
      - "data-ignore-metrics=\"referrer,utm,country,session,timeonpage,scrolled,useragent,screensize,viewportsize,language,querykeys\""
  - url: https://docs.simpleanalytics.com/dnt
    quotes:
      - "By default the data will not include visitors with the Do Not Track enabled."
      - "To also record DNT visitors you can add data-collect-dnt=\"true\" to the script tag"
      - "Before this setting was called data-skip-dnt."
  - url: https://docs.simpleanalytics.com/install.md
    quotes:
      - "never put email addresses, names, user IDs or other personal data in paths, URL parameters"
      - "It's not allowed, and the account might be suspended."
  - url: https://docs.simpleanalytics.com/data-security-and-ownership
    quotes:
      - "Worldstream owns the servers, a Dutch company"
      - "After you agree, we send the aggregated analytics data needed for the answer"
      - "to OpenAI together with your question"
  - url: https://docs.simpleanalytics.com/exclude-ips
    quotes:
      - "Currently, only IPv4 addresses are supported."
      - "The exclusion applies only to visits from the moment you save the IP addresses."
      - "Go to the “Excluded IP Addresses” section in your account settings."
      - "0.0.0.0 scripts.simpleanalyticscdn.com"
      - "This exclusion is applied globally across all websites linked to your account."
  - url: https://docs.simpleanalytics.com/proxy
    quotes:
      - "Setting up a proxy means no visitor IPs get to our servers."
  - url: https://docs.simpleanalytics.com/robot-blocking
    quotes:
      - "Before we store a data point, we check if the IP matches this list of IPs of data centers."
  - url: https://www.simpleanalytics.com/changelog
    quotes:
      - "lets us apply IP blocks per website, including custom domains"
order: 3
---

## What is collected

Per page view, the script and server keep:[^1]

- the page address without query string or fragment, plus UTM values and, since script version 12, the names of other parameters
- the referrer, shortened in the same way
- the user agent, with detailed version numbers replaced by zeros
- the country, from the browser's time zone
- language, screen size and window size
- time on page and scroll depth, in steps of 5%

There are no cookies or other storage, and the IP address is dropped from every request.[^1] It does still arrive. If you turn on advanced robot blocking, it is compared with a list of data centers before it is dropped.[^10] A [proxy](doc:simple-analytics/setup/server-side#proxy-or-custom-domain) keeps it from reaching them at all.[^9]

## Whether you need consent

Simple Analytics says no, under the EU's ePrivacy Directive and the UK's PECR, because it does not store or gain access to information on the device.[^2]

The regulators' guidance is less generous. The European Data Protection Board counts it as gaining access when JavaScript tells the browser to send information back, and says it makes no difference whether that information is personal.[^3] In our reading, a script that reports language, screen size and time zone fits that description. Being covered is not the end of it: whether consent is needed or an exemption applies still has to be assessed,[^3] and countries differ. See [what is exempt](doc:concepts/compliance/eprivacy-directive#what-is-exempt) for the EU and [the UK's statistics exception](doc:concepts/compliance/ico-gdpr-guidelines#cookies-that-no-longer-need-consent), which has conditions of its own.

So the claim "no banner needed" is the vendor's legal opinion. Have your own adviser confirm it for the countries you serve.

## Collect less

`data-ignore-metrics` turns off individual readings. This is the full list:[^4]

```html
<script async data-ignore-metrics="referrer,utm,country,session,timeonpage,scrolled,useragent,screensize,viewportsize,language,querykeys" src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
```

Dropping `language`, `screensize` and `viewportsize` costs little in the reports. Dropping `referrer` also drops the UTM values,[^4] and with them every traffic source.

## Do Not Track

Visitors whose browser sends Do Not Track are left out unless you add `data-collect-dnt="true"`. Older installs may use `data-skip-dnt`, the setting's former name.[^5] The default lowers your counts compared with a tool that ignores the signal. Decide once and write it down, because changing it later puts a step in your charts.

## Keep personal data out

A path such as `/users/jane-doe` is stored as sent.[^1] So is any metadata you add. Personal data in paths, URL parameters, events or metadata is against the rules and can get the account suspended.[^6]

The data is stored on servers in the Netherlands. Features you opt into can send statistics elsewhere: once you agree to use the AI chat, aggregated figures go to OpenAI with your question.[^7]

## Exclude your own visits

If your plan includes it, enter addresses under **Excluded IP Addresses** in the account settings. It takes IPv4 only and does not clean up past visits. This page of the docs says the list covers every website in the account,[^8] while the changelog of September 2025 speaks of blocks per website,[^11] so check each website after you save. On an IPv6 connection, or without that plan, block the script on your own computer with this line in the hosts file:[^8]

```
0.0.0.0 scripts.simpleanalyticscdn.com
```

If you load the script from a custom domain, block that name instead.
