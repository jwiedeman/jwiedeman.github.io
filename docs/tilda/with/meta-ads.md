---
title: Meta Ads on Tilda
summary: Tilda can send form leads and cart payments to Meta from its own server, switched on form by form.
status: imported
sources:
  - https://help.tilda.cc/facebook-pixel
  - https://help.tilda.cc/tips/javascript
---

The two halves are set up in different places.

**Pixel (browser).** Tilda's guide has you paste Meta's base code into the [site head field](doc:tilda/setup/add-scripts) and republish all pages.

**Conversions API (server).**

1. In Meta Events Manager, copy the Pixel ID and generate an access token.
2. In Tilda, open **Site Settings > Forms > Facebook Conversion API**, enter both and save. Tilda sends one test Lead from the `tilda.cc` domain. Ignore it in your results.
3. Open the **Content** of each form that should report, and select the Facebook Conversion API receiver.

Step 3 is easy to miss. A form without that checkbox sends nothing from the server.

## What is sent

| Event | From the server |
|---|---|
| Lead | A form with the receiver selected is submitted |
| Purchase | A cart payment |
| Page and product views | Not sent |

Server events keep working when a browser blocks the Pixel, but Meta needs the Pixel for audiences based on page visits.

## Check for double leads

Tilda's pages also report form submissions to a Pixel in the browser. Its script library includes one that turns this off. With both running, a lead can reach Meta twice. Tilda's documentation does not say whether the two share an event ID.

Submit one test form and look in Events Manager. If one submission shows as two leads, use Tilda's script to disable the browser copy, or clear the receiver on the form.
