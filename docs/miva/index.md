---
title: Miva
summary: Hosted ecommerce platform for established stores, with its own server-side template language.
status: imported
---

Miva, long known as Miva Merchant, is an online store platform from San Diego. It is aimed at stores with complicated catalogs, pricing or wholesale accounts. It is older and much less common than Shopify or WooCommerce, so there are fewer developers and extensions.

## How it works

- **Templates.** Pages are built with Miva's template language. `<mvt:if>` and `<mvt:foreach>` control the page, and entities such as `&mvte:product:name;` print values. `mvte` encodes for HTML, `mvtj` for JavaScript, and `mvt` prints the raw value.
- **Page codes.** Every page has a short code: `SFNT` storefront, `CTGY` category, `PROD` product, `BASK` basket, `OCST`, `OSEL` and `OPAY` for checkout, and `INVC` for the order confirmation.
- **Frameworks.** Most stores start from a ready-made theme framework such as Shadows.
- **PageBuilder.** A visual editor for content areas, for staff who do not write templates.
- **Branches.** Changes can be prepared in a copy of the store's templates before going live.
- **MivaScript.** The programming language behind the platform, used for custom modules.
- **JSON API.** Gives outside systems access to products, customers and orders.

## Who it suits

Established merchants with unusual pricing, large option sets or business customers, and with a budget for a Miva developer.

## When to choose something else

- You want to run the store without a developer.
- You rely on a wide choice of third-party apps.
- The catalog is small and simple. Cheaper platforms cover it.

## Working with templates

When you put a value inside JavaScript, use the `mvtj` form. The raw form breaks the script as soon as a product name contains a quotation mark.

Product values exist only where the page loads a product. A template copied from `PROD` to another page prints blanks, not an error.
