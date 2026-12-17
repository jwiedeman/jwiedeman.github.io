---
title: Track conversion events
summary: Call spdt() with lead, signup, product, addtocart, checkout, purchase or a custom event on the page where the action happens, with value and currency for revenue and event_id when the server sends the same event.
status: reviewed
checked: 2026-12-16
sources:
  - https://adshelp.spotify.com/s/article/about-conversion-event-types-US?language=en_US
  - https://adshelp.spotify.com/s/article/About-Parameters-US?language=en_US
  - https://adshelp.spotify.com/HelpCenter/s/article/Sample-Pixel-Implementation-Guide-US
  - https://adshelp.spotify.com/s/article/Install-and-Verify-the-Spotify-Pixel-US?language=en_US
order: 2
---

Each event is one `spdt()` call after the base code's `conf` line. Ads Manager generates the code for the events you picked when creating the dataset.

```javascript
spdt('purchase', {
  value: '133.55',
  currency: 'USD',
  quantity: 2,
  event_id: 'ORDER-12345'
});
```

Not run. Spotify marks parameters as beta.

| Action | Call | Where |
|---|---|---|
| Page view | `view` | Every page; included in the base code |
| Product view | `product` | Product pages. Add `product_name` |
| Lead | `lead` | After a form is sent |
| Sign-up | `signup` | After registration |
| Add to cart | `addtocart` | When an item is added |
| Start checkout | `checkout` | Checkout start |
| Purchase | `purchase` | Order confirmation |
| Custom | `custom_event_1` to `custom_event_5` | Anything else, up to [[fact:spotify-ads#custom_events]] |

Fire each event only where the action happens. A purchase call on every page turns every visit into a sale.

## Revenue

Send `value` and `currency` together on purchases (or leads) to get attributed revenue, average order value and return on ad spend. Without both, those metrics stay empty.

Spotify can read `value` and `currency` from the page by itself for product views, add-to-cart, checkout and purchase, and product name, type and vendor for product views and add-to-cart. That does not fire the event; you still install the event code. Quantity, discount code, order ID and line items must always be passed by you.

## Custom events

Custom events cannot be renamed while in beta. They appear in reports as "Custom Event 1" and so on, so keep a written list of which action each number means.

The full parameter list is in the [events reference](doc:spotify-ads/reference/events).
