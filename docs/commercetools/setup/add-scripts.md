---
title: Add scripts and tags
summary: commercetools has no storefront of its own, so scripts go in your front end. The specific part is commercetools Checkout, which reports progress through callbacks.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.commercetools.com/checkout/browser-sdk
  - https://docs.commercetools.com/checkout/messages
  - https://docs.commercetools.com/learning-implement-checkout/implement-commercetools-checkout/checkout-events-and-messages
  - https://docs.commercetools.com/learning-implement-checkout/implement-commercetools-checkout/build-with-the-checkout-sdk
  - https://docs.commercetools.com/frontend-development/overview
  - https://docs.commercetools.com/api/types
order: 1
---

commercetools is a set of APIs. The Merchant Center, its admin, has no script field, because it does not control any shop page. Add scripts in the project that renders the storefront, using that framework's own method. In a Next.js storefront:

```tsx
// app/layout.tsx
import Script from 'next/script'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script src="https://example.com/tag.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
```

The same holds for **commercetools Frontend**, the vendor's own front-end product. It is a code project with a visual page builder (the Studio) on top, so a script is a code change and not a Studio setting.

Adding a script therefore needs a developer and a deployment. Many teams add a tag manager once for this reason.

Storefronts of this kind usually change pages without a reload. The script loads once, so check how the tool records later page views.

## Checkout

**If you built your own checkout**, it is part of your front end and nothing special applies.

**If you use commercetools Checkout**, its SDK draws the checkout inside your page. Your page's scripts keep running, but the steps are not yours to add events to. The SDK reports them instead:

```typescript
import { checkoutFlow } from '@commercetools/checkout-browser-sdk'

checkoutFlow({
  projectKey: 'PROJECT-KEY',
  region: 'REGION',
  sessionId: 'SESSION-ID',
  locale: 'en',
  onInfo: (message) => {
    if (message.code === 'checkout_completed') {
      // Send the purchase here, then go to the confirmation page.
    }
  },
})
```

| Message | Use |
|---|---|
| `checkout_started` | Start of checkout |
| `checkout_completed` | Order placed. The payload has the order ID, not the products or total. |

Fetch the order from your server to get the amounts. If you send the purchase both here and on the confirmation page, it counts twice.

Express payments finish with `express_payment_completed`. Handle that too, or those orders go missing.

The browser version of the SDK loads from `unpkg.com`. Allow it in your Content-Security-Policy, or install the npm package and bundle it. The checkout page must use HTTPS, and its address must be listed in the Checkout application's origin URLs.

## Amounts

Prices arrive as whole numbers in the smallest unit: `{"centAmount": 4200, "fractionDigits": 2}` is 42.00. Divide by 10 to the power of `fractionDigits`. Dividing by 100 every time makes yen prices 100 times too small.

## Server events

Subscriptions send order messages to a queue you own. Use them for tools that accept server events. They know nothing about the visitor's browser, so save any click or client ID on the cart as a custom field while the customer shops.

## Check that it works

Open the live storefront in a private window and find the request in the Network panel. Then place a test order and confirm that one purchase is sent.
