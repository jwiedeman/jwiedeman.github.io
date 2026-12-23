---
title: Goals, downloads and custom tags
summary: Statcounter documents no custom events. It records file downloads and exit links by itself, measures conversion against a goal URL, and lets you attach tags to page views.
status: proven
checked: 2026-12-22
sources:
  - url: https://statcounter.com/support/track-conversion-rate/
    quotes:
      - "A conversion goal in Statcounter is a URL that represents a successful conversion."
      - "Alternatively, your conversion goal may be to download a PDF or your price list."
      - "for example a third party booking engine, you can use an exit link on your site as your goal"
      - "Select Pages from the left navigation sidebar and click on Set Conversion Goal."
      - "This is the percentage of people who made it from your landing page to your conversion goal URL."
      - "If the conversion rate column displays 0% for all of your landing pages, you may not have set a valid conversion goal URL."
  - url: https://statcounter.com/pricing/
    quotes:
      - "Premium Includes everything in Basic, and Landing Page Analysis Conversion Tracking"
      - "Premium Plus Includes everything in Premium, and Heatmaps Google Ads Integration"
      - "Monitor the performance of your marketing and advertising campaigns at a granular level with UTM campaign tracking."
  - url: https://www.statcounter.com/counter/counter.js
    quotes:
      - '7z|aac|avi|csv|doc|docx|exe|flv|gif|gz|jpe?g|js|mp(3|4|e?g)|mov|pdf|phps|png|ppt|rar|sit|tar|torrent|txt|wma|wmv|xls|xlsx|xml|zip'
      - "window.sc_download_type"
      - "No more than "
      - "Tag names and values must be between "
      - "Tag names and values may not contain HTML tags."
      - "o.push=function(e){o._pending_tags=[e]}"
      - "Vt(o._pending_tags[0])"
      - 'i=new RegExp("\\.("+Bt+")$","i")'
  - url: https://statcounter.com/support/faq/256-how-can-i-track-downloads/
    quotes:
      - "For the best download tracking put your Statcounter code at the bottom of the page just before the closing"
      - "Under that menu click Download Activity"
  - url: https://statcounter.com/features/
    quotes:
      - "See how many times your banner ads and links to other websites are being clicked by your visitors."
  - url: https://statcounter.com/support/faq/276-how-do-i-use-custom-tags/
    quotes:
      - "You can add a variable number of tags up to a maximum of five per page"
      - "both are limited to a maximum of 30 characters each"
      - "The push function call can be made only once, so be sure to include all the tags you want in one go."
      - "in your page before the standard StatCounter code"
      - "The new Custom Tag report gives you a summary of tag data recorded in your log."
  - url: https://statcounter.com/support/faq/314-statcounter-and-the-gdpr/
    quotes:
      - "We will no longer allow any personal data to be stored in our IP labels or custom tags."
  - url: https://statcounter.com/support/utm-campaign-tracking/
    quotes:
      - "The Traffic Sources report will list all of your campaigns and show you the number of sessions and the bounce rate for each."
      - "you'll also see the conversion rate and number of conversions for each campaign"
order: 2
---

Statcounter works with URLs, not events. If a success ends on its own page, a file or an outside site, you can measure it. A button that only changes the current page you cannot, unless you give the result its own address.

## Set a conversion goal

This needs Premium or higher.[^2] Open the project, choose **Pages** in the sidebar and click **Set Conversion Goal**. The goal can be:[^1]

- a confirmation page
- a file, such as a PDF price list
- an exit link, such as one to an outside booking engine

The Pages report then gains a **Conversion Rate** column: the share of people who got from each landing page to the goal. A column of zeros can mean the goal URL is not valid.[^1] The guide has no field for an order value or number, so revenue has to be measured somewhere else.

## Downloads and exit links

Clicks on files and on links to other sites are recorded without extra code. Files are under **Recent Activity → Download Activity**, and Statcounter recommends placing its code at the bottom of the page for this to work best.[^4] Exit links have their own report.[^5]

A link counts as a download by its extension. The list in the script covers pdf, zip, csv, doc, docx, xls, xlsx, ppt, mp3, mp4 and similar, but not pptx, epub, dmg or webp. A variable named `sc_download_type` replaces the list.[^3] It is not documented, so use it at your own risk.

The file must also sit on your own domain, and its address must end in the extension.[^3] In our test on 2026-12-22 with the current script, `/f.pdf` was sent as a download, the same file on another domain was sent as an exit link, and `/f.pdf?x=1` was not sent at all. Clicks on `mailto:` links went out as exit links too.

## Custom tags

A tag is a name and value attached to a page view, for example the kind of member who is viewing. Put this above the Statcounter code:[^6]

```js
var _statcounter = _statcounter || [];
_statcounter.push({"tags": {"userType": "member", "category": "media"}});
```

The documented limits are five tags a page and 30 characters for each name and value.[^6] The current script is looser and lets through ten tags of up to 300 characters,[^3] but we do not know what the reports do with the excess, so stay inside the documented limits.

Two traps, both visible in the script:[^3]

- If you pass more than ten tags, or one that is empty, too long or contains HTML, **all** tags for that view are dropped, with no message. In our test, eleven tags sent none.
- Only one `push` counts for each view. Before the script loads the first one wins, and after that the latest one does. Put every tag in one call.

In a single-page app, tags are cleared after each view, so push them again before each [`record_pageview`](doc:statcounter/setup/install#single-page-apps).

Do not follow Statcounter's own example, which tags a page with the visitor's user name. Its GDPR page says personal data is no longer allowed in tags.[^7]

## Campaigns

Links with `utm_` parameters appear by campaign in the **Traffic Sources** report, with sessions and bounce rate, plus conversions if you set a goal.[^8] The pricing page lists UTM tracking and the Google Ads integration under Premium Plus, not Premium.[^2]
