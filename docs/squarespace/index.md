---
title: Squarespace
summary: A hosted website builder with templates, blogging and a built-in store. You design in the browser and Squarespace runs everything else.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.squarespace.com/hc/en-us/articles/205815928-Ways-to-add-custom-code-to-your-site
    quotes:
      - "Squarespace doesn’t support server-side code, including PHP, Ruby, Ruby on Rails, and SQL."
      - "The CSS editor is available on all plans."
      - "The Developer Platform is only available in version 7.0 on the Core, Plus, Advanced plans."
      - "All requests must originate from a server side application. We don’t support CORS requests."
  - url: https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection
    quotes:
      - "You can’t add custom code to checkout pages."
      - "Code injection is available in the Core, Plus, Advanced, and some legacy billing plans."
      - "Code injection won't appear on Index landing pages."
  - url: https://support.squarespace.com/hc/en-us/articles/115000253288-Ajax-loading-in-version-7-0
    quotes:
      - "Ajax is a feature in some version 7.0 templates. Although version 7.1 doesn't have Ajax loading"
      - "You can disable Ajax in site styles, with some exceptions"
  - url: https://support.squarespace.com/hc/en-us/articles/205815608-Connect-Google-Analytics-to-your-site
    quotes:
      - "We don't count internal traffic while you're logged in, and Google Analytics does."
      - "Squarespace analytics counts one visitor who views ten pages as ten separate visitors"
  - url: https://support.squarespace.com/hc/en-us/articles/206566687-Exporting-your-site
    quotes:
      - "You can't export your Squarespace site content as an .xml file and import it into another Squarespace site."
      - "Only one blog page exports."
      - "Other page types (including album pages, cover pages, index pages, info pages, calendar pages, portfolio pages, and store pages)"
      - "You can export your products as a .csv file"
      - "so the image links stop working after you cancel your Squarespace site"
      - "You can't export from a trial site."
  - url: https://support.squarespace.com/hc/en-us/articles/115005308187
    quotes:
      - "On version 7.1, a Version 7.1 label appears. On version 7.0, your template's name appears instead."
      - "Version 7.1 sites all share the same basic structure and style options, so there's no separate template to switch to."
  - url: https://support.squarespace.com/hc/en-us/articles/360038270572-Moving-from-Squarespace-version-7-0-to-version-7-1
    quotes:
      - "After updating your site, you can’t revert to version 7.0."
      - "Disabled pages won't appear and can't be accessed in the version 7.1 site."
      - "A limit of 10,000 per page and per site (vs. 200 per page on version 7.0)"
  - url: https://support.squarespace.com/hc/en-us/articles/206543817-Index-pages-in-version-7-0
    quotes:
      - "In version 7.1, you can use page sections for an effect similar to stacked index page layouts"
      - "Index pages are available in certain templates."
  - url: https://www.sec.gov/Archives/edgar/data/1496963/000110465921051251/tm213918-6_s1.htm
    quotes:
      - "In 2004, we launched publicly as a blogging service"
  - url: https://www.sec.gov/Archives/edgar/data/0001496963/000114036124043631/ny20030653x27_ex99-1.htm
    quotes:
      - "Squarespace is no longer listed on the New York Stock Exchange"
      - "NEW YORK, October 17, 2024 — Permira"
  - url: https://support.squarespace.com/hc/en-us/articles/206536797
    quotes:
      - "Every website plan is available on an annual or monthly billing cycle."
      - "Each site needs its own plan"
      - "2% commerce transaction fee"
      - "7% Digital Product fee"
      - "Higher plan tiers have less fees, more features"
  - url: https://support.squarespace.com/hc/en-us/articles/223738767-Fix-a-site-that-s-down-or-not-loading
    quotes:
      - "If you're using Squarespace 5, our legacy platform"
---

Squarespace hosts the site, the templates, the store and the checkout. Each site has its own plan, billed monthly or yearly.[^11] You cannot run code on the server.[^1]

It suits small businesses, portfolios and modest stores that want a finished design without a developer. Choose something else if you need server-side code, scripts inside checkout, or the freedom to move the site to another host.

It opened to the public in 2004 as a blogging service.[^9] Funds of the investment firm Permira bought the company in October 2024 and took it off the stock exchange.[^10]

## Two versions

Apart from those still on the old Squarespace 5 platform,[^12] sites are on version 7.0 or 7.1, and advice for one is often wrong for the other. To see which you have, scroll to the bottom of the **Pages** panel: it says "Version 7.1", or shows a template name if the site is on 7.0.[^6]

| | 7.0 | 7.1 |
|---|---|---|
| Templates | Families with different features | One shared structure; the design you pick only sets the first layout and styling[^6] |
| Page loads | Some templates load pages with Ajax | No Ajax loading[^3] |
| Index pages | In some templates.[^8] Injected code does not appear on their landing pages[^2] | None; page sections or portfolio pages do a similar job[^8] |
| Developer Platform (template files) | On Core, Plus and Advanced | No[^1] |
| Products | 200 per store page | 10,000 per page and per site[^7] |

Ajax loading exists only on 7.0, so a tag on 7.1 needs no special listener for page changes. On 7.0 you can usually [turn it off](doc:squarespace/setup/add-scripts#page-loads).[^3]

Moving from 7.0 to 7.1 is one-way.[^7] Pages that are disabled inside an index are not carried over, so enable them or move them out first.[^7]

## What you can and cannot change

- **Scripts:** site-wide, per page and on order pages, on [[fact:squarespace#code_plans]].[^2] See [add scripts and tags](doc:squarespace/setup/add-scripts).
- **CSS:** the CSS editor is on every plan.[^1]
- **Checkout:** no custom code.[^2]
- **Server-side code:** none. Squarespace does not accept cross-origin requests from browser code; they have to come from a server you run elsewhere.[^1]

The lowest plan, Basic, has no code injection.[^2] It adds a 2% fee to store sales and charges 7% on digital products.[^11]

## Getting your content out

The export is one XML file in WordPress format. It holds layout pages, text and images, and a single blog. Store, portfolio, index and calendar pages are left out, along with style settings and custom CSS. Products leave separately as a CSV file. The XML cannot be loaded into another Squarespace site, and a trial site cannot export at all.[^5]

Expect to rebuild the design if you leave. Check the images before you cancel: a self-hosted WordPress may import only links to the copies on Squarespace, and those stop working when the site is canceled.[^5]

## Built-in analytics

Squarespace Analytics leaves out your own visits while you are logged in. When a visitor does not accept analytics cookies it counts each page they open as a new visitor, so its totals can run well above [Google Analytics](doc:squarespace/with/google-analytics).[^4]
