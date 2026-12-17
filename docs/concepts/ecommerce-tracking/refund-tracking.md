---
title: "Refunds"
group: "Buying"
order: 4
summary: Diagnosing and fixing refund, return, and chargeback tracking issues in GA4 to accurately measure net revenue and understand product quality issues.
status: imported
---

## What This Means

Refund and return tracking issues occur when GA4 doesn't properly record transaction reversals, partial refunds, or product returns. Without accurate refund data, your revenue metrics are inflated, you can't identify problematic products, and financial reconciliation with your actual revenue becomes impossible.

**Key Refund Events:**
- `refund` - Full or partial transaction refund
- Required parameters: `transaction_id`, `value`, `currency`, `items` (for partial refunds)

**Critical for:**
- Accurate revenue reporting
- Product quality analysis
- Customer service insights
- Financial reconciliation

## Impact Assessment

### Business Impact
- **Inflated Revenue**: Reports show higher revenue than actual
- **Hidden Product Issues**: Can't identify high-return products
- **Poor Financial Reconciliation**: Analytics don't match accounting
- **Customer Satisfaction Blind Spots**: Missing signals about product/service quality
- **Inventory Inaccuracy**: Returns not reflected in stock levels

### Analytics Impact
- **False Performance Metrics**: ROI calculations based on gross instead of net revenue
- **Attribution Errors**: Channels credited for revenue that was refunded
- **Incorrect LTV**: Customer lifetime value includes refunded purchases
- **Compliance Issues**: May violate financial reporting requirements

## Common Causes

### Implementation Gaps
- No `refund` event implemented at all
- Refunds tracked client-side instead of server-side
- Partial refunds not differentiated from full refunds
- Returns processed without triggering analytics events

### Technical Problems
- Refund processing system not integrated with analytics
- Missing `transaction_id` prevents matching to original purchase
- Multiple systems handling refunds inconsistently
- Chargebacks not tracked as refunds

### Data Quality Issues
- Refund amounts don't match original purchase values
- Items array missing for partial refunds
- Currency mismatches between purchase and refund
- Timing delays between refund and tracking

## How to Diagnose

### Check for Refund Events

```javascript
// Monitor all refund events
window.dataLayer = window.dataLayer || [];
const originalPush = dataLayer.push;

dataLayer.push = function(...args) {
  args.forEach(event => {
    if (event.event === 'refund') {
      console.log('Refund Event:', {
        transaction_id: event.ecommerce?.transaction_id,
        value: event.ecommerce?.value,
        currency: event.ecommerce?.currency,
        items: event.ecommerce?.items?.length,
        refund_type: event.ecommerce?.items ? 'partial' : 'full'
      });

      // Validate required fields
      if (!event.ecommerce?.transaction_id) {
        console.error('Missing transaction_id in refund event');
      }
      if (!event.ecommerce?.value && event.ecommerce?.value !== 0) {
        console.error('Missing value in refund event');
      }
    }
  });
  return originalPush.apply(this, args);
};
```

### Validate Refund Against Original Purchase

```javascript
// Check if refund matches a tracked purchase
function validateRefund(refundEvent) {
  const transactionId = refundEvent.ecommerce?.transaction_id;
  const refundValue = refundEvent.ecommerce?.value;

  // Find original purchase
  const purchases = dataLayer.filter(e =>
    e.event === 'purchase' &&
    e.ecommerce?.transaction_id === transactionId
  );

  if (purchases.length === 0) {
    console.error(`No purchase found for transaction ${transactionId}`);
    return false;
  }

  const purchase = purchases[0];
  const purchaseValue = purchase.ecommerce.value;

  console.log('Refund Validation:');
  console.log('- Original purchase:', purchaseValue);
  console.log('- Refund amount:', refundValue);
  console.log('- Refund %:', ((refundValue / purchaseValue) * 100).toFixed(1));

  if (refundValue > purchaseValue) {
    console.error('Refund exceeds original purchase!');
    return false;
  }

  return true;
}

// Test refunds
dataLayer.filter(e => e.event === 'refund').forEach(validateRefund);
```

### GA4 DebugView Checklist

1. **Refund Event**: `refund` event appears in DebugView
2. **Transaction ID**: Matches original `purchase` event
3. **Value**: Refund amount is positive number
4. **Currency**: Matches original purchase currency
5. **Items**: Present for partial refunds, omit for full refunds

## General Fixes

### 1. Track Full Refunds (Server-Side Recommended)

```javascript
// Node.js example - Track full refund server-side
async function trackFullRefund(orderId, refundAmount, currency = 'USD') {
  const measurementId = process.env.GA4_MEASUREMENT_ID;
  const apiSecret = process.env.GA4_API_SECRET;

  // Get original order for client_id
  const order = await getOrder(orderId);

  await fetch(`https://www.google-analytics.com/mp/collect?measurement_id=${measurementId}&api_secret=${apiSecret}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: order.clientId || 'server', // Use client_id from original purchase
      events: [{
        name: 'refund',
        params: {
          transaction_id: orderId,
          value: refundAmount,
          currency: currency
          // No items array = full refund
        }
      }]
    })
  });

  console.log(`Full refund tracked: ${orderId} - ${currency} ${refundAmount}`);
}

// Process refund endpoint
router.post('/api/orders/:orderId/refund', async (req, res) => {
  const { orderId } = req.params;
  const { amount, reason } = req.body;

  // Process refund in payment system
  const refund = await processRefund(orderId, amount);

  if (refund.success) {
    // Track in GA4
    await trackFullRefund(orderId, amount, refund.currency);

    // Save refund record
    await saveRefundRecord({
      orderId,
      amount,
      reason,
      refundedAt: new Date(),
      type: 'full'
    });

    res.json({ success: true, refund });
  } else {
    res.status(400).json({ error: refund.error });
  }
});
```

### 2. Track Partial Refunds

```javascript
// Track partial refund with specific items
async function trackPartialRefund(orderId, refundItems, totalRefundAmount, currency = 'USD') {
  const measurementId = process.env.GA4_MEASUREMENT_ID;
  const apiSecret = process.env.GA4_API_SECRET;

  const order = await getOrder(orderId);

  await fetch(`https://www.google-analytics.com/mp/collect?measurement_id=${measurementId}&api_secret=${apiSecret}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: order.clientId || 'server',
      events: [{
        name: 'refund',
        params: {
          transaction_id: orderId,
          value: totalRefundAmount,
          currency: currency,
          items: refundItems.map(item => ({
            item_id: item.id,
            item_name: item.name,
            price: item.price,
            quantity: item.quantity // Quantity being refunded
          }))
        }
      }]
    })
  });

  console.log(`Partial refund tracked: ${orderId} - ${refundItems.length} items`);
}

// Process partial refund
router.post('/api/orders/:orderId/refund-items', async (req, res) => {
  const { orderId } = req.params;
  const { items, reason } = req.body;

  // Calculate refund amount
  const totalRefundAmount = items.reduce((sum, item) =>
    sum + (item.price * item.quantity), 0
  );

  // Process refund
  const refund = await processPartialRefund(orderId, items);

  if (refund.success) {
    // Track in GA4
    await trackPartialRefund(orderId, items, totalRefundAmount, refund.currency);

    // Save refund record
    await saveRefundRecord({
      orderId,
      items,
      amount: totalRefundAmount,
      reason,
      refundedAt: new Date(),
      type: 'partial'
    });

    res.json({ success: true, refund });
  } else {
    res.status(400).json({ error: refund.error });
  }
});
```

### 3. Track Returns (Before Refund)

```javascript
// Track when customer initiates return
async function trackReturnInitiated(orderId, returnItems, reason) {
  const order = await getOrder(orderId);

  // Custom event for return request
  await sendToGA4({
    client_id: order.clientId,
    events: [{
      name: 'return_initiated',
      params: {
        transaction_id: orderId,
        return_reason: reason,
        items_count: returnItems.length,
        return_value: returnItems.reduce((sum, item) =>
          sum + (item.price * item.quantity), 0
        )
      }
    }]
  });

  // Save return request
  await saveReturnRequest({
    orderId,
    items: returnItems,
    reason,
    status: 'pending',
    initiatedAt: new Date()
  });
}

// Track when return is received
async function trackReturnReceived(returnId) {
  const returnRequest = await getReturnRequest(returnId);

  await sendToGA4({
    client_id: returnRequest.clientId,
    events: [{
      name: 'return_received',
      params: {
        transaction_id: returnRequest.orderId,
        return_id: returnId,
        days_to_return: calculateDaysToReturn(returnRequest.initiatedAt)
      }
    }]
  });

  // Update return status
  await updateReturnStatus(returnId, 'received');

  // Now process refund
  await processReturnRefund(returnRequest);
}

// Return request endpoint
router.post('/api/returns/create', async (req, res) => {
  const { orderId, items, reason } = req.body;

  await trackReturnInitiated(orderId, items, reason);

  res.json({
    success: true,
    message: 'Return request created'
  });
});
```

### 4. Track Chargebacks

```javascript
// Track chargebacks as special refund type
async function trackChargeback(orderId, chargebackAmount, reason) {
  const order = await getOrder(orderId);

  // Track as refund in GA4
  await sendToGA4({
    client_id: order.clientId,
    events: [{
      name: 'refund',
      params: {
        transaction_id: orderId,
        value: chargebackAmount,
        currency: order.currency
      }
    }]
  });

  // Also track as custom chargeback event
  await sendToGA4({
    client_id: order.clientId,
    events: [{
      name: 'chargeback',
      params: {
        transaction_id: orderId,
        chargeback_amount: chargebackAmount,
        chargeback_reason: reason,
        original_order_value: order.total
      }
    }]
  });

  // Save chargeback record
  await saveChargebackRecord({
    orderId,
    amount: chargebackAmount,
    reason,
    chargebackAt: new Date()
  });
}

// Webhook from payment processor
router.post('/webhook/chargeback', async (req, res) => {
  const { orderId, amount, reason } = req.body;

  await trackChargeback(orderId, amount, reason);

  // Alert finance team
  await alertFinanceTeam('Chargeback received', { orderId, amount });

  res.sendStatus(200);
});
```

### 5. Refund Reason Analysis

```javascript
// Track detailed refund reasons for analysis
async function trackRefundWithReason(orderId, amount, reason, category) {
  const order = await getOrder(orderId);

  // Standard refund event
  await sendToGA4({
    client_id: order.clientId,
    events: [{
      name: 'refund',
      params: {
        transaction_id: orderId,
        value: amount,
        currency: order.currency
      }
    }]
  });

  // Detailed refund event with reason
  await sendToGA4({
    client_id: order.clientId,
    events: [{
      name: 'refund_processed',
      params: {
        transaction_id: orderId,
        refund_amount: amount,
        refund_reason: reason,
        refund_category: category, // 'product_defect', 'wrong_item', 'not_as_described', 'customer_changed_mind'
        days_since_purchase: calculateDaysSincePurchase(order.createdAt),
        original_order_value: order.total,
        refund_percentage: (amount / order.total) * 100
      }
    }]
  });
}

// Standardize refund reasons
const REFUND_REASONS = {
  product_defect: 'Product Defect/Quality Issue',
  wrong_item: 'Wrong Item Shipped',
  not_as_described: 'Not As Described',
  customer_changed_mind: 'Customer Changed Mind',
  damaged_shipping: 'Damaged During Shipping',
  never_arrived: 'Never Arrived',
  duplicate_order: 'Duplicate Order',
  fraudulent: 'Fraudulent Order',
  other: 'Other'
};

// Usage
await trackRefundWithReason(
  orderId,
  refundAmount,
  REFUND_REASONS.product_defect,
  'product_defect'
);
```

### 6. Reconciliation Tracking

```javascript
// Track refund reconciliation for accounting
async function reconcileRefunds(dateRange) {
  const refunds = await getRefundsInDateRange(dateRange);

  const reconciliation = {
    period: dateRange,
    total_refunds: refunds.length,
    total_refund_amount: refunds.reduce((sum, r) => sum + r.amount, 0),
    full_refunds: refunds.filter(r => r.type === 'full').length,
    partial_refunds: refunds.filter(r => r.type === 'partial').length,
    chargebacks: refunds.filter(r => r.type === 'chargeback').length,
    by_reason: {}
  };

  // Group by reason
  refunds.forEach(refund => {
    if (!reconciliation.by_reason[refund.reason]) {
      reconciliation.by_reason[refund.reason] = {
        count: 0,
        total_amount: 0
      };
    }
    reconciliation.by_reason[refund.reason].count++;
    reconciliation.by_reason[refund.reason].total_amount += refund.amount;
  });

  // Save reconciliation report
  await saveReconciliationReport(reconciliation);

  return reconciliation;
}

// Daily reconciliation job
cron.schedule('0 1 * * *', async () => {
  const yesterday = {
    start: moment().subtract(1, 'day').startOf('day'),
    end: moment().subtract(1, 'day').endOf('day')
  };

  const report = await reconcileRefunds(yesterday);

  // Send to accounting system
  await sendToAccountingSystem(report);

  console.log('Daily refund reconciliation completed:', report.total_refund_amount);
});
```

### 7. Client-Side Refund Tracking (Not Recommended)

```javascript
// Only use if server-side tracking is impossible
function trackRefundClientSide(transactionId, refundAmount, refundItems = null) {
  // WARNING: Client-side refund tracking is not reliable
  // Use server-side tracking whenever possible

  const refundEvent = {
    event: 'refund',
    ecommerce: {
      transaction_id: transactionId,
      value: refundAmount,
      currency: 'USD'
    }
  };

  // Add items for partial refund
  if (refundItems) {
    refundEvent.ecommerce.items = refundItems;
  }

  dataLayer.push({ ecommerce: null });
  dataLayer.push(refundEvent);

  console.log('Refund tracked client-side (not recommended)');
}

// Only use on admin/customer service pages with proper authentication
if (isAdminPage() && isAuthenticated()) {
  // Example: Refund form on admin panel
  document.querySelector('#refund-form')?.addEventListener('submit', (e) => {
    e.preventDefault();

    const transactionId = document.querySelector('[name="transaction_id"]').value;
    const refundAmount = parseFloat(document.querySelector('[name="refund_amount"]').value);

    trackRefundClientSide(transactionId, refundAmount);

    // Also send to server for processing
    processRefund(transactionId, refundAmount);
  });
}
```

## Platform-Specific Guides

### Shopify

```javascript
// Shopify Admin - Use webhooks for refund tracking
// Configure in Shopify Admin > Settings > Notifications > Webhooks

// Webhook handler (Node.js)
const express = require('express');
const crypto = require('crypto');
const router = express.Router();

// Verify Shopify webhook
function verifyShopifyWebhook(req) {
  const hmac = req.headers['x-shopify-hmac-sha256'];
  const body = req.rawBody;
  const hash = crypto
    .createHmac('sha256', process.env.SHOPIFY_WEBHOOK_SECRET)
    .update(body)
    .digest('base64');

  return hash === hmac;
}

// Refund created webhook
router.post('/webhooks/shopify/refunds/create', async (req, res) => {
  if (!verifyShopifyWebhook(req)) {
    return res.status(401).send('Unauthorized');
  }

  const refund = req.body;
  const orderId = refund.order_id.toString();
  const refundAmount = parseFloat(refund.transactions[0]?.amount || 0);

  // Determine if full or partial refund
  const order = await shopify.order.get(orderId);
  const isFullRefund = refundAmount >= parseFloat(order.total_price);

  if (isFullRefund) {
    // Track full refund
    await sendToGA4({
      client_id: order.customer?.id || 'shopify',
      events: [{
        name: 'refund',
        params: {
          transaction_id: order.order_number.toString(),
          value: refundAmount,
          currency: order.currency
        }
      }]
    });
  } else {
    // Track partial refund with items
    const refundedItems = refund.refund_line_items.map(item => ({
      item_id: item.line_item.sku || item.line_item.product_id,
      item_name: item.line_item.title,
      price: parseFloat(item.line_item.price),
      quantity: item.quantity
    }));

    await sendToGA4({
      client_id: order.customer?.id || 'shopify',
      events: [{
        name: 'refund',
        params: {
          transaction_id: order.order_number.toString(),
          value: refundAmount,
          currency: order.currency,
          items: refundedItems
        }
      }]
    });
  }

  // Track refund reason
  await sendToGA4({
    client_id: order.customer?.id || 'shopify',
    events: [{
      name: 'refund_processed',
      params: {
        transaction_id: order.order_number.toString(),
        refund_reason: refund.note || 'Not specified',
        refund_type: isFullRefund ? 'full' : 'partial'
      }
    }]
  });

  res.sendStatus(200);
});

module.exports = router;
```

### WooCommerce

```php
// Add to functions.php or custom plugin

// Track full refund
add_action('woocommerce_order_refunded', function($order_id, $refund_id) {
    $order = wc_get_order($order_id);
    $refund = wc_get_order($refund_id);

    $refund_amount = abs($refund->get_amount());
    $is_full_refund = $refund_amount >= $order->get_total();

    $ga4_data = [
        'client_id' => get_post_meta($order_id, '_ga_client_id', true) ?: 'woocommerce',
        'events' => [[
            'name' => 'refund',
            'params' => [
                'transaction_id' => $order->get_order_number(),
                'value' => $refund_amount,
                'currency' => $order->get_currency()
            ]
        ]]
    ];

    // Add items for partial refund
    if (!$is_full_refund) {
        $refunded_items = [];

        foreach ($refund->get_items() as $item) {
            $refunded_items[] = [
                'item_id' => $item->get_product()->get_sku() ?: $item->get_product_id(),
                'item_name' => $item->get_name(),
                'price' => abs($item->get_total()) / abs($item->get_quantity()),
                'quantity' => abs($item->get_quantity())
            ];
        }

        $ga4_data['events'][0]['params']['items'] = $refunded_items;
    }

    // Send to GA4 Measurement Protocol
    wp_remote_post('https://www.google-analytics.com/mp/collect?measurement_id=' . GA4_MEASUREMENT_ID . '&api_secret=' . GA4_API_SECRET, [
        'body' => json_encode($ga4_data),
        'headers' => ['Content-Type' => 'application/json']
    ]);

    // Track refund reason
    $refund_reason = $refund->get_reason();

    $ga4_reason_data = [
        'client_id' => get_post_meta($order_id, '_ga_client_id', true) ?: 'woocommerce',
        'events' => [[
            'name' => 'refund_processed',
            'params' => [
                'transaction_id' => $order->get_order_number(),
                'refund_reason' => $refund_reason ?: 'Not specified',
                'refund_type' => $is_full_refund ? 'full' : 'partial',
                'refund_amount' => $refund_amount
            ]
        ]]
    ];

    wp_remote_post('https://www.google-analytics.com/mp/collect?measurement_id=' . GA4_MEASUREMENT_ID . '&api_secret=' . GA4_API_SECRET, [
        'body' => json_encode($ga4_reason_data),
        'headers' => ['Content-Type' => 'application/json']
    ]);

    // Log for reconciliation
    error_log("Refund tracked: Order #{$order->get_order_number()} - {$order->get_currency()} {$refund_amount}");
}, 10, 2);

// Save GA client_id during purchase for later refund tracking
add_action('woocommerce_thankyou', function($order_id) {
    // Get client_id from cookie
    if (isset($_COOKIE['_ga'])) {
        $ga_cookie = $_COOKIE['_ga'];
        $client_id = implode('.', array_slice(explode('.', $ga_cookie), -2));
        update_post_meta($order_id, '_ga_client_id', $client_id);
    }
});
```

### BigCommerce

```javascript
// BigCommerce Webhook Handler
const express = require('express');
const router = express.Router();

// Configure webhook in BigCommerce Admin
// Store > Settings > Webhooks > Create a webhook
// Scope: Orders > Updated
// Destination: https://yoursite.com/webhooks/bigcommerce/orders

router.post('/webhooks/bigcommerce/orders', async (req, res) => {
  const orderUpdate = req.body;

  // Check if this is a refund
  if (orderUpdate.data.status_id === 4) { // 4 = Refunded
    const orderId = orderUpdate.data.id;

    // Fetch full order details
    const order = await bigcommerce.get(`/orders/${orderId}`);
    const refundAmount = parseFloat(order.refunded_amount);

    if (refundAmount > 0) {
      // Track refund
      await sendToGA4({
        client_id: order.customer_id || 'bigcommerce',
        events: [{
          name: 'refund',
          params: {
            transaction_id: orderId.toString(),
            value: refundAmount,
            currency: order.currency_code
          }
        }]
      });

      console.log(`Refund tracked: Order #${orderId} - ${refundAmount}`);
    }
  }

  res.sendStatus(200);
});

module.exports = router;
```

### Magento

```php
// Create Observer: app/code/YourCompany/Analytics/Observer/RefundObserver.php

<?php
namespace YourCompany\Analytics\Observer;

use Magento\Framework\Event\ObserverInterface;
use Magento\Framework\Event\Observer;

class RefundObserver implements ObserverInterface
{
    protected $ga4Config;

    public function __construct(\YourCompany\Analytics\Helper\GA4Config $ga4Config)
    {
        $this->ga4Config = $ga4Config;
    }

    public function execute(Observer $observer)
    {
        $creditmemo = $observer->getEvent()->getCreditmemo();
        $order = $creditmemo->getOrder();

        $refundAmount = $creditmemo->getGrandTotal();
        $isFullRefund = $refundAmount >= $order->getGrandTotal();

        $ga4Data = [
            'client_id' => $order->getGaClientId() ?: 'magento',
            'events' => [[
                'name' => 'refund',
                'params' => [
                    'transaction_id' => $order->getIncrementId(),
                    'value' => $refundAmount,
                    'currency' => $order->getOrderCurrencyCode()
                ]
            ]]
        ];

        // Add items for partial refund
        if (!$isFullRefund) {
            $items = [];
            foreach ($creditmemo->getAllItems() as $item) {
                $items[] = [
                    'item_id' => $item->getSku(),
                    'item_name' => $item->getName(),
                    'price' => $item->getPrice(),
                    'quantity' => $item->getQty()
                ];
            }
            $ga4Data['events'][0]['params']['items'] = $items;
        }

        // Send to GA4
        $this->ga4Config->sendEvent($ga4Data);
    }
}
```

## Testing & Validation

### Refund Tracking Checklist

- [ ] **Refund Event**: `refund` event fires for all refunds
- [ ] **Transaction ID**: Matches original `purchase` transaction_id
- [ ] **Full Refunds**: No items array, just transaction_id and value
- [ ] **Partial Refunds**: Includes items array with refunded items
- [ ] **Value**: Refund amount is positive number
- [ ] **Currency**: Matches original purchase
- [ ] **Server-Side**: Tracked via Measurement Protocol (recommended)
- [ ] **Reconciliation**: Refunds match financial records

### GA4 Validation

1. **Check DebugView** (for test refunds):
   - Process a test refund
   - Verify `refund` event appears
   - Check all required parameters

2. **Verify in Reports**:
   - Navigate to Monetization → E-commerce purchases
   - Check "Total revenue" includes refunds
   - Compare with your payment processor

3. **Create Refund Report**:
   ```
   Exploration → Blank
   - Dimension: Transaction ID
   - Metrics: Ecommerce purchases, Refund amount
   - Filter: Event name = refund
   ```

### Testing Script (Server-Side)

```javascript
// Test refund tracking in development
async function testRefundTracking() {
  console.log('Testing Refund Tracking\n');

  const testOrderId = 'TEST-' + Date.now();
  const testAmount = 99.99;

  try {
    // 1. Test full refund
    console.log('Testing full refund...');
    await trackFullRefund(testOrderId, testAmount, 'USD');
    console.log('✓ Full refund tracked\n');

    // 2. Test partial refund
    console.log('Testing partial refund...');
    const testItems = [
      { id: 'TEST-1', name: 'Test Product', price: 50, quantity: 1 }
    ];
    await trackPartialRefund(testOrderId + '-PARTIAL', testItems, 50, 'USD');
    console.log('✓ Partial refund tracked\n');

    // 3. Test refund with reason
    console.log('Testing refund with reason...');
    await trackRefundWithReason(
      testOrderId + '-REASON',
      testAmount,
      'Product defect',
      'product_defect'
    );
    console.log('✓ Refund with reason tracked\n');

    console.log('All refund tracking tests passed!');
  } catch (error) {
    console.error('Test failed:', error);
  }
}

// Run tests
if (process.env.NODE_ENV === 'development') {
  testRefundTracking();
}
```

### Reconciliation Query

```sql
-- SQL query to reconcile refunds (example for your database)
SELECT
  DATE(refunded_at) as refund_date,
  COUNT(*) as total_refunds,
  SUM(amount) as total_refund_amount,
  SUM(CASE WHEN type = 'full' THEN 1 ELSE 0 END) as full_refunds,
  SUM(CASE WHEN type = 'partial' THEN 1 ELSE 0 END) as partial_refunds,
  SUM(CASE WHEN type = 'chargeback' THEN 1 ELSE 0 END) as chargebacks
FROM refunds
WHERE refunded_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
GROUP BY DATE(refunded_at)
ORDER BY refund_date DESC;
```
