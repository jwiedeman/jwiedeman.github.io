---
title: Google Tag Manager on SAP Commerce Cloud
summary: Composable Storefront has a built-in Tag Manager module that pushes storefront events, in its own format, to the data layer.
status: reviewed
checked: 2026-12-16
sources:
  - https://sap.github.io/spartacus-docs/tag-management-system/
  - https://github.com/SAP/spartacus/blob/develop/feature-libs/tracking/tms/gtm/services/gtm-collector.service.ts
  - https://github.com/SAP/spartacus/blob/develop/feature-libs/tracking/tms/core/services/tms.service.ts
  - https://github.com/SAP/spartacus/blob/develop/feature-libs/cart/base/root/events/cart.events.ts
---

Composable Storefront (Spartacus) has included a tag management module since Spartacus 3.2, in the `@spartacus/tracking` library. It loads the container and pushes the storefront events you choose to `dataLayer`. The older Accelerator storefront does not have it.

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

Import paths for event classes have moved between releases. If one does not resolve, look the class up in your installed version.

## What to know

- **No storefront events are sent by default.** Only classes listed in `events` reach the data layer.
- **`gtmId` loads the container.** Leave it out if the snippet is already in `index.html`; with both, the container loads twice. Without it the module still fills `dataLayer`.
- **Events arrive in SAP's shape.** The collector pushes the storefront event object as it is. It has no `event` key, so a Custom Event trigger has nothing to match, and no GA4 `items` array.
- **It runs only in the browser**, so server-side rendering does not produce duplicates.
- `debug: true` logs each push to the console. Keep it out of production.

## Turn the events into something Tag Manager can use

Extend the collector and add a `map` method:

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
          items: [{ item_id: event.productCode, quantity: event.quantity }],
        },
      };
    }
    return event;
  }
}
```

Then set `collector: MappedGtmCollector` beside `gtmId`.

Adobe's tag manager works the same way through `AepModule`, and both can run at once with different event lists.
