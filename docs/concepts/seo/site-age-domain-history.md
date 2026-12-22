---
title: "Domain age"
group: "Site health"
order: 7
summary: "Neither the age of a domain nor a long registration helps it rank. What it was used for can matter."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.seroundtable.com/old-new-domain-names-google-seo-27844.html
    quotes:
      - "I don't see how age alone could be a good signal -- content doesn't get better automatically just because it's old."
      - "New or old domains can rank well and it doesn't help your site rank to register your domain name for a longer period of time."
      - "So here is our 2019 version of the same story."
  - url: https://developers.google.com/search/blog/2024/03/core-update-spam-policies
    quotes:
      - "It's fine to use an old domain name for a new, original site that's designed to serve people first."
      - "hoping to be successful in Search based on the domain's reputation from a previous ownership"
      - "These don't correspond to any of Google's own signals nor come from Google."
      - "Sites that violate our spam policies may rank lower in results or not appear in results at all."
  - url: https://developers.google.com/search/docs/essentials/spam-policies
    quotes:
      - "Expired domain abuse is where an expired domain name is purchased and repurposed primarily to manipulate search rankings by hosting content that provides little to no value to users."
      - "Affiliate content on a site previously used by a government agency"
  - url: https://www.rfc-editor.org/rfc/rfc9083.txt
    quotes:
      - "The object instance was initially registered."
  - url: https://www.rfc-editor.org/rfc/rfc5731.txt
    quotes:
      - "element that contains the date and time of domain object creation"
  - url: https://data.iana.org/rdap/dns.json
    quotes:
      - "https://rdap.verisign.com/com/v1/"
      - "https://rdap.verisign.com/net/v1/"
---

An old domain does not rank better for being old. Google's John Mueller said in 2019 that he did not see how age alone could be a good signal, and Search Engine Roundtable, which reported it, adds that registering for more years does not help either.[^1] If an older site does well, look to the content and links it has gathered. They do not come with the date.

So do not pay extra for an "aged" domain, and do not buy a ten-year registration for search. A long registration is still a sound way to avoid [losing the name](doc:concepts/infrastructure/domain-expiry).

## When an old domain breaks the rules

Google's spam policies name expired domain abuse: buying a lapsed domain and using it mainly to manipulate rankings with content of little value. One of its examples is affiliate content on a site that a government agency used to run.[^3] A site that breaks the spam policies may rank lower or disappear from results.[^2]

Buying an old name is not the offense. Google says it is fine to use one for a new, original site made for people.[^2] The difference is what you count on. If the plan works only because of the previous owner's reputation, it is the practice the policy describes.

Domain sellers often quote an "authority" score. Google says that such scores from third-party services do not match any signal of its own.[^2]

## What the creation date tells you

Many registries publish the registration date of a domain. For `.com` you can ask Verisign, which runs the lookup service, directly. For `.net`, change `/com/` to `/net/`:[^6]

```bash
curl -s https://rdap.verisign.com/com/v1/domain/example.com
```

Look for the event with the action `registration`, which marks when the record was first registered.[^4] Read it with care. The date belongs to the current record in the registry,[^5] so a name that lapsed, was deleted and was registered again starts over. A young date does not prove that the name is unused, and an old one says nothing about who has owned it since.

For that, [look at the domain's past](doc:concepts/seo/web-archive-history-check) before you buy.
