---
title: "Domain age and history"
group: "Site health"
order: 7
summary: "How to check what a used domain was used for before you buy it, when reusing one breaks Google's rules, and why its age does not help it rank."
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
      - "site owners will receive a notice through their registered Search Console account and can apply to have the action reconsidered"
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
  - url: https://help.archive.org/help/using-the-wayback-machine/
    quotes:
      - "Green means the crawlers got a status code 3nn (redirect)"
      - "Orange means the crawler got a status code 4nn (client error), and Red means the crawler saw a 5nn (server error)"
      - "Blue means the web server result code the crawler got for the related capture was a 2nn (good)"
      - "the Wayback Machine will look for the link on the live web and grab it if available"
      - "blocked by robots.txt, or otherwise inaccessible to our automated systems"
      - "Site owners might have also requested that their sites be excluded from the Wayback Machine."
      - "the Wayback Machine will grab the closest available date to the one you are in for the links that are missing"
      - "Pay attention to the date code embedded in the archived url."
  - url: https://raw.githubusercontent.com/internetarchive/wayback/master/wayback-cdx-server/README.md
    quotes:
      - "Collapsing is done on adjacent cdx lines where all captures after the first one that are duplicate are filtered out."
      - "will return results from host archive.org and all subhosts"
      - "The CDX server is deployed as part of web.archive.org Wayback Machine"
---

Before you buy a used domain, find out whether the name was ever used for spam and whether its past has anything to do with your plans. Start with ten minutes in the Wayback Machine, then ask the seller about what it [cannot show](#what-the-archive-does-not-show). The age itself is worth nothing in search.

## Look at one capture per year

Enter the domain at `web.archive.org` and open the home page once for each year. The dots on the calendar are colored by server response: blue for a normal page, green for a redirect, orange and red for errors.[^7] A run of green may be only a redirect from `http` to `https` or to `www`, or it may mean that the name only sent visitors elsewhere. Open one to see.

| What you see | What it suggests |
|---|---|
| One business, same subject throughout | A clean history |
| A gap, then an unrelated site | The name lapsed and somebody else picked it up |
| Casino, pills, or a sudden change of language | Spam, or a hacked site |
| Thin articles full of outgoing links | A site kept for selling links |
| Parked page with ads | Idle. Neither good nor bad |

A spam period is not proof of a lasting problem, but it is a reason to walk away or pay less.

## List the captures from the command line

For several domains, the archive's CDX service returns the index as text. This gives the first HTML capture in each year. We ran it on 22 December 2026:

```bash
curl -s "https://web.archive.org/cdx/search/cdx?url=example.com&fl=timestamp,original,statuscode&filter=mimetype:text/html&collapse=timestamp:4"
```

To see which pages existed, use `matchType=domain`, which includes subdomains, with `collapse=urlkey` to list each address once.[^8] Folder names such as `/casino/` or `/replica-watches/` show up at a glance. Add `limit=1000`, and pause between domains so as not to burden a free service.

## What the archive does not show

**Missing is not clean.** A site may be absent because robots.txt blocked the crawler or because the owner asked to be left out.[^7] Treat a blank stretch on a domain that was clearly in use as an open question for the seller.

**Dates drift.** If a page was not captured on the day you are browsing, the archive serves the nearest date it has. If it has no copy of a link at all, it may fetch the page from the live web. Check the date code in the address.[^7]

**Penalties are invisible.** A manual action from Google is reported to the site's owner in Search Console,[^2] not to the public. Ask the seller to show you the Manual actions page. Once you own the domain, [verify it](doc:concepts/seo/txt-dns-validation) and look for yourself. If you find one, clean up what is left of the old site and ask Google to reconsider it.[^2]

## Read the registration date with care

Many registries publish the registration date of a domain. For `.com` you can ask Verisign, which runs the lookup service, directly. For `.net`, change `/com/` to `/net/`:[^6]

```bash
curl -s https://rdap.verisign.com/com/v1/domain/example.com
```

Look for the event with the action `registration`, which marks when the record was first registered.[^4] The date belongs to the current record in the registry,[^5] so a name that lapsed, was deleted and was registered again starts over. A young date does not prove that the name is unused, and an old one says nothing about who has owned it since.

## When an old domain breaks the rules

Google's spam policies name expired domain abuse: buying a lapsed domain and using it mainly to manipulate rankings with content of little value. One of its examples is affiliate content on a site that a government agency used to run.[^3] A site that breaks the spam policies may rank lower or disappear from results.[^2]

Buying an old name is not the offense. Google says it is fine to use one for a new, original site made for people.[^2] If your plan works only because of the previous owner's reputation, it is the practice the policy describes.

## Age does not help

Google's John Mueller said in 2019 that he did not see how age alone could be a good signal, and Search Engine Roundtable, which reported it, adds that registering for more years does not help either.[^1] If an older site does well, look to the content and links it has gathered. So do not pay extra for an "aged" domain. A long registration is still a sound way to avoid [losing the name](doc:concepts/infrastructure/domain-expiry).

Domain sellers often quote an "authority" score. Google says that such scores from third-party services do not match any signal of its own.[^2]
