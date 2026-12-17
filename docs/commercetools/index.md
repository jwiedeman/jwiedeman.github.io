---
title: commercetools
summary: commercetools is a commerce platform made of APIs, with no storefront of its own.
status: imported
---

commercetools is a hosted commerce platform that consists of APIs for products, carts, orders and customers. You build or buy the storefront separately. Staff manage data in the **Merchant Center**.

It suits large sellers with their own developers, several markets or unusual requirements. For an ordinary web shop it costs far more time and money than a complete platform.

To add tracking code, see [Add scripts and tags](doc:commercetools/setup/add-scripts).

## How it works

commercetools is a headless commerce platform. It provides no frontend rendering, no HTML templates, and no server-side script injection points. The entire storefront is built in a frontend framework (Next.js, Nuxt, Gatsby, custom React/Vue) that consumes commercetools APIs. Analytics implementation lives entirely in the frontend layer, using commercetools API responses as data sources for data layer pushes and ecommerce events.

**The API layer** is the core of commercetools. Product data comes from the Product Projections API, cart state from the Cart API, and order confirmation from the Order API. Each API response contains the structured data needed for analytics events: product names, SKUs, prices, currencies, cart contents, and order totals. Your frontend code maps these API responses to GA4 ecommerce events.

**commercetools does not manage frontend JavaScript.** There is no admin panel for injecting tracking scripts, no theme system with `<head>` injection, and no plugin marketplace for analytics. GTM, GA4, and any tracking pixel are installed and configured entirely within your frontend framework's build and deployment pipeline.

**The Merchant Center** is commercetools' admin interface for managing products, orders, and settings. It does not affect storefront rendering. Custom Applications in the Merchant Center can be built with React for internal tooling (e.g., analytics dashboards that query commercetools data), but they do not inject scripts into the storefront.

**Messages** record changes such as a placed order. A Subscription delivers them to a queue you own (for example AWS SQS, Google Pub/Sub or Azure). This suits back-end reporting and does not replace tracking in the browser.

## Data Layer Implementation

### Mapping commercetools API Responses to Data Layer

Create a utility module that transforms commercetools API objects into GA4-compatible data layer events:

```typescript
// lib/analytics.ts

interface CommerceToolsProduct {
  id: string;
  name: Record<string, string>;
  masterVariant: {
    sku: string;
    prices: Array<{
      value: { centAmount: number; currencyCode: string; fractionDigits: number };
    }>;
  };
  categories: Array<{ id: string }>;
}

interface DataLayerItem {
  item_id: string;
  item_name: string;
  price: number;
  item_category?: string;
}

export function mapProductToItem(
  product: CommerceToolsProduct,
  locale: string,
  categoryNames: Record<string, string> = {}
): DataLayerItem {
  const price = product.masterVariant.prices[0];
  return {
    item_id: product.masterVariant.sku || product.id,
    item_name: product.name[locale] || product.name['en'],
    price: price ? price.value.centAmount / 10 ** price.value.fractionDigits : 0,
    item_category: product.categories[0]
      ? categoryNames[product.categories[0].id] || ''
      : '',
  };
}

export function pushEvent(eventName: string, data: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ ecommerce: null }); // Clear previous ecommerce data
  window.dataLayer.push({
    event: eventName,
    ...data,
  });
}
```

### Product Listing Page

When rendering a product listing (category page, search results):

```typescript
// components/ProductList.tsx
import { useEffect } from 'react';
import { mapProductToItem, pushEvent } from '@/lib/analytics';

export function ProductList({ products, categoryName, locale }) {
  useEffect(() => {
    const items = products.map((p) => mapProductToItem(p, locale));

    pushEvent('view_item_list', {
      ecommerce: {
        item_list_id: categoryName.toLowerCase().replace(/\s/g, '_'),
        item_list_name: categoryName,
        items: items.map((item, index) => ({
          ...item,
          index,
        })),
      },
    });
  }, [products, categoryName, locale]);

  return (
    <div>
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          index={index}
          listName={categoryName}
          locale={locale}
        />
      ))}
    </div>
  );
}
```

### Product Detail Page

```typescript
// pages/product/[slug].tsx (or app/product/[slug]/page.tsx)
import { useEffect } from 'react';
import { mapProductToItem, pushEvent } from '@/lib/analytics';

export default function ProductDetail({ product, locale }) {
  useEffect(() => {
    const item = mapProductToItem(product, locale);
    const price = product.masterVariant.prices[0];
    const currency = price?.value.currencyCode || 'USD';

    pushEvent('view_item', {
      ecommerce: {
        currency,
        value: item.price,
        items: [item],
      },
    });
  }, [product, locale]);

  // ... render product detail
}
```

### SPA Route Changes

commercetools storefronts are SPAs. Track virtual pageviews on route changes:

```typescript
// Next.js App Router
'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'virtual_pageview',
      page_path: pathname,
      page_title: document.title,
    });
  }, [pathname]);

  return null;
}
```

```typescript
// Nuxt 3
// plugins/analytics.client.ts
export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter();
  router.afterEach((to) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'virtual_pageview',
      page_path: to.fullPath,
      page_title: document.title,
    });
  });
});
```

## E-commerce Tracking

### Add to Cart

When the user adds a product to the cart via the commercetools Cart API:

```typescript
// hooks/useCart.ts
import { pushEvent, mapProductToItem } from '@/lib/analytics';

export function useCart() {
  const addToCart = async (product, variant, quantity = 1) => {
    // Call commercetools Cart API
    const response = await fetch('/api/cart/add', {
      method: 'POST',
      body: JSON.stringify({
        productId: product.id,
        variantId: variant.id,
        quantity,
      }),
    });

    if (response.ok) {
      const price = variant.prices[0];
      const currency = price?.value.currencyCode || 'USD';
      const unitPrice = price ? price.value.centAmount / 10 ** price.value.fractionDigits : 0;

      pushEvent('add_to_cart', {
        ecommerce: {
          currency,
          value: unitPrice * quantity,
          items: [{
            item_id: variant.sku || product.id,
            item_name: product.name,
            price: unitPrice,
            quantity,
          }],
        },
      });
    }

    return response;
  };

  const removeFromCart = async (lineItem) => {
    const response = await fetch('/api/cart/remove', {
      method: 'POST',
      body: JSON.stringify({ lineItemId: lineItem.id }),
    });

    if (response.ok) {
      pushEvent('remove_from_cart', {
        ecommerce: {
          currency: lineItem.price.value.currencyCode,
          value: (lineItem.price.value.centAmount / 10 ** lineItem.price.value.fractionDigits) * lineItem.quantity,
          items: [{
            item_id: lineItem.variant.sku,
            item_name: lineItem.name,
            price: lineItem.price.value.centAmount / 10 ** lineItem.price.value.fractionDigits,
            quantity: lineItem.quantity,
          }],
        },
      });
    }

    return response;
  };

  return { addToCart, removeFromCart };
}
```

### Checkout Steps

Track checkout progression:

```typescript
// components/Checkout.tsx
import { pushEvent } from '@/lib/analytics';

function mapCartToItems(cart) {
  return cart.lineItems.map((li) => ({
    item_id: li.variant.sku,
    item_name: li.name,
    price: li.price.value.centAmount / 10 ** li.price.value.fractionDigits,
    quantity: li.quantity,
  }));
}

// When user starts checkout
function onBeginCheckout(cart) {
  pushEvent('begin_checkout', {
    ecommerce: {
      currency: cart.totalPrice.currencyCode,
      value: cart.totalPrice.centAmount / 10 ** cart.totalPrice.fractionDigits,
      items: mapCartToItems(cart),
    },
  });
}

// When user enters shipping info
function onAddShippingInfo(cart, shippingMethod) {
  pushEvent('add_shipping_info', {
    ecommerce: {
      currency: cart.totalPrice.currencyCode,
      value: cart.totalPrice.centAmount / 10 ** cart.totalPrice.fractionDigits,
      shipping_tier: shippingMethod.name,
      items: mapCartToItems(cart),
    },
  });
}

// When user enters payment info
function onAddPaymentInfo(cart, paymentMethod) {
  pushEvent('add_payment_info', {
    ecommerce: {
      currency: cart.totalPrice.currencyCode,
      value: cart.totalPrice.centAmount / 10 ** cart.totalPrice.fractionDigits,
      payment_type: paymentMethod.type,
      items: mapCartToItems(cart),
    },
  });
}
```

### Purchase Confirmation

After the commercetools Order API returns a successful order:

```typescript
// pages/order-confirmation.tsx
import { useEffect } from 'react';
import { pushEvent } from '@/lib/analytics';

export default function OrderConfirmation({ order }) {
  useEffect(() => {
    if (!order) return;

    // Prevent duplicate fires on page refresh
    const firedKey = `purchase_fired_${order.id}`;
    if (sessionStorage.getItem(firedKey)) return;

    const items = order.lineItems.map((li) => ({
      item_id: li.variant.sku,
      item_name: li.name[Object.keys(li.name)[0]],
      price: li.price.value.centAmount / 10 ** li.price.value.fractionDigits,
      quantity: li.quantity,
    }));

    pushEvent('purchase', {
      ecommerce: {
        transaction_id: order.orderNumber || order.id,
        value: order.totalPrice.centAmount / 10 ** order.totalPrice.fractionDigits,
        tax: order.taxedPrice
          ? order.taxedPrice.totalTax.centAmount / 10 ** order.taxedPrice.totalTax.fractionDigits
          : 0,
        shipping: order.shippingInfo
          ? order.shippingInfo.price.centAmount / 10 ** order.shippingInfo.price.fractionDigits
          : 0,
        currency: order.totalPrice.currencyCode,
        items,
      },
    });

    sessionStorage.setItem(firedKey, 'true');
  }, [order]);

  // ... render confirmation
}
```

### Server-Side Analytics via Subscriptions

For backend analytics (e.g., sending data to a warehouse), use commercetools Subscriptions:

```json
{
  "destination": {
    "type": "GoogleCloudPubSub",
    "projectId": "my-project",
    "topic": "commerce-events"
  },
  "messages": [
    { "resourceTypeId": "order", "types": ["OrderCreated"] }
  ]
}
```

Process these events in a Cloud Function or Lambda to send Measurement Protocol hits to GA4 for server-side attribution.

## Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| Virtual pageviews fire twice on navigation | Both the router listener and a component-level `useEffect` push pageview events | Use a single centralized pageview tracker (router plugin or layout component), not both |
| Product data is missing locale-specific names | Product names in commercetools are localized objects (`{ "en": "...", "de": "..." }`), not strings | Always access `product.name[locale]` with a fallback: `product.name[locale] \|\| product.name['en']` |
| Data layer pushes contain stale ecommerce object | GA4 ecommerce events stack; a previous `ecommerce` object persists if not cleared | Push `{ ecommerce: null }` before every ecommerce event to reset the ecommerce object |
| SSR-rendered pages include data layer pushes that cause hydration mismatch | Next.js server-rendered HTML includes inline scripts that differ from client-side hydration | Gate data layer pushes with `typeof window !== 'undefined'` checks, or use `useEffect` which only runs client-side |
| Cart state is stale after browser back navigation | Browser bfcache restores the previous page state including old cart data | Listen for `pageshow` event and refresh cart state from the API when `event.persisted` is true |
| Subscription events arrive out of order | commercetools does not guarantee message ordering in Pub/Sub/SNS | Process events idempotently using the `sequenceNumber` field; deduplicate by resource ID and version |
| Multi-store setup tracks all stores together | Single GTM container used across all storefronts | Use environment variables per storefront deployment to set different GTM container IDs, or use a GTM lookup table based on hostname |

## Platform-Specific Considerations

**Price representation.** All commercetools prices use `centAmount` (integer) and `currencyCode`. A price of `$19.99` is stored as `{ centAmount: 1999, currencyCode: "USD" }`. Divide by 10 to the power of `fractionDigits` before you send a price to an analytics tool. JPY has 0 fraction digits, so dividing by 100 would be wrong.

**Product variants.** commercetools products have a `masterVariant` and optional `variants` array. Each variant has its own SKU, prices, and attributes. When tracking product views, use the selected variant's SKU and price, not the master variant's, to ensure analytics data matches what the user sees.

**Custom Applications (Merchant Center).** Custom Applications run inside the Merchant Center admin UI and are built with React + the `@commercetools-frontend/application-shell`. They are for internal tooling only and do not affect the storefront. Use them to build internal analytics dashboards that query commercetools APIs, not for customer-facing tracking.

**Multi-channel and multi-store.** commercetools supports multiple channels (online, in-store, wholesale) and stores (regions, brands). The `channel` and `store` fields on cart and order objects should be included in your data layer so GA4 can segment by sales channel. Map these to custom dimensions.

**GraphQL vs REST.** commercetools offers both REST and GraphQL APIs. The data structure in responses differs slightly. Ensure your analytics mapping functions handle both response shapes if your frontend uses a mix of endpoints, or standardize on one API style.
