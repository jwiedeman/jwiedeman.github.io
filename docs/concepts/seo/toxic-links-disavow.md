---
title: "Disavowing links"
group: "Links"
order: 7
summary: "Who needs Google's disavow tool, how to write the file, what happens after upload, and why most sites should leave it alone."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/blog/2012/10/a-new-tool-to-disavow-links
    quotes:
      - "The vast, vast majority of sites do not need to use this tool in any way."
      - "If you haven't gotten this notification, this tool generally isn't something you need to worry about."
      - "we recommend that you remove from the web as many spammy or low-quality links to your site as possible"
      - "indicates that you'd like to disavow links from all pages on a particular site"
      - "lines that begin with a pound sign (#) are considered comments and Google ignores them"
      - "All you need is a plain text file with one URL per line."
      - "you'll need to download the existing file, modify it, and upload the new one"
      - "this is a strong suggestion rather than a command"
      - "which can take multiple weeks"
      - "Yes, if you've received notice that you have a manual action on your site."
      - "Wait for some time to let the disavowed links make their way into our system. Finally, submit a reconsideration request"
      - "In general, Google works hard to prevent other webmasters from being able to harm your ranking."
      - "you don't want to disavow all your links"
  - url: https://www.seroundtable.com/google-disavow-advice-41042.html
    quotes:
      - "Most sites don't need it, but that's not all sites."
      - "you can also disavow the whole TLD"
      - "If you're conflicted and just want to be sure, it's totally fine to set up & use disavow files."
  - url: https://developers.google.com/search/blog/2016/09/penguin-is-now-part-of-our-core
    quotes:
      - "Penguin now devalues spam by adjusting ranking based on spam signals, rather than affecting ranking of the whole site."
  - url: https://blogs.bing.com/webmaster/september-2023/Bing-Webmaster-Tools-to-Remove-Disavow-Links-Feature-in-October-2023
    quotes:
      - "we will be removing the disavow links feature and associated API in October 2023"
      - "we can ignore or discount the latter without affecting the former"
  - url: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
    quotes:
      - "If you've uploaded a file to disavow links on your old site, we recommend that you re-upload it again using the Search Console account of the new site."
      - "make sure it's clean of any outstanding issues from the previous owner"
  - url: https://developers.google.com/search/blog/2022/12/december-22-link-spam-update
    quotes:
      - "Our algorithms and manual actions aim to nullify these unnatural links at scale"
  - url: https://www.seo-kreativ.de/en/blog/google-disavow-tool/
    quotes:
      - "Maximum file size is 100,000 lines (including blank lines and comment lines) and 2MB."
      - "The file must be a text file encoded in UTF-8 or 7-bit ASCII"
      - "The disavow links tool does not support Domain properties."
  - url: https://developers.google.com/search/docs/essentials/spam-policies
    quotes:
      - "It's not a violation of our policies to have such links as long as they are qualified"
---

Use Google's disavow tool if you have a manual action for unnatural links, or if you know that you or an agency built links against the rules and cannot get them removed. Otherwise leave it alone. When Google launched it in 2012, it said that the vast majority of sites do not need it.[^1] John Mueller of Google repeated in March 2026 that most sites don't, "but that's not all sites", and added that it is fine to use the file if you are unsure and want peace of mind.[^2]

Bing has no such tool any more. It announced the removal for October 2023, saying that it can ignore unnatural links by itself.[^4]

## "Toxic" is a tool vendor's word

Every site collects links from scraped pages, fake directories and foreign spam. Google aims to nullify unnatural links at scale.[^6] Since 2016 its Penguin system has devalued spam instead of pushing down the whole site.[^3] Google also says that it works hard to stop others from harming your ranking with bad links.[^1]

A high "toxicity" score in an SEO tool is that vendor's estimate, not a message from Google. Disavowing by score is the real danger: you may throw away links that help you.

## If you have a manual action

1. Open the Manual actions report in Search Console and read which links it concerns.
2. List the links that were bought, exchanged or placed by you or for you. Ask past agencies for their records.
3. Get them removed, or marked with `rel="sponsored"` or `nofollow`, which makes a paid link acceptable to Google.[^8] Google calls removal the best approach, because it deals with the cause.[^1] Keep a log of whom you asked and when.
4. Disavow what is left.
5. Wait for the file to take effect, then submit a reconsideration request. The upload does not replace it.[^1]

## Write the file

It is a plain text file with one entry per line:[^1]

```
# Asked owner to remove on 2026-11-03, no reply
domain:paid-links.example

# Only these two pages, the rest of the site is fine
https://blog.example/post-1.html
https://blog.example/post-2.html
```

- `domain:` covers every page of a site. It is usually the right choice for a site that sold you links, because the same link may appear at many addresses.
- Lines that start with `#` are comments, which Google ignores.
- The file must be UTF-8 or 7-bit ASCII, with at most 100,000 lines, comments and blank lines included, and at most 2 MB. This is Google's help page as quoted by an SEO consultancy; we could not open the original.[^7]
- Mueller says that a whole top-level domain can be disavowed.[^2] That is a blunt instrument: it covers every good site there too.

The tool does not work with a Domain property in Search Console. If that is all you have, add a URL-prefix property first.[^7]

There is one file per site. To change it, download the current file, edit it and upload the whole thing again.[^1] Keep a dated copy of every version.

## What happens next

Google treats the file as a strong suggestion, and typically ignores the listed links. It takes effect as Google crawls the linking pages again, which can take several weeks.[^1] Do not expect a jump. If those links were helping you, removing their credit can lower your position.

To undo a mistake, take the entry out and upload the file again. That also takes weeks.[^1]

## After a move or a domain purchase

The file does not follow you to a new domain. Google recommends uploading it again for the new site. For a domain you bought, it also advises checking for problems left by the previous owner, including manual actions.[^5]
