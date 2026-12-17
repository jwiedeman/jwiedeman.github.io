---
title: "Product markup"
group: "Structured data"
order: 3
summary: Build and test Product JSON-LD structured data with correct pricing, availability, reviews, and merchant returns to qualify for product-rich snippets.
status: imported
---

## The Impact of Product Rich Results

Product structured data enables Google to display prices, availability, review ratings, and shipping information directly in search results. For ecommerce sites, this transforms a plain blue link into a visually rich listing that drives qualified buyer traffic. Google reports that product rich results increase click-through rates by 20-35% compared to standard snippets.

Product markup also feeds into Google Shopping's free product listings, Google Merchant Center integration, and the Google Shopping tab results.

## Complete Product JSON-LD Example

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Wireless Noise-Canceling Headphones Pro X3",
  "image": [
    "https://example.com/photos/headphones-front.jpg",
    "https://example.com/photos/headphones-side.jpg"
  ],
  "description": "Premium wireless headphones with 40dB active noise cancellation, 30-hour battery, and multipoint Bluetooth 5.3 connectivity.",
  "sku": "HDP-X3-BLK",
  "gtin13": "0012345678905",
  "brand": {
    "@type": "Brand",
    "name": "AudioTech"
  },
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/products/headphones-pro-x3",
    "priceCurrency": "USD",
    "price": "249.99",
    "priceValidUntil": "2026-12-31",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "seller": {
      "@type": "Organization",
      "name": "Example Electronics"
    },
    "shippingDetails": {
      "@type": "OfferShippingDetails",
      "shippingRate": {
        "@type": "MonetaryAmount",
        "value": "0.00",
        "currency": "USD"
      },
      "deliveryTime": {
        "@type": "ShippingDeliveryTime",
        "handlingTime": {
          "@type": "QuantitativeValue",
          "minValue": 0,
          "maxValue": 1,
          "unitCode": "DAY"
        },
        "transitTime": {
          "@type": "QuantitativeValue",
          "minValue": 3,
          "maxValue": 7,
          "unitCode": "DAY"
        }
      }
    },
    "hasMerchantReturnPolicy": {
      "@type": "MerchantReturnPolicy",
      "applicableCountry": "US",
      "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
      "merchantReturnDays": 30,
      "returnMethod": "https://schema.org/ReturnByMail",
      "returnFees": "https://schema.org/FreeReturn"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.6",
    "reviewCount": "1,247"
  }
}
```

## Required Properties for Rich Results

**Absolute minimum**: `name`, `image`, `offers` (with `price` and `priceCurrency`), and either `review` or `aggregateRating`

**For enhanced product snippets**: Add `brand`, `sku` or `gtin`, `availability`, `shippingDetails`, and `hasMerchantReturnPolicy`

Google increasingly favors listings that include shipping and return policy markup. Sites providing this data receive the "Free shipping" and "Free returns" badges in search results.

## Availability Values

Use the correct schema.org enumeration values:

| Status | Value |
|---|---|
| In stock | `https://schema.org/InStock` |
| Out of stock | `https://schema.org/OutOfStock` |
| Pre-order | `https://schema.org/PreOrder` |
| Backordered | `https://schema.org/BackOrder` |
| Limited availability | `https://schema.org/LimitedAvailability` |
| Discontinued | `https://schema.org/Discontinued` |

Keep availability values synchronized with your actual inventory status. Mismatches violate Google's structured data guidelines and can result in manual actions.

## Common Validation Errors

- **Price as string with currency symbol**: Use `"price": "249.99"` and separate `"priceCurrency": "USD"`. Do not use `"price": "$249.99"`.
- **Missing priceValidUntil**: Without this, Google may not display the price if it cannot determine if the data is current.
- **Incorrect availability URL**: Must use the full `https://schema.org/` prefix.
- **Review data without actual reviews**: Self-reviewed products or fabricated ratings will trigger a manual action.
- **Mismatched on-page data**: The price, name, and availability in your schema must match what is displayed on the page.

## Testing Workflow

1. Validate markup using Google's Rich Results Test
2. Deploy to a staging URL and test again with the URL Inspection tool in GSC
3. After production deployment, monitor the Products enhancement report in GSC
4. Check the Performance report filtered by "Product snippets" to track impressions and CTR
5. Re-validate after any template or pricing logic changes
