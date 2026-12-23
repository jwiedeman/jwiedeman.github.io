---
title: Events not firing
summary: Find where a storefront event gets lost, from a blocked script or an event nobody listed to an order type that raises a different event.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=4c58da0fd1a54813ac3706b5d48a2a4e.html
    quotes:
      - "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdns.gigya.com;"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/feature-libs/tracking/tms/core/services/tms.service.ts
    quotes:
      - "if (!collectorConfig.collector) {"
      - "if (isDevMode()) {"
      - "as the collector is not defined."
      - "collectorConfig.events?.map((event) => this.eventsService.get(event)) ||"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=01acb199e17c4d6a8a3805e50898461d.html
    quotes:
      - "receives all page events"
      - "eventService.get(HomePageEvent).subscribe(...), eventService.get(CartPageEvent).subscribe(...)"
      - "at once may have significant effects on performance"
      - "you will get emissions from all of the child page events"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/core-libs/core/src/event/event.service.ts
    quotes:
      - "is not a valid event type. Please provide a class reference."
      - "stored by the event type class"
      - "get<T>(eventType: AbstractType<T>): Observable<T>"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=470e0f3c305044cc8a7c26d0c3bee5be.html
    quotes:
      - "But a valid event stream should emit a value only when the actual event happens."
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/feature-libs/cart/base/root/events/cart.events.ts
    quotes:
      - "static readonly type = 'CartAddEntryEvent';"
      - "static readonly type = 'CartAddEntrySuccessEvent';"
      - "static readonly type = 'CartAddEntryFailEvent';"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/feature-libs/order/root/events/order.events.ts
    quotes:
      - "Indicates that a user has successfully placed an order."
      - "static readonly type = 'ReplenishmentOrderScheduledEvent';"
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/core-libs/storefront/events/product/product-page.events.ts
    quotes:
      - "Indicates that a user visited a product details page."
      - "Indicates that a user visited a category page."
      - "and that the search results have been retrieved."
  - url: https://github.com/SAP/spartacus/blob/2db8cb96f5361cb59c2d95ef80438df4630344f9/core-libs/storefront/events/navigation/navigation.event.ts
    quotes:
      - "Indicates that a user navigated to an arbitrary page."
  - url: https://learning.sap.com/courses/sap-commerce-cloud-developer/recognizing-deprecations-and-removals_fac2d978-e9af-44b7-8691-24be86efdfa1
    quotes:
      - "The deprecated event-tracking extensions are planned for removal in Q4 2028."
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=33812507&buildNo=2098&file_path=05c7f6d6c2de477f86467f47980e90e9.html
    quotes:
      - "On each request, this process bootstraps the Angular application"
      - "this subscription remains pending, even after the app is destroyed, and this causes a memory leak"
order: 2
---

First find out whether the storefront raises the event at all. Everything below is for Composable Storefront. The [general guide](doc:concepts/tracking/events-not-firing) covers faults that can happen on any site.

## See what the storefront raises

All storefront events inherit from one class, so in a development build you can print every one:

```typescript
import { inject } from '@angular/core';
import { CxEvent, EventService } from '@spartacus/core';

// In the constructor of a service that is created when the app starts
inject(EventService).get(CxEvent).subscribe((e) => console.log(e));
```

Remove it afterwards. SAP warns that listening to everything can slow the storefront noticeably.[^3]

- **The event is printed, but your tool does not get it:** go to the next section.
- **The event is not printed:** go to [the storefront raised a different event](#the-storefront-raised-a-different-event).

## The event exists but does not arrive

1. **The tag is blocked.** Look in the Console for a Content-Security-Policy message. The default policy on SAP's Frontend Hosting Portal allows no outside script host except `cdns.gigya.com`.[^1] [Allow the host](doc:sap-commerce-cloud/setup/add-scripts#allow-the-scripts-host).
2. **The event is not in the list.** The built-in tag module sends only the classes named in `events`.[^2]
3. **There is no collector.** If you forget `GtmModule` or `AepModule` and set no collector yourself, the module skips that tag manager. It writes a warning in a development build and nothing in production.[^2]
4. **Tag Manager has it, but no tag fires.** The event has arrived without an `event` name. [Map it first](doc:sap-commerce-cloud/with/google-tag-manager#turn-the-events-into-something-tag-manager-can-use).

## Your own listener stays silent

**It uses a name instead of a class.** Events are looked up by class.[^4] A name in quotes finds nothing, and TypeScript should reject it unless the type check was bypassed. Import the class and pass that.

**It starts too late.** An event is sent once, when it happens, and is not repeated for someone who subscribes afterwards.[^5] A listener inside a component misses whatever came before the component existed. Subscribe in a service that starts with the app, and avoid `take(1)`, which stops after the first event. Unsubscribe in the service's own `ngOnDestroy`. On the rendering server the app starts anew for every request, so a subscription left open leaks memory.[^11]

## The storefront raised a different event

| You expected | What happens |
|---|---|
| A product added to the cart | `CartAddEntryEvent` is the attempt. `CartAddEntrySuccessEvent` or `CartAddEntryFailEvent` follows. Track the success[^6] |
| A purchase | `OrderPlacedEvent`. An order set up to repeat raises `ReplenishmentOrderScheduledEvent` instead, so B2B stores lose those orders if they listen only for the first[^7] |
| A product, category or search page | `ProductDetailsPageEvent`, `CategoryPageResultsEvent` or `SearchPageResultsEvent`, with the page's data[^8] |
| The home page or the cart page | `HomePageEvent` or `CartPageEvent`[^3] |
| Any other page | `NavigationEvent`, which fires for every page[^9] |

`NavigationEvent` overlaps with the page events. If you send a page view for both, product pages count twice.

If your developers replaced a standard component or service with their own, the event it raised may have gone with it. Compare with an unmodified page.

## Accelerator sites

None of these events exist in the JSP storefront. Its tracking is whatever your templates print, so check the page source. If your reports come from the backend's own event-tracking extensions, plan a replacement: SAP intends to remove them in the fourth quarter of 2028.[^10]
