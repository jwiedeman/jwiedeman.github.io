---
title: Criteo
summary: An ad-tech company whose best-known product shows shoppers ads for the products they viewed on your site; it depends on the Criteo OneTag on every page and a product catalog.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.criteo.com/kb/guide/en/introduction-to-the-criteo-onetag-8fjCDwCENw.md
    quotes:
      - "if a user views a pair of shoes but doesn’t buy them, Criteo can remember that and later show them an ad with that same product — or similar ones — on other websites or apps."
      - "Without it, Criteo cannot track user behavior"
      - "it is our clients and publisher partners' responsibility to collect valid consent of their users prior to any Criteo tags being fired."
      - "does not automatically collect user consent"
  - url: https://www.sec.gov/Archives/edgar/data/1576427/000157642726000014/crto-20251231.htm
    quotes:
      - "We report results across two operating and reportable segments: Performance Media and Retail Media."
      - "Commerce Growth (managed-service) and GO (self-service) solutions."
      - "Retail Media enables retailers to generate high-margin advertising revenue from brands and agencies"
  - url: https://help.criteo.com/kb/guide/en/about-product-catalog-HuVC8b4c4e.md
    quotes:
      - "It includes essential details like product IDs, names, descriptions, prices, images, and other key attributes."
      - "to power your dynamic retargeting campaigns"
      - "If you already have a Google or Facebook product feed, you can reuse the same file"
  - url: https://help.criteo.com/kb/guide/en/about-attribution-models-for-custom-reports-Vt7gYo86wi.md
    quotes:
      - "The default attribution model at Criteo is Post-click 30 days."
      - "A sale is attributed to your campaign when a user views your ad"
  - url: https://help.criteo.com/kb/guide/en/how-to-troubleshoot-criteo-onetag-errors-JA9r8CLYjC.md
    quotes:
      - "The quality represents Criteo's ability to correlate the product information passed through the events with the information provided in your product catalog."
      - "The quality is calculated from the percentage of the last events that had product IDs match your product catalog."
      - "If the quality falls below 60%, it will impact the performance of your campaign."
  - url: https://help.criteo.com/kb/guide/en/new-conversion-events-P8his1OiOc.md
    quotes:
      - "**February 2026**"
      - "Only custom campaigns are eligible (GO! campaigns are not supported)"
      - "Best for non‑ecommerce businesses where conversions happen outside the site"
  - url: https://help.criteo.com/kb/guide/en/frequently-asked-questions-qdwdlz6fCf.md
    quotes:
      - "Are you seeing less than five on-site conversions per day? Consider changing your objective to Visits"
  - url: https://help.criteo.com/kb/guide/en/billing-and-payments-QhkXi1zTm3.md
    quotes:
      - "This billing method is automatically applied when you spend less than $10,000 USD in a month"
      - "invoicing will occur when you reach a spend threshold"
      - "Any remaining balance will be charged at the end of each month."
      - "only if you spend more than $10,000 monthly, or if you are billed in a country in which we do not offer credit card or SEPA"
  - url: https://help.criteo.com/kb/guide/en/social-ads-85x9ykexKy.md
    quotes:
      - "Meta inventory (including both Facebook and Instagram)"
      - "TikTok can be activated for GO campaigns that use video creatives."
---

Someone who looks at a pair of shoes on your site can later see those shoes, or similar ones, in a Criteo ad on another website or app.[^1] Advertisers run this in Criteo's web platform, Commerce Growth, which also has a self-service campaign type called GO.[^2] Social placements are Facebook, Instagram and, for GO campaigns with video ads, TikTok.[^9]

Criteo's other business, retail media, sells ads on retailers' own sites.[^2] This book covers the advertiser side.

## How it works

1. You supply a **product catalog**: IDs, names, prices, images. A feed already made for Google or Facebook can be reused.[^3]
2. You install the **Criteo OneTag** on your site. Without it Criteo cannot see what visitors do.[^1]
3. Criteo matches the product IDs in the tag to the catalog and fills its ads from there.[^5]
4. The sales tag on the order confirmation page measures results. By default Criteo credits a sale that follows a click within 30 days.[^4]

The tag and the catalog have to agree. Criteo says campaign performance suffers once fewer than 60% of recent events carry a product ID that is in the catalog.[^5]

## When it does not fit

- **You sell nothing from a catalog.** Dynamic retargeting is built from catalog data.[^3] Since February 2026, Conversion Events let you aim campaigns at leads and sign-ups instead of sales, but only in custom campaigns, not in GO.[^6]
- **You have few sales.** Below five conversions a day, Criteo itself suggests optimizing for visits instead, or running acquisition ads first.[^7]
- **You cannot get consent where it is required.** Criteo's terms make that your job, and its e-commerce plugins do not do it for you.[^1] See [consent](doc:criteo/setup/consent).
- **You will only accept click-based measurement.** Criteo also offers models that credit a sale after someone merely saw an ad.[^4] Agree on [an attribution model](doc:criteo/use/attribution) before comparing it with other channels.

## What it costs

We found no published price list or minimum spend. What Criteo does publish is how it bills. Under $10,000 a month, in countries where it takes cards or SEPA, it charges you each time spending reaches a set threshold, and takes the rest at the end of the month. Above that amount, or in other countries, it sends a monthly invoice.[^8]

## Ways to send data

| Method | Use it for |
|---|---|
| [OneTag](doc:criteo/setup/install) by plugin, tag manager or code | Page views, product views, baskets and sales on a website |
| [Server-side](doc:criteo/setup/server-side) through Google Tag Manager | Forwarding web events from a server container |
| [Offline sales](doc:criteo/setup/server-side#offline-sales) by feed or API | Store and call-center sales |
