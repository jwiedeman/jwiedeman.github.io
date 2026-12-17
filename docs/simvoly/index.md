---
title: Simvoly
summary: Simvoly is a hosted builder for websites, sales funnels and online shops, also sold under other companies' brands.
status: imported
---

Simvoly is a hosted drag-and-drop builder for websites, sales funnels, online shops and memberships. It started in Varna, Bulgaria, in 2016. Agencies can resell it under their own name, so a site may run on Simvoly while the login page shows another brand.

It suits small businesses and agencies that want pages, funnels, email and payments in one subscription. You cannot move a site to another host or edit its source code. Its public help is thin, so expect to ask support.

To add tracking code, see [Add scripts and tags](doc:simvoly/setup/add-scripts).

## Platform-Specific Considerations

**Checkout Tracking**: Simvoly's e-commerce checkout may redirect to a third-party payment processor. Track the checkout initiation on the Simvoly page, then use the success/thank-you page for conversion confirmation. Do not rely on tracking events firing during the payment redirect.

**White Label Support**: Simvoly offers white-label reselling. White-labeled sites use the reseller's domain and branding but the same underlying platform. Analytics implementation is identical regardless of white-label status.
