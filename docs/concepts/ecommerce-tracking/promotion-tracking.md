---
title: "Internal promotions"
group: "Browsing"
order: 3
summary: "How to measure banners on your own site, and how coupons and discounts differ from them in the data."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
    quotes:
      - "Ecommerce includes support for measuring impressions and clicks of internal promotions, such as banners displayed to promote a sale."
      - "Promotion impressions are typically measured with the initial screen view"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "If the items array is not included, then some reports, such as the Promotions report, and metrics won't include this promotion event."
      - "Item-level parameters always take precedence over event-level parameters."
      - "Event-level and item-level coupon parameters are independent."
      - "The name of the promotional creative slot associated with the event."
      - "coupon string No SUMMER_FUN The coupon name/code associated with the event."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "The number of users who selected a promotion(s) divided by the number of users who viewed the same promotion(s)."
      - "Code for the order-level coupon."
      - "The monetary value of item discounts in eCommerce events."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/apply-discount
    quotes:
      - "If a coupon applies a discount to the entire order (event-level), you should allocate that discount across the items in the event"
      - "Set the price to the unit price minus the allocated unit discount"
      - "It doesn't automatically subtract the discount from the price."
---

An internal promotion is a banner, tile or pop-up on your own site that pushes a sale or product.[^1] GA4 has a pair of events for it: `view_promotion` and `select_promotion`. Coupons and price cuts are a separate matter, recorded on the products and the order. A banner can be clicked by people who never use the code, and a code can be used by people who never saw the banner.

Do not measure banners by putting `utm_` tags on links inside your own site. [Campaign tags](doc:google-analytics/use/campaign-links) are for links from elsewhere. On internal links they give your own banner credit for a visitor that something else brought.

## Send the view and the click

```javascript
const promo = {
  promotion_id: 'spring-2027',
  promotion_name: 'Spring sale',
  creative_name: 'hero-green',
  creative_slot: 'home-hero',
  items: [{ item_id: 'TOTE-01', item_name: 'Canvas tote' }]
};

dataLayer.push({ ecommerce: null });
dataLayer.push({ event: 'view_promotion', ecommerce: promo });

document.querySelector('#hero a').addEventListener('click', () => {
  dataLayer.push({ ecommerce: null });
  dataLayer.push({ event: 'select_promotion', ecommerce: promo });
});
```

**Do not leave out `items`.** A click sent without them is missing from GA4's Promotions report and some metrics.[^2] For a banner that promotes a whole category, list a few of its main products, or one stand-in item with a stable ID. Whichever you choose, send the same items with the view and the click.

Keep the four fields for four different things: which campaign (`promotion_id` and `promotion_name`), which artwork (`creative_name`) and which place on the page (`creative_slot`). The slot is what lets you ask whether the hero works better than the sidebar. If one event covers several banners, put the fields on each item, because values on an item take precedence over values on the event.[^2]

## Count views people had a chance to see

Google's guide suggests sending `view_promotion` with the first screen view.[^1] That suits a banner at the top. For one further down, or slide four of a carousel, send the event when it comes into view. The method is the same as for [product impressions](doc:concepts/ecommerce-tracking/product-impressions#count-products-as-they-come-into-view).

GA4's promotion click-through rate is users who clicked divided by users who viewed,[^3] so views nobody saw drag it down. A click rate also says nothing about extra sales: people who click a sale banner may have been going to buy anyway. To learn that, hide the banner from a random group in an [A/B test](doc:concepts/tracking/a-b-testing-setup).

## Record coupons at the level where they apply

GA4 has a `coupon` field on the event and another on each item, and the two are independent.[^2] Neither fills the other. A code for the whole order belongs on the event, where it feeds the **Order coupon** dimension.[^3] A code for one product belongs on that item.

Each field holds one text value.[^2] If your shop lets customers combine codes, pick a fixed order and separator, such as alphabetical with a `|`, so that the same pair does not show up as two.

## Split an order discount across the items

GA4 treats `price` and `discount` as unrelated numbers and does not subtract one from the other. Google says to spread an order discount over the items: lower each `price` by its share and put that share in `discount`, both per unit.[^4] For example, $10 off an order of one $60 item and one $40 item becomes:

| Item | `price` | `discount` |
|---|---|---|
| Was $60 | 54.00 | 6.00 |
| Was $40 | 36.00 | 4.00 |

The order's `value` is then 90.00. If you skip this, item revenue adds up to $100 while the order says $90. Automatic discounts with no code need the same treatment, or they are invisible: record them with an invented code such as `AUTO-10` if you want to report on them.
