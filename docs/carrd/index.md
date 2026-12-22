---
title: Carrd
summary: A low-cost hosted builder for one-page websites, with everything on one address and paid plans billed by the year.
status: proven
checked: 2026-12-22
sources:
  - url: https://carrd.com/docs/general/about
    quotes:
      - "Carrd is a free service for building fully responsive one-page sites for pretty much anything."
      - "It began life as a small side project by AJ (@ajlkn)"
  - url: https://themakingof.carrd.co
    quotes:
      - "So on March 7, 2016, I excitedly launched Carrd via Twitter"
      - "Make every site a simple \"stack\" of elements."
  - url: https://carrd.com/docs/building/using-sections
    quotes:
      - "to simulate the effect of having multiple pages on a one-page site"
  - url: https://carrd.com/docs/pro/plans
    quotes:
      - "At just $9 / year"
      - "Build and publish up to 3 sites from a single account."
      - "At $19 / year, this is by far the most popular Pro plan"
      - "Build and publish up to 10 sites from a single account."
      - "At $49 / year, this plan is built for power users"
      - "Build and publish up to 25 sites from a single account."
      - "Publish sites without the \"Made with Carrd\" branding."
      - "Share access to your sites with other Carrd users."
      - "Embed third-party widgets from Stripe, PayPal, Gumroad, Typeform, and Facebook."
      - "Modify advanced element settings like attributes, custom styles, and JS events."
      - "Restrict access to a site using a password."
      - "publish sites to any custom domains you own"
      - "Preserve your existing links by redirecting them to sections or external URLs."
  - url: https://carrd.com/docs/account/understanding-site-slots
    quotes:
      - "Basic 3 site slots"
      - "Published sites, drafts, templates, and archived sites all occupy slots"
      - "Pro Lite 25 25 site slots"
      - "Pro Standard 1000 1000 site slots"
      - "Pro Plus 1000 1000 site slots"
  - url: https://carrd.com/docs/building/troubleshooting
    quotes:
      - "you're currently limited to 50 elements per site"
  - url: https://developers.google.com/search/docs/crawling-indexing/url-structure
    quotes:
      - "Google Search generally doesn't support URL fragments"
  - url: https://carrd.com/docs/sites/downloading
    quotes:
      - "Requires Pro Plus or higher"
      - "elements requiring the Carrd platform to operate (most notably form elements) will, while visibly present, not be functional in this download"
      - "The downloaded version of a site cannot be uploaded back to the Carrd platform."
  - url: https://carrd.com/docs/pro/trial
    quotes:
      - "free for a full 7 days"
      - "No payment or credit card information required"
      - "test drive a subset of its features"
  - url: https://carrd.com/docs/building/overview
    quotes:
      - "two base elements found on every Carrd site"
      - "Where all of the site's other elements live."
  - url: https://carrd.com/docs/building/organizing-elements-into-columns
    quotes:
      - "To organize elements into two, three, four, or even five responsive columns"
---

Carrd builds one-page sites: profiles, landing pages, link lists and signup pages. It began as a side project by one developer, AJ,[^1] who launched it on March 7, 2016.[^2]

## How it works

Every site has a Background and a Page that holds all the other elements.[^10] They stack from top to bottom,[^2] and a Container can split a row into two to five columns.[^11] Sections can imitate separate pages,[^3] but they share one address and differ only in the part after the `#`. That single fact explains most of what is unusual about Carrd: how [scripts and page views behave](doc:carrd/setup/add-scripts), and what search engines see.

## Plans

Prices are per year.[^4] The free plan is called Basic. It allows three sites[^5] of up to 50 elements each.[^6]

| Plan | Price | Sites | Main additions |
|---|---|---|---|
| Pro Lite | $9 | 3 | No Carrd branding, no element limit, video uploads, sharing with other users |
| Pro Standard | $19 | 10 | Custom domains, forms, widgets, embeds, analytics |
| Pro Plus | $49 | 25 | Custom forms, element events, redirects, password protection, source download |

Pro Standard is the lowest plan that suits a business site. Larger versions hold more sites: up to 25 on Pro Lite, and up to 1,000 on Pro Standard and Pro Plus. Drafts, templates and archived sites use up the allowance too.[^5]

A seven-day trial needs no card.[^9] It covers only some Pro features, taken from several plans, so check that the plan you buy has the one you tried.

## When to choose something else

- **You need several pages in search results.** Google generally ignores what follows the `#`,[^7] so sections cannot rank separately.
- **You want a blog, a product catalog or a cart.** With everything on one address, no post or product gets a URL that search engines treat as its own page.
- **You expect to outgrow it.** Pro Plus can download the HTML, CSS and JavaScript, but forms stop working in the copy, and the copy cannot be uploaded to Carrd again.[^8]
