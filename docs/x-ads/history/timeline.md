---
title: Timeline
summary: From Twitter's Promoted Tweets in 2010 to X becoming part of SpaceX in 2026, with the API deadline that falls in March 2027.
status: proven
checked: 2026-12-22
recheck: 2027-03-31
sources:
  - url: https://en.wikipedia.org/wiki/X_(social_network)
    quotes:
      - "On April 13, 2010, Twitter announced plans to offer paid advertising"
      - "The self-service advertising platform was launched in March 2012 to American Express card members and merchants in the U.S. on an invite-only basis."
      - "In April 2013, Twitter announced that its Twitter Ads self-service platform"
      - "Elon Musk completed an acquisition of Twitter in October 2022"
      - "Twitter was rebranded to X on July 23, 2023"
      - "its domain name changed from twitter.com to x.com on May 17, 2024"
      - "In March 2025, X Corp. was acquired by xAI"
      - '(February 2, 2026). "Elon Musk Merges SpaceX With His A.I. Start-Up xAI"'
  - url: https://www.nbcnews.com/business/business-news/elon-musks-spacex-acquires-xai-rcna257121
    quotes:
      - "SpaceX on Monday acquired xAI, the artificial intelligence startup that also owns the X social media platform"
  - url: https://docs.x.com/x-ads-api/fundamentals/versioning
    quotes:
      - "12.0 /12/ October 27, 2022 TBD TBD"
      - "0.0 /0/ February 21, 2013"
  - url: https://docs.x.com/changelog
    quotes:
      - "Conversion API Google Tag Manager server-side template"
      - "Advertisers can send app installs and in-app events to X without a mobile measurement partner."
      - "Sep 17, 2026"
      - "Oct 29, 2026"
  - url: https://docs.x.com/x-ads-api/fundamentals/making-authenticated-requests
    quotes:
      - "OAuth 1.0a is disabled for newly created apps and is scheduled to be retired on March 31, 2027."
  - url: https://static.ads-twitter.com/uwt.js
    quotes:
      - '"[Twitter Pixel Tag]"'
  - url: https://github.com/xdevplatform/x-pixel-samples/blob/main/README.md
    quotes:
      - "is the conversion tracking tag for X Ads"
order: 1
---

The ownership, naming and ad product dates up to 2025 come from Wikipedia, because we could not read X's own announcements of them.

| When | What happened |
|---|---|
| April 2010 | Twitter announced its first ad product, Promoted Tweets[^1] |
| March 2012 | Self-service ads opened by invitation, to American Express customers in the US[^1] |
| February 2013 | First version of the Ads API[^3] |
| April 2013 | Twitter Ads opened to everyone in the US without an invitation[^1] |
| October 2022 | Elon Musk bought Twitter.[^1] Version 12 of the Ads API came out on October 27 and is still the newest[^3] |
| July 2023 | Twitter was renamed X[^1] |
| May 2024 | The site moved from twitter.com to x.com[^1] |
| March 2025 | xAI, Musk's AI company, acquired X[^1] |
| February 2026 | SpaceX acquired xAI, and X with it[^1] [^2] |
| September 2026 | X released its Conversion API tag for Google Tag Manager server containers[^4] |
| October 2026 | X opened a Conversion API for app events, with no mobile measurement partner needed[^4] |
| March 31, 2027 | OAuth 1.0a is due to stop working. See [what to change](doc:x-ads/setup/server-side#oauth-10a-ends-on-march-31-2027)[^5] |

The product names followed the company, so Twitter Ads became X Ads and the Twitter Pixel became the X Pixel.[^7] The code did not. The pixel still loads from `static.ads-twitter.com`, its function is still `twq`, and its internal log prefix is still `[Twitter Pixel Tag]`.[^6] An old Twitter name in a tag does not mean the tag is out of date.
