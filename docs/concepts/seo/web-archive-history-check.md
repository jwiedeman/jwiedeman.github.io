---
title: "Checking a domain's past"
group: "Site health"
order: 8
summary: "How to use the Wayback Machine to see what a domain was used for before you buy it, and what the archive cannot show."
status: proven
checked: 2026-12-22
sources:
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
  - url: https://developers.google.com/search/blog/2024/03/core-update-spam-policies
    quotes:
      - "site owners will receive a notice through their registered Search Console account and can apply to have the action reconsidered"
---

Before you buy a used domain, spend ten minutes in the Wayback Machine at `web.archive.org`. You want to know if the name was ever used for spam, and if its past has anything to do with your plans. The [age of the domain](doc:concepts/seo/site-age-domain-history) itself does not matter.

## Look at one capture per year

Enter the domain and open the home page once for each year. The dots on the calendar are colored by server response: blue for a normal page, green for a redirect, orange and red for errors.[^1] A run of green may be nothing more than a redirect from `http` to `https` or to `www`, or it may mean that the name only sent visitors elsewhere. Open one to see.

These are the patterns to look for:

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

To see which pages existed, use `matchType=domain`, which includes subdomains, with `collapse=urlkey` to list each address once.[^2] Folder names such as `/casino/` or `/replica-watches/` show up at a glance. Add `limit=1000`, and pause between domains so as not to burden a free service.

## What the archive does not show

**Missing is not clean.** A site may be absent because robots.txt blocked the crawler or because the owner asked to be left out.[^1] Treat a blank stretch on a domain that was clearly in use as an open question for the seller.

**Dates drift.** If a page was not captured on the day you are browsing, the archive serves the nearest date it has. If it has no copy of a link at all, it may fetch the page from the live web. Check the date code in the address.[^1]

**Penalties are invisible.** A manual action from Google is reported to the site's owner in Search Console,[^3] not to the public. Ask the seller to show you the Manual actions page. Once you own the domain, [verify it](doc:concepts/seo/txt-dns-validation) and look for yourself. If you find one, clean up what is left of the old site and ask Google to reconsider it.[^3]

## After a drop on your own site

The archive also answers "what did this page say before the redesign?" Compare the title, headings, main text and links of a capture from before the drop with the page today. If the text was cut or the address changed, you have a lead that Search Console alone would not give you.
