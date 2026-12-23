---
title: "Product markup"
group: "Structured data"
order: 3
summary: "Which Product properties Google needs for product snippets and merchant listings, and the mistakes that keep prices out of results."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/structured-data/product
    quotes:
      - "for merchant listings means that your product pages can also be eligible for product snippets"
      - "For product pages where people can't directly purchase the product."
      - "For pages where customers can purchase products from you."
      - "product snippets may use pricing data from your merchant feed if it's not present in the structured data on the page"
      - "Price drops are computed by Google by observing price changes for the product over time."
      - "This markup has more options for specifying detailed product information, like apparel sizing"
  - url: https://developers.google.com/search/docs/appearance/structured-data/product-snippet
    quotes:
      - "Product snippets require either review or aggregateRating or offers"
      - "Here's an example of how to specify that a product is available without payment"
      - "may report a warning if you provide offers without review or aggregateRating"
      - "To be eligible for the price drop enhancement, use Offer"
      - "Only editorial product review pages are eligible for the pros and cons appearance"
  - url: https://developers.google.com/search/docs/appearance/structured-data/merchant-listing
    quotes:
      - "Product snippets accept an Offer or AggregateOffer but merchant listings require an Offer"
      - "We recommend you provide a global return policy for your business under Organization markup instead"
      - "Unlike product snippets, merchant listing experiences require a price greater than zero."
      - "not pages with links to other sites that sell the product"
      - "Your listing may not display if the priceValidUntil property indicates a past date."
      - "have a distinct URL per currency"
      - "The URL of a product photo."
      - "Product rich results only support pages that focus on a single product"
      - "Product structured data in the initial HTML for best results"
      - "Google will use the price provided through the offers.price property and ignore the offers.priceSpecification"
      - "isn't supported automatically as a subtype of Product"
      - "we don't support the URL form for GTINs"
      - "priceCurrency is required if price is specified"
      - "Google may attempt to verify merchant listing product data before showing the information"
---

Google has two sets of requirements for `Product` markup, and which one applies depends on whether people can buy on the page.[^1]

| | Product snippet | Merchant listing |
|---|---|---|
| For | Pages where the product is not sold, such as reviews and comparisons[^1] | Pages where the customer buys from you[^1] |
| Required | `name`, plus one of `review`, `aggregateRating` or `offers`[^2] | `name`, `image` and `offers` with `price` and `priceCurrency`[^3] |
| Kind of offer | `Offer` or `AggregateOffer`[^3] | `Offer` only, since you must be the seller[^3] |
| Price | May be zero[^2] | Must be above zero[^3] |
| Special feature | Pros and cons, for editorial reviews only[^2] | Shipping, returns, sizes and other shopping details[^1] |

A shop that meets the second set can appear in both.[^1] An affiliate page that links to other sellers cannot get merchant listings, whatever its markup says.[^3]

## A sample that covers a shop page

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Trail Runner 2",
  "image": ["https://www.example.com/images/trail-runner-2.jpg"],
  "description": "Trail running shoe with a 6 mm drop.",
  "sku": "TR2-BLK-42",
  "brand": { "@type": "Brand", "name": "Example Shoes" },
  "offers": {
    "@type": "Offer",
    "url": "https://www.example.com/shoes/trail-runner-2",
    "price": 129.00,
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
```

Add `gtin` when the product has a barcode number, as digits and not as a URL.[^3] Add `aggregateRating` only if shoppers can see the ratings on the page; [review markup](doc:concepts/seo/review-snippet-validation) has those rules. Return terms that apply to the whole shop belong under `Organization`, with a policy on the product only where it differs.[^3]

## Mistakes that keep prices out of results

- **An old `priceValidUntil`.** Once the date passes, the listing may stop showing.[^3] Templates that hard-code the end of the year fail every January. Leave the property out unless the price really ends.
- **Markup on category pages.** Rich results only support pages about one product or its variants.[^3]
- **One URL for several currencies.** Google wants a separate URL for each.[^3] A page that switches currency by visitor location may show Googlebot only one of them.
- **Two prices that disagree.** If `price` and `priceSpecification` both state the current price, Google uses `price` and ignores the other.[^3]
- **Markup added by JavaScript.** Google recommends the initial HTML for products,[^3] and [explains the crawling cost](doc:concepts/seo/structured-data#add-it-as-json-ld) of doing otherwise.
- **`Car` on its own.** It is not treated as a product. Use both types: `["Product", "Car"]`.[^3]

A price range written as `AggregateOffer` also rules out the price drop label, which needs a plain `Offer`.[^2] Google works that label out from prices it has seen over time, so you cannot set it yourself.[^1]

## Read the test results correctly

The Rich Results Test may warn about a missing `review` or `aggregateRating` when you supply only `offers`. One of the three is enough.[^2] Never invent a rating to clear the warning.

If the price in results differs from your markup, look at your Merchant Center feed. Google combines both sources, and a snippet can take its price from the feed when the page has none.[^1] It may also check your data before showing it,[^3] so the page, the markup and the feed need to come from the same record.
