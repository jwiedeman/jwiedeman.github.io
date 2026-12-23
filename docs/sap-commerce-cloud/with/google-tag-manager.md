---
title: Google Tag Manager on SAP Commerce Cloud
summary: Composable Storefront has a built-in Tag Manager module that pushes storefront events, in its own format, to the data layer.
status: proven
checked: 2026-12-22
sources:
  - url: https://sap.github.io/spartacus-docs/tag-management-system/
    quotes:
      - "This feature is introduced with version 3.2 of the Spartacus libraries."
      - "CartAddEntrySuccessEvent, CartRemoveEntrySuccessEvent, provideConfig, } from '@spartacus/core';"
      - "Spartacus supports running multiple tag manager integrations in parallel, and you can decide which events should be collected"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/feature-libs/tracking/tms/gtm/services/gtm-collector.service.ts
    quotes:
      - "if (config.gtmId) {"
      - "j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;"
      - "windowObject[dataLayerProperty].push(event);"
      - "windowObject[dataLayerProperty] = windowObject[dataLayerProperty] ?? [];"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/feature-libs/tracking/tms/core/services/tms.service.ts
    quotes:
      - "if (!this.windowRef.isBrowser()) {"
      - "collectorConfig.events?.map((event) => this.eventsService.get(event)) ||"
      - "event = collector.map?.(event) ?? event;"
      - "if (collectorConfig.debug) {"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/feature-libs/cart/base/root/events/cart.events.ts
    quotes:
      - "static readonly type = 'CartAddEntrySuccessEvent';"
      - "quantityAdded?: number;"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=29d58d0df69a4afba0e08923f5d784d7.html
    quotes:
      - "you want to have control over the"
      - "is only available for GTM"
      - "It should only be enabled in development mode."
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/feature-libs/cart/base/core/store/effects/cart-entry.effect.ts
    quotes:
      - "...(cartModification as Required<CartModification>),"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/feature-libs/order/root/events/order.events.ts
    quotes:
      - "Indicates that a user has successfully placed an order."
      - "Indicates that a user has successfully placed scheduled an order."
      - "static readonly type = 'ReplenishmentOrderScheduledEvent';"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/feature-libs/order/root/model/order.model.ts
    quotes:
      - "deliveryAddress?: Address;"
      - "paymentInfo?: PaymentDetails;"
      - "user?: Principal;"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=4c58da0fd1a54813ac3706b5d48a2a4e.html
    quotes:
      - "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdns.gigya.com;"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/feature-libs/smartedit/root/services/smart-edit-launcher.service.ts
    quotes:
      - "Indicates whether Spartacus is launched in SmartEdit"
      - "isLaunchedInSmartEdit(): boolean"
---

Composable Storefront (Spartacus) has included a tag management module since Spartacus 3.2.[^1] It loads the container and pushes the storefront events you choose to `dataLayer`.[^2] It is part of the Angular storefront, so an Accelerator site needs the ordinary snippet in its templates.

```typescript
import { NgModule } from '@angular/core';
import { CartAddEntrySuccessEvent } from '@spartacus/cart/base/root';
import { provideConfig } from '@spartacus/core';
import { NavigationEvent } from '@spartacus/storefront';
import { BaseTmsModule, TmsConfig } from '@spartacus/tracking/tms/core';
import { GtmModule } from '@spartacus/tracking/tms/gtm';

@NgModule({
  imports: [BaseTmsModule.forRoot(), GtmModule],
  providers: [
    provideConfig({
      tagManager: {
        gtm: {
          gtmId: 'GTM-XXXXXXX',
          events: [NavigationEvent, CartAddEntrySuccessEvent],
        },
      },
    } as TmsConfig),
  ],
})
export class TagManagerModule {}
```

The samples on this page were checked against the source code of release 221121.21 but not run in a store. Import paths for event classes have moved between releases: in version 4.3, `CartAddEntrySuccessEvent` came from `@spartacus/core`.[^1] If a path does not resolve, look the class up in your installed version.

## What to know

- **No storefront events are sent by default.** Only classes listed in `events` reach the data layer.[^3]
- **`gtmId` loads the container.** Leave it out if the snippet is already in `index.html`, or the container loads twice. Without it the module still fills `dataLayer`.[^5]
- **Events arrive in SAP's shape.** The collector pushes the storefront event object as it is.[^2] The event's name is a static property of its class,[^4] so the pushed object has no `event` key for a Custom Event trigger to match, and no GA4 `items` array.
- **It runs only in the browser**,[^3] so server-side rendering does not produce duplicates.
- **SAP's own hosting may block it.** The default Content-Security-Policy on the Frontend Hosting Portal does not list `www.googletagmanager.com`.[^9] [Add the host](doc:sap-commerce-cloud/setup/add-scripts#allow-the-scripts-host), and the [other hosts Tag Manager needs](doc:google-tag-manager/setup/content-security-policy).
- `debug: true` logs each event to the console, before your own mapping is applied.[^3] SAP says to use it in development only.[^5]

## Turn the events into something Tag Manager can use

Extend the collector and add a `map` method. The module calls it on every event before the push.[^3]

```typescript
import { Injectable } from '@angular/core';
import { CartAddEntrySuccessEvent } from '@spartacus/cart/base/root';
import { CxEvent } from '@spartacus/core';
import { GtmCollectorService } from '@spartacus/tracking/tms/gtm';

@Injectable({ providedIn: 'root' })
export class MappedGtmCollector extends GtmCollectorService {
  map<T extends CxEvent>(event: T): T | object {
    if (event instanceof CartAddEntrySuccessEvent) {
      return {
        event: 'add_to_cart',
        ecommerce: {
          items: [{
            item_id: event.productCode,
            quantity: event.quantityAdded ?? event.quantity,
          }],
        },
      };
    }
    return event;
  }
}
```

Then set `collector: MappedGtmCollector` beside `gtmId`.

Use `quantityAdded` when it is there. The backend's answer is copied over the original request, so `quantity` in the success event is the backend's number and not necessarily what the shopper asked for.[^6]

## Orders

Two things go wrong with `OrderPlacedEvent`:

- **It carries personal data.** The event holds the whole order, whose fields include the delivery address, the payment details and the user.[^8] Without a `map`, all of that lands in `dataLayer`, where every tag can read it. Send only the order number, value, currency and items.
- **It misses scheduled orders.** A replenishment order, which repeats on a schedule, raises `ReplenishmentOrderScheduledEvent` instead.[^7] On a B2B store, list both and decide whether the first scheduled order counts as a purchase.

## Leave SmartEdit out

The module does not check whether the page is open in SmartEdit, so editors' clicks are sent too. In your collector, inject `SmartEditLauncherService` from `@spartacus/smartedit/root` and store the result of `isLaunchedInSmartEdit()`[^10] when the collector is created. If it is true, return early from both `init` and `pushEvent`. Skipping only `init` causes an error, because that is where the data layer is created.[^2]

Adobe's tag manager works the same way through `AepModule`, and both can run at once with different event lists.[^1]
