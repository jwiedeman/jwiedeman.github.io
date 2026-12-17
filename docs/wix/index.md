---
title: Wix
summary: Hosted website builder with its own store, bookings and forms, where outside code is allowed but tightly restricted.
status: imported
---

Wix is a hosted builder. You design pages in a visual editor and Wix runs the servers. There is no access to files, templates or response headers. In return there is nothing to patch or host.

It suits small businesses that want a site, a store or bookings without a developer. Choose something else if you need to control checkout, own the markup, or move the site elsewhere later.

There are several editors: the Wix Editor, Wix Studio, the newer Studio Two, and Harmony. All have a dashboard page for custom code. Harmony sites have no site code.

Two behaviors shape any measurement work. Pages change without a full reload, so tags that expect one run once per visit. And custom code is cut off from Wix's data, so store and form events have to come from Wix's own integrations or from site code. See [Add scripts and tags](doc:wix/setup/add-scripts) and the [event list](doc:wix/reference/events).

## Form Tracking

### Wix Forms App

Wix's built-in Forms app does not expose a JavaScript event on submission. The form submission is handled internally by Wix, and there is no DOM event you can reliably listen for. Using Velo is the most reliable approach:

```javascript
// Page code (Velo) -- Attach to the page containing the Wix Form
import wixWindow from 'wix-window';

$w.onReady(function () {
    $w('#form1').onWixFormSubmit((event) => {
        const fields = event.fields;

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': 'form_submission',
            'form_id': 'contact_form',
            'form_name': 'Contact Us',
            'field_count': fields.length
        });
    });
});
```

Note: `onWixFormSubmit` fires after the form is successfully submitted to Wix's backend, not when the user clicks the submit button. This means you are tracking confirmed submissions, not attempts. If you need to track attempts (including validation failures), attach a click handler to the submit button instead.

### Custom Forms Built with Velo

If you built a form using Velo input elements rather than the Wix Forms app, you have full control:

```javascript
// Page code (Velo)
$w.onReady(function () {
    $w('#submitButton').onClick(async () => {
        const name = $w('#nameInput').value;
        const email = $w('#emailInput').value;
        const message = $w('#messageInput').value;

        // Validate before tracking
        if (!name || !email) {
            return;
        }

        // Push to dataLayer for GTM
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': 'generate_lead',
            'form_name': 'Custom Contact Form',
            'method': 'wix_velo_form'
        });

        // Then handle the actual submission
        // (send to collection, external API, etc.)
    });
});
```

### Communicating Between Velo and Custom Code

Velo code runs in a sandboxed iframe. If you push to `window.dataLayer` from Velo page code, you are pushing to the Velo iframe's `dataLayer`, not the parent page's `dataLayer` where GTM is listening. To bridge this gap, use `postMessage`:

```javascript
// In Velo page code
import wixWindow from 'wix-window';

$w.onReady(function () {
    $w('#submitButton').onClick(() => {
        // Send message to parent window where GTM lives
        wixWindow.postMessage({
            type: 'analytics_event',
            event: 'generate_lead',
            form_name: 'Contact Form'
        }, '*');
    });
});
```

Then in a Custom Code entry (Body - end, all pages), listen for these messages:

```html
<script>
window.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'analytics_event') {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': event.data.event,
            'form_name': event.data.form_name
        });
    }
});
</script>
```

This two-step pattern is necessary for any Velo-to-GTM communication. Direct `dataLayer.push()` from Velo code will silently fail to reach GTM.

## Wix Stores (eCommerce) Tracking

Wix Stores provides built-in eCommerce analytics visible in the Wix Dashboard, but the data stays inside Wix. For GA4 Enhanced Ecommerce, you need to extract product data using Velo and push it to the dataLayer.

### Product Page View

```javascript
// Product page code (Velo)
import wixWindow from 'wix-window';

$w.onReady(function () {
    $w('#productPage1').getProduct()
        .then((product) => {
            wixWindow.postMessage({
                type: 'analytics_event',
                event: 'view_item',
                ecommerce: {
                    currency: product.currency || 'USD',
                    value: product.discountedPrice || product.price,
                    items: [{
                        item_id: product.sku || product._id,
                        item_name: product.name,
                        price: product.discountedPrice || product.price,
                        item_category: product.productType,
                        quantity: 1
                    }]
                }
            }, '*');
        })
        .catch((err) => {
            console.error('Failed to get product data for analytics:', err);
        });
});
```

### Add to Cart

Wix Stores does not fire a DOM event when a product is added to the cart through the default "Add to Cart" button. The button is rendered inside a Wix widget that you cannot directly attach event listeners to from Velo in all cases. One workaround is to use the `wix-stores` cart API to detect cart changes:

```javascript
// Site-level code (masterPage.js in Velo)
import wixStores from 'wix-stores';
import wixWindow from 'wix-window';

wixStores.onCartChanged((cart) => {
    if (cart.totals.quantity > 0) {
        const lastItem = cart.lineItems[cart.lineItems.length - 1];
        wixWindow.postMessage({
            type: 'analytics_event',
            event: 'add_to_cart',
            ecommerce: {
                currency: cart.currency || 'USD',
                value: lastItem.totalPrice,
                items: [{
                    item_id: lastItem.sku || lastItem.productId,
                    item_name: lastItem.name,
                    price: lastItem.price,
                    quantity: lastItem.quantity
                }]
            }
        }, '*');
    }
});
```

This fires on every cart change, not just additions. If the user updates quantity or removes an item, `onCartChanged` fires again. You need logic to differentiate additions from removals if you want accurate `add_to_cart` vs `remove_from_cart` events. Track the previous cart state and compare.

## Consent and Cookie Banners

### Wix's Built-In Cookie Banner

Wix includes a GDPR-compliant cookie banner that can be enabled from Dashboard > Settings > Cookie Banner. When enabled, Wix categorizes cookies into Essential, Functional, Analytics, and Advertising, and blocks non-essential cookies until the visitor consents.

For Custom Code scripts, Wix will delay injection of scripts you tag as requiring consent. When adding Custom Code, you can assign it to a consent category. If the visitor has not consented to that category, the script will not load.

### Consent State in Velo

You can check and react to consent changes programmatically:

```javascript
// Site-level code (masterPage.js in Velo)
import { onConsentPolicyChanged, getCurrentConsentPolicy } from 'wix-window-frontend';

// Check initial consent state
const policy = getCurrentConsentPolicy();
if (policy.analytics) {
    // Analytics consent granted, safe to fire tracking
}

// React to consent changes
onConsentPolicyChanged((event) => {
    if (event.policy.analytics) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': 'consent_update',
            'analytics_consent': 'granted'
        });
    }
});
```

If you use Google Consent Mode, check in Tag Manager's preview whether the consent signals change when a visitor answers the banner.

## Wix Limitations for Analytics

These cannot be configured away:

**No HTTP header access.** You cannot set or read custom HTTP response headers. Content Security Policy headers, CORS headers, and cache-control directives are managed entirely by Wix. This limits your ability to implement certain security-oriented tracking configurations.

**Closed checkout flow.** The Wix Stores checkout sequence does not allow Custom Code injection. Checkout events come from Wix's own [event list](doc:wix/reference/events).

**No direct DOM access to Wix widgets.** Many Wix components (galleries, forms, stores widgets) render inside iframes or shadow DOM structures that Custom Code cannot reach. Velo provides API methods for some of these widgets, but not all.

**Script execution order is not guaranteed.** Multiple Custom Code entries at the same placement (e.g., two scripts both in Head) do not have a guaranteed execution order. If script B depends on script A, you cannot reliably ensure A loads first. Combine them into a single Custom Code entry or use event-driven initialization.
