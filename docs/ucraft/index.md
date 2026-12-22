---
title: Ucraft
summary: Hosted website builder from Armenia with an optional online store, which runs on Ecwid, and a white-label version for resellers.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.ucraft.com/about-company
    quotes:
      - "Bang2Joom, Joomla powerhouse, was established"
      - "already in 2014, Ucraft was officially launched"
      - "Back in June, 2016, Ucraft rolled out the White Label website builder"
      - "0047, Yerevan, Armenia"
  - url: https://static.ucraft.net/assets/js/ecommerce.js
    quotes:
      - "Ecwid.OnCartChanged.add"
      - "Ecwid.Cart.addProduct(product)"
      - "Ecwid.openPage('cart')"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/enable-publishing-and-caching-for-your-website
    quotes:
      - "yoursite.ucraft.site always shows the latest version of your website"
      - "If you want to reflect the changes you have made on your Custom Domain, click the Publish Button."
      - "Site Versioning is not available on the Free Website Plan."
  - url: https://www.ucraft.net/pricing
    quotes:
      - "Website $ 8 Paid monthly"
      - "Basic Shop $ 13 Paid monthly"
      - "Pro Shop $ 24 Paid monthly"
      - "Unlimited $ 75 Paid monthly"
      - "Website $ 6 Per month When paid annually"
      - "Basic Shop $ 10 Per month When paid annually"
      - "Pro Shop $ 21 Per month When paid annually"
      - "Unlimited $ 69 Per month When paid annually"
      - "Number of Products : 15 0% Transaction Fee Payment Methods : Stripe, Paypal"
      - "Number of Products : 1000 0% Transaction Fee"
      - "Number of Products : Unlimited 0% Transaction Fee"
      - "The Free Website plan displays Ucraft branded watermark."
      - "up to 15 pages when choosing the free plan"
      - "connecting a custom domain to your free website, removing the Ucraft watermark, and unlocking the SEO App"
      - "these features will become instantly available for just $4.99/month"
      - "Invite Team Members RSS Feed Membership Functionality 20+ Integrations eCommerce Number of Products : 15"
      - "Google & Custom Fonts Invite Team Members eCommerce Data management Basic Shop"
      - "PayGo 1 $ 39 Paid monthly"
      - "Free Website Free Create a multi-page website Get Started > Basic Connect Your Domain"
      - "Free Website Free Create a multi-page website Get Started > Basic Ucraft Branding Number of Pages : 15"
      - "Multilingual Website Password Protected Pages Embed HTML/CSS/JS Google & Custom Fonts Invite Team Members"
      - "Ucraft Branding Number of Pages : 15 SSL Security Bandwidth : Unlimited Google Analytics 24/7 Support Advanced Password Protected Pages eCommerce"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/sign-up-and-sign-in
    quotes:
      - "A single subscription refers to one website accordingly."
      - "Downgrading is not an option."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/how-to-fix-the-csrf-token-mismatch-error-message
    quotes:
      - "our intelligent eCommerce solution - Ucraft Next"
  - url: https://next.ucraft.com
    quotes:
      - "Ucraft is a user-friendly drag-and-drop website builder"
      - "Fast and secure websites hosted on Google Cloud."
  - url: https://support.ucraft.com/sitemap.xml
    quotes:
      - "<lastmod>2024-11-28</lastmod>"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/getting-started-with-paygo
    quotes:
      - "launch a white-labeled website builder business under their brand and domain name on a per-site basis"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/all-about-apps
    quotes:
      - "Take care of the site logistics with the Site Settings, connect a custom domain in the Domain App"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/ecommerce-elements
    quotes:
      - "Let's start with Products, the element that allows you to display all your products on your page."
      - "you can use our Single Product Element"
---

Ucraft is a drag-and-drop website builder with hosting included.[^7] It launched in 2014 and grew out of Bang2Joom, a Joomla template business. The company has an office in Yerevan, Armenia.[^1]

Settings are split into dashboard apps, such as Pages, Site Settings, Domain and Team.[^10] If a menu item seems to be missing, look for the app first, then for [your role](doc:ucraft/admin/roles).

## The store is Ecwid

Ucraft's store has its own name in the dashboard, the eCommerce App, but Ucraft's own store script calls Ecwid to open the cart and to put products in it.[^2] Ucraft's help center does not explain this in the articles we read. It is worth knowing, because Ecwid documents its side in more detail:

- [What the store sends to Google Analytics](doc:ecwid/with/google-analytics) and [to Meta](doc:ecwid/with/meta-ads)
- [Scripts that react to products and the cart](doc:ecwid/setup/add-scripts#views-change-without-a-page-load)

Do not carry over everything. Plan limits are Ucraft's own, and you show products with Ucraft's Products and Single Product elements[^11] instead of Ecwid's embed code. We have not tested which of Ecwid's product events still fire with those elements.

## Two addresses, two versions

With Site Versioning on, the `ucraft.site` address always shows the latest edits, and your own domain shows the last version you published.[^3] That makes the first a staging site. Versioning needs a paid plan.[^3] An unpublished version is also the first thing to check when [a change is not live](doc:ucraft/troubleshoot/common-problems#a-change-is-not-on-your-domain).

## Plans

| | Free | Website | Basic Shop | Pro Shop | Unlimited |
|---|---|---|---|---|---|
| Price per month, paid monthly[^4] | $0 | $8 | $13 | $24 | $75 |
| Price per month, paid yearly | $0 | $6 | $10 | $21 | $69 |
| Products | None listed | None listed | 15 | 1,000 | Unlimited |

The free plan allows 15 pages and shows a Ucraft watermark. Custom code, several languages and team members start with the Website plan. Member accounts are listed from Basic Shop upward.[^4]

The Essentials plan is easy to miss, because it sits below the table on the price page. For $4.99 a month it connects a custom domain to a free site, removes the watermark and unlocks the SEO app. So do not count on the free plan alone for your own domain, although the monthly price list shows it there. The yearly list does not.[^4]

Each subscription covers one website, and you cannot move to a lower plan,[^5] so start low.

## Resellers

Ucraft has sold a white-label version since June 2016.[^1] There is also PAYGO, where you run the builder under your own brand and pay per site,[^9] on top of a monthly fee that starts at $39.[^4] On a reseller's platform the prices and plan names are the reseller's, so the table above does not apply.

## When to choose something else

- **You depend on current documentation.** The newest date in the help center's sitemap is November 28, 2024.[^8]
- **You were sold Ucraft Next.** A help article still recommends this separate store product,[^6] but `next.ucraft.com` now opens the home page of the ordinary builder.[^7] We found no documentation for it. Ask Ucraft what is still supported before you build on it.
- **You mainly need a shop.** You can use Ecwid without Ucraft, on a site builder of your choice.
