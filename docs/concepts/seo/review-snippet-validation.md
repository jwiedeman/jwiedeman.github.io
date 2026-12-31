---
title: "Review markup"
group: "Structured data"
order: 4
summary: "When review stars can appear in Google results, how to write and test the markup, why reviews of your own business never qualify, and the rules on fake and paid reviews."
status: proven
checked: 2026-12-30
sources:
  - url: https://developers.google.com/search/docs/appearance/structured-data/review-snippet
    quotes:
      - "not blocked by a robots.txt file, the noindex tag, or login requirements"
      - "we may show a rich snippet that includes stars"
      - "use the URL Inspection tool to test how Google sees the page"
      - "may take several days after publishing a page for Google to find and crawl it"
      - "the Rich Results Test won't be able to"
      - "structured data are ineligible for star review feature"
      - "embedded third-party widget (for example, Google Business reviews or Facebook reviews widget)"
      - "sites that capture reviews about other local businesses; see the guidelines about self-serving reviews"
      - "Specifies the number of people who provided a review with or without an accompanying rating."
      - "Don't aggregate reviews or ratings from other websites."
      - "Provide review information about a specific item, not about a category or a list of items."
      - "Don't include fake or undisclosed incentivized reviews on your page or in your structured"
      - "If you include multiple individual reviews, also include an aggregate rating of the individual reviews."
      - "For decimal numbers, use a dot instead of a comma to specify the value"
      - "ratingCount or reviewCount is required."
      - "This field must be shorter than 100 characters."
      - "users should be able to see that aggregate rating on the page"
      - "then Google may take manual action against it"
  - url: https://developers.google.com/search/blog/2019/09/making-review-rich-results-more-helpful
    quotes:
      - "You won't get a manual action just for this."
      - "It applies to Review and AggregateRating."
      - "Reviews are allowed and displayed for other schema types listed in the documentation."
  - url: https://developers.google.com/search/updates
    quotes:
      - "Added a new guideline to the review snippet documentation about fake and undisclosed incentivized reviews."
      - "should avoid using multiple ways of indicating what's being reviewed"
  - url: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465
    quotes:
      - "the writing or creation of consumer reviews expressing a particular sentiment, whether positive or negative"
      - "§ 465.2 Fake or false consumer reviews, consumer testimonials, or celebrity testimonials."
      - "§ 465.7 Review suppression."
  - url: https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers
    quotes:
      - "went into effect on October 21, 2024"
      - "The rule authorizes courts to impose civil penalties for knowing violations"
      - "But remember that failing to disclose incentives could be a violation of the FTC Act."
---

Review markup is structured data (`Review` or `AggregateRating`) that lets Google show stars under a search result. It works for reviews of a book, course, event, movie, product, recipe, software app and a few other types. Reviews of a local business or an organization count only on a site that reviews other companies.[^1]

## Stars for your own business will not show

If a business controls the page that carries reviews about itself, its `LocalBusiness` or `Organization` markup cannot earn stars. An embedded widget of Google or Facebook reviews counts the same way.[^1] The rule dates from 2019 and covers both `Review` and `AggregateRating`. Leaving the markup in place does not by itself lead to a manual action; Google just ignores it.[^2]

Reviews of the products you sell are a different case. The restriction applies to those two types, and other supported types still show.[^2] So a shop can mark up customer reviews on a product page, but not a "4.9 stars from 300 clients" line about the shop on its home page. Plugins that add a site-wide rating are selling something that does not work.

## Write the rating

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Standing Desk Pro",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": 4.7,
    "ratingCount": 2341,
    "reviewCount": 892
  },
  "review": {
    "@type": "Review",
    "author": { "@type": "Person", "name": "Sarah M." },
    "datePublished": "2026-02-15",
    "reviewRating": { "@type": "Rating", "ratingValue": 5 },
    "reviewBody": "Quiet motor, and the presets work."
  }
}
</script>
```

This passes the review rules. The [product requirements](doc:concepts/seo/product-schema-validation) are separate. What Google checks:[^1]

- An aggregate needs `ratingValue`, and `ratingCount` or `reviewCount`. The first counts ratings, the second counts people who left a review, with or without a rating.
- Decimals use a dot. `4,7` is wrong even on a site that displays a comma.
- The scale is assumed to be 1 to 5. Set `bestRating` and `worstRating` for any other.
- The `author` must be a valid name of under 100 characters.
- If you mark up several single reviews, include the aggregate as well.

State the reviewed item once. Either nest the review inside the product, as above, or use `itemReviewed`. Google asks sites not to do both.[^3]

## Test the markup

1. Paste the page's address or code into the [Rich Results Test](https://search.google.com/test/rich-results) and fix the critical errors.[^1]
2. Publish a few pages, then run one through the URL Inspection tool in Search Console to see what Google sees. The page must not be blocked by robots.txt, a `noindex` or a login.[^1]
3. Wait. Google may take several days to find and crawl the page.[^1]
4. Watch the rich result report in Search Console, above all after a template change.[^1]

A pass covers syntax only. The test cannot tell that a rating is about your own business, is missing from the visible page or is fake, so check the rules below by hand.

## What costs you the stars

Breaking these rules can bring a manual action:[^1]

- The rating must be visible on the page that carries the markup.
- It must be about one specific item. A "best laptops" list or a category page does not qualify.
- Do not add in reviews or ratings from other websites.
- Fake reviews are banned, and so are reviews written for money, discounts or free goods unless that is clearly disclosed. Google added this wording in July 2026.[^3]

## The law behind it in the United States

The FTC's review rule, 16 CFR Part 465, has applied since October 21, 2024, and courts can impose civil penalties for knowing violations.[^5] It bans fake reviews (§ 465.2), paying for reviews of a particular sentiment (§ 465.4) and hiding negative reviews while presenting the rest as most or all of those received (§ 465.7).[^4] Rewarding honest reviews is not banned by the rule, but failing to disclose the reward could break the FTC Act.[^5] Google is stricter about reviews on your Business Profile: it [bans incentives altogether](doc:concepts/seo/local-seo-gmb-optimization#ask-for-reviews-without-breaking-rules).
