---
title: "Name, address and phone consistency"
group: "Local"
order: 3
summary: "How much matching business details matter for local rankings, which listings to fix first, and how to mark the details up on your site."
status: proven
checked: 2026-12-22
sources:
  - url: https://whitespark.ca/local-search-ranking-factors/
    quotes:
      - "None of the experts have special access to the internal workings of Google’s local search algorithm."
      - "15 HTML NAP Matching GBP NAP"
      - "28 Consistency of Citations on Primary Search Engines (Google Maps, Bing Maps, Apple Maps)"
      - "63 Consistency of Citations on Key Sites (Yellowpages, Yelp, D&B, CityGrid)"
      - "85 Consistency of Citations on Data Aggregators (Infogroup, Localeze, Foursquare/Factual)"
      - "123 Consistency of Citations on Other Citation Sources"
      - "3 of the top 5 AI Search visibility factors are citation factors"
      - "citation building and cleanup services"
      - "118 NAP in Schema/JSON-LD on GBP Landing Page URL"
  - url: https://whitespark.ca/guides/ultimate-guide-to-recovering-from-gbp-suspension/
    quotes:
      - "the number then no longer matches what is published on the company’s website or its listings on other platforms"
  - url: https://whitespark.ca/blog/google-my-business-duplicates/
    quotes:
      - "Some GMB listings are created automatically as Google detects unintended variations in business information"
  - url: https://developers.google.com/search/docs/appearance/structured-data/local-business
    quotes:
      - "Define each local business location as a LocalBusiness type."
      - "Be sure to include the country code and area code in the phone number."
      - "Use the most specific LocalBusiness sub-type possible"
      - "This property is only recommended for sites that capture reviews about other local businesses"
  - url: https://developers.google.com/my-business/reference/businessinformation/rest/v1/accounts.locations
    quotes:
      - "The different phone numbers that customers can use to get in touch with the business."
      - "Up to two phone numbers (mobile or landline, no fax) at which your business can be called, in addition to your primary phone number."
      - "as used consistently on your storefront, website, and stationery"
  - url: https://developers.google.com/search/docs/appearance/establish-business-details
    quotes:
      - "If you have waited at least one week since your marked-up page was last crawled by Google"
  - url: https://www.semrush.com/blog/merge-google-business-profiles
    quotes:
      - "can interfere with the merge"
---

Your name, address and phone number (NAP) should be right wherever customers look. Above all, your website and your Google Business Profile should agree. Beyond the main platforms, the ranking benefit gets small quickly.

The reason to care is first a practical one. A wrong number loses calls, and an old address sends people to a locked door.

## How much it affects ranking

Google publishes no such factor. In Whitespark's 2026 survey, specialists scored how much each item matters for map results. They have no inside knowledge, and Whitespark sells listing cleanup, so read the ranks as informed opinion:[^1]

| Where the details should match | Rank among map factors |
|---|---|
| Your website and your Google profile | 15 |
| Google, Bing and Apple maps | 28 |
| Large directories such as Yelp and Yellow Pages | 63 |
| Data suppliers such as Foursquare | 85 |
| All other listings | 123 |

So do not pay to correct 50 minor directories in the hope of better rankings. The survey gives listings more weight for visibility in AI search, where three of the top five factors concern them.[^1]

We found no evidence that "Street" against "St." costs rankings. Semrush says such a difference can get in the way when you [merge duplicate profiles](doc:concepts/seo/google-my-business-issues#merge-or-remove-a-duplicate),[^7] so copy the address exactly for that. Elsewhere, fix facts that are wrong before spelling variants.

Mismatches do cause two known problems. Whitespark reports that editing the phone number on a Google profile can lead to suspension when the website still shows the old one.[^2] It also says that Google sometimes creates a second profile by itself after finding variations of a business's details.[^3]

## Fix listings in this order

1. Write down one version of the name, address and main number. The name is the one on your sign and stationery, which is also Google's rule for profiles.[^5]
2. Correct your own website: footer, contact page and markup.
3. Correct Google, then Bing and Apple.
4. Correct the directories that appear when you search for your own name and phone number. Customers see those.
5. Search for your old number and old address, and update or close what turns up.

That order is for cleaning up old errors. When you move or change numbers, start with the website and end with the Google profile. [Google Business Profile problems](doc:concepts/seo/google-my-business-issues#edit-without-setting-off-a-check) explains why.

Call tracking numbers need not break this. A Google profile can hold more than one number,[^5] so the permanent line can stay listed next to a tracking one. On your website, keep the permanent number in the HTML if a script swaps it for visitors.

## Mark up the details on your own site

`LocalBusiness` markup states the same facts in a form that machines read. The survey ranks it low for map results, at 118.[^1] Google wants one `LocalBusiness` for each location, the most specific subtype that fits, and a phone number with country and area code.[^4]

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Example Dental",
  "url": "https://www.example.com/portland",
  "telephone": "+1-503-555-0100",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "100 Example Street, Suite 2",
    "addressLocality": "Portland",
    "addressRegion": "OR",
    "postalCode": "97201",
    "addressCountry": "US"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
    "opens": "08:00",
    "closes": "17:00"
  }
}
</script>
```

Leave out ratings. Google recommends them here only for sites that review other businesses.[^4] If a Google knowledge panel still shows old details a week after Google last crawled the corrected page, use the Feedback link on the panel.[^6]
