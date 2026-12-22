---
title: Common problems
summary: Custom code that is locked or missing on phones, old sites that cannot be edited, statistics that do not match, and cookie banners that replace each other.
status: proven
checked: 2026-12-22
order: 1
sources:
  - url: https://www.yola.com/pricing
    quotes:
      - "Remove Yola Ads Custom code editing 1.2 million Premium icons"
      - "Remove Yola Ads 3500 premium icons"
      - "Unlimited form submissions Visitors Analytics AI Website Builder AI Design Assistant Search Engine Optimization"
      - "Unlimited form submissions AI Website Builder AI Design Assistant Search Engine Optimization"
  - url: https://www.yola.com/blog/upcoming-end-of-life-of-legacy-website-architecture-in-sitebuilder/
    quotes:
      - "Starting Nov 1, 2024, website editing for Sitebuilder+ websites created before May 2020 with our legacy website architecture will no longer be possible."
      - "The published version of your website will remain unaffected, live, and accessible"
      - "you’ll need to manually recreate your sites using one of our latest site templates"
      - "We’ll provide you with an exported version of your current site that you can download."
  - url: https://www.yola.com/blog/making-your-html-customizations-mobile-ready/
    quotes:
      - "November 1, 2013"
      - "check the box labeled “Display in Mobile” to ensure your buttons are viewable by desktop computers as well as smartphones and tablets"
      - "Mobile publishing is available to all Yola Silver and Yola Gold users"
  - url: https://analytics.yolacdn.net/tracking-v2.js
    quotes:
      - 'readCookie("synthasiteVisitorId")'
      - "analytics.sitewit.com/partner/ns/yolastats/yola/"
  - url: https://www.acmepro.net/
    quotes:
      - "Site hand crafted with Yola."
  - url: https://www.yola.com/blog/yola-cookiebot-integration-a-gdpr-compliant-solution-for-your-site/
    quotes:
      - "If you previously enabled Sitebuilder’s cookie consent banner, connecting CookieBot’s banner will displace it."
      - "you need to create your CookieBot account through your Yola account in the Integration section"
---

## Custom code is locked

Custom code comes with the Business and Business Elite plans. Free and Personal do not have it,[^1] so a tag manager, a pixel or a chat widget that needs a snippet cannot be added there. For Google Analytics 4, see [Google Analytics on Yola](doc:yola/with/google-analytics).

## The site is online but cannot be edited

It was probably made in Sitebuilder+ before May 2020. Yola ended editing for sites on that older architecture on November 1, 2024. The published version stays up. To change it, rebuild it from a current template; Yola's notice says it will provide an export of the old site to copy from.[^2]

Two things are easy to forget in the rebuild: your tracking code, and page addresses that other sites link to. Write both down from the live site first.

## A snippet works on desktop but not on phones

This applies to old Sitebuilder Classic sites that use its separate mobile version, a feature of the Silver and Gold plans. An HTML widget has a box labeled **Display in Mobile**. Yola's instructions from 2013 say to check it if the code should also reach phones.[^3] If the snippet is an analytics tag, a missing check mark looks like a site without phone visitors. Check the box, publish, and open the page on a phone.

## Yola's statistics are missing or do not match

The built-in visitor statistics start with the Personal plan.[^1] On the Free plan, use [Google Analytics](doc:yola/with/google-analytics).

When both run, expect different totals. Yola's script sets its own visitor cookie, `synthasiteVisitorId`, and loads a second script from `analytics.sitewit.com`.[^4] A browser that blocks one tool may let the other through. Consent matters too: in the source of Yola's demo site, acmepro.net,[^5] read on December 22, 2026, the page code starts Yola's script only after permission when a consent manager is present. Check whether a tag you pasted yourself waits as well. [Tools that disagree](doc:concepts/tracking/data-discrepancies) covers the general causes.

## The cookie banner changed or disappeared

Connecting Cookiebot replaces Yola's own banner.[^6] If you edited the text of the old one, that text is no longer shown, so set up the wording in Cookiebot.

Yola also says that its integration is free only if you create the Cookiebot account from inside Yola, in the integrations section.[^6]
