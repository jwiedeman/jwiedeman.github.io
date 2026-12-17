---
title: "Data layer problems"
group: "When data is missing or wrong"
order: 7
summary: Understanding and fixing data layer problems that impact analytics and tracking accuracy.
status: imported
---

## What This Means

The data layer is a JavaScript object that stores information for use by tag management systems (like GTM) and analytics platforms. Issues with the data layer cause missing, incorrect, or duplicated tracking data.

**Impact:**
- Missing ecommerce data
- Incorrect attribution
- Failed conversion tracking
- Incomplete customer journey data
- Broken remarketing audiences

## How to Diagnose

### 1. Browser Console

Check data layer contents:
```javascript
console.log(window.dataLayer);
console.table(window.dataLayer);
```

### 2. GTM Preview Mode

1. Enable GTM Preview
2. Click on events in left panel
3. Check "Data Layer" tab
4. Review variables and values

### 3. Common Symptoms

- Tags firing but with undefined values
- Ecommerce revenue showing as $0
- Product names showing as "undefined"
- User IDs missing from events

## Common Issues

### 1. Data Layer Not Initialized

**Problem:** `dataLayer is not defined` error.

**Fix:** Initialize before GTM loads:
```html
<script>
  window.dataLayer = window.dataLayer || [];
</script>
<!-- GTM code goes here -->
```

### 2. Wrong Data Types

**Problem:** Values are strings instead of numbers, or vice versa.

**Bad:**
```javascript
dataLayer.push({
  'value': '29.99',  // String, not number
  'quantity': '1'     // String, not number
});
```

**Good:**
```javascript
dataLayer.push({
  'value': 29.99,    // Number
  'quantity': 1       // Number
});
```

### 3. Missing Required Fields

**GA4 Ecommerce requires specific fields:**

```javascript
dataLayer.push({
  'event': 'purchase',
  'ecommerce': {
    'transaction_id': '12345',  // Required
    'value': 29.99,              // Required
    'currency': 'USD',           // Required
    'items': [{                  // Required
      'item_id': 'SKU123',
      'item_name': 'Product Name',
      'price': 29.99
    }]
  }
});
```

### 4. Timing Issues

**Problem:** Data layer push happens after tag fires.

**Fix:** Ensure data layer populated before event:
```javascript
// Bad - event fires before data ready
dataLayer.push({'event': 'purchase'});
dataLayer.push({'ecommerce': {...}});

// Good - all data in single push
dataLayer.push({
  'event': 'purchase',
  'ecommerce': {...}
});
```

### 5. Duplicate Events

**Problem:** Same event pushed multiple times.

**Causes:**
- Multiple scripts pushing same event
- Event handlers attached multiple times
- SPA navigation issues

**Fix:**
- Debounce event pushes
- Check if event already pushed
- Clean up event listeners

### 6. Ecommerce Object Not Cleared

**Problem:** Previous ecommerce data persists.

**Fix:** Clear before new ecommerce push:
```javascript
dataLayer.push({ ecommerce: null });
dataLayer.push({
  'event': 'view_item',
  'ecommerce': {...}
});
```

## Platform-Specific Data Layers

### Shopify
```javascript
// Shopify native data layer
window.ShopifyAnalytics.meta
window.ShopifyAnalytics.lib.track
```

### WooCommerce
```javascript
// WooCommerce data layer
wc_add_to_cart_params
wc_cart_fragments_params
```

### Magento
```javascript
// Magento 2 data layer
window.dataLayer (with GTM module)
```

## Debugging Workflow

1. **Open GTM Preview**
2. **Perform action** (add to cart, purchase, etc.)
3. **Check event in left panel**
4. **Review Data Layer tab**
   - Are all expected values present?
   - Are data types correct?
   - Is ecommerce object structured correctly?
5. **Check Variables tab**
   - Do GTM variables resolve correctly?
   - Any showing as undefined?

## Testing Tools

- **GTM Preview Mode**: Official debugging
- **dataLayer Inspector**: Chrome extension
- **Browser Console**: Manual inspection
- **GA4 DebugView**: Verify data reaches GA4
