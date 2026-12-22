---
title: Miva
summary: An ecommerce platform for large and complex catalogs, with its own template language, live and test branches of the theme, and a managed list of scripts.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.miva.com/
    quotes:
      - 'built specifically for merchants managing large or complex product catalogs'
      - 'You can manage B2B and DTC operations from a single admin'
  - url: https://www.miva.com/press/miva-merchant-rebrands-takes-over-sony-and-yahoos-former-rancho-bernardo-offices
    quotes:
      - 'Miva was founded in 1997'
      - 'launched Miva Merchant, a popular online store creation platform'
      - 'the company will now be known as Miva'
  - url: https://docs.miva.com/developer/developer-training/introduction-to-miva/architecture-ecosystem/
    quotes:
      - 'Server-side logic is implemented in MivaScript'
      - 'MivaScript, which is a powerful proprietary scripting language developed by Miva'
      - 'user permissions, are not isolated at the store level but are shared across the domain'
      - 'Modules must be written in MivaScript'
  - url: https://docs.miva.com/developer/developer-training/admin-overview/user-interface/frameworks/
    quotes:
      - 'The Shadows Framework is a modern, responsive framework included with Miva'
  - url: https://docs.miva.com/developer/developer-training/admin-overview/user-interface/branch-management/
    quotes:
      - 'A branch is an isolated copy of your store''s templates and assets.'
      - 'The branch currently serving live traffic to your customers'
      - 'A preview URL (using a BranchKey query parameter)'
  - url: https://docs.miva.com/developer/developer-resources/miva-feature-documentation/integrating-page-builder/
    quotes:
      - 'Page Builder is available on every Miva store.'
  - url: https://docs.miva.com/mm5/merchant.mvc?Screen=PROD&Product_Code=default-http-https-pages
    quotes:
      - 'Checkout: Customer Information'
      - 'Checkout: Shipping/Payment Selection'
      - 'Checkout: Payment Information'
  - url: https://docs.miva.com/developer/developer-training/development-foundation/native-parameters/
    quotes:
      - 'https://yourstore.com/mm5/merchant.mvc?Screen=PROD&Product_Code=PRODUCT123'
  - url: https://www.miva.com/enterprise
    quotes:
      - 'With Miva''s SaaS ecommerce platform, you avoid the burden of owning and maintaining infrastructure'
  - url: https://www.miva.com/pricing
    quotes:
      - 'Get Miva ecommerce platform pricing information. Please tell us a little bit about your business.'
  - url: https://docs.miva.com/mm5/merchant.mvc?Screen=PROD&Product_Code=admin-user-lics
    quotes:
      - 'As of Miva Merchant Version 9.0003, there are three types of admin user licenses'
---

Miva is an ecommerce platform aimed at merchants with large or complicated catalogs, and one admin can run both wholesale and direct sales.[^1] The company dates from 1997. The product was long called Miva Merchant, and that name still appears in older guides.[^2]

Miva sells it as a hosted service.[^9] It does not publish prices: the pricing page is a contact form.[^10]

## Terms you will meet

| Term | Meaning |
|---|---|
| MivaScript | Miva's own programming language. Modules, which are Miva's plugins, have to be written in it[^3] |
| Shadows | The theme framework included with Miva[^4] |
| Page Builder | The visual page editor, present on every store. Its blocks are called Flex Components[^6] |
| Branch | A separate copy of the templates and assets. The primary branch is the live store, and every other branch has a preview address containing `BranchKey`[^5] |
| Resource | A script or stylesheet that Miva manages for you. See [Add scripts and tags](doc:miva/setup/add-scripts) |

## Page codes

Every page has a short code, used when you assign a script to a page or write a template condition. The most useful ones:[^7]

| Code | Page |
|---|---|
| `SFNT` | Storefront, the home page |
| `CTGY` | Category |
| `PROD` | Product |
| `BASK` | Basket |
| `OCST` | Checkout: customer information |
| `OSEL` | Checkout: shipping and payment selection |
| `OPAY` | Checkout: payment information |
| `INVC` | Invoice, the order confirmation |

The code is visible in Miva's long addresses, as `Screen=PROD` in `/mm5/merchant.mvc?Screen=PROD&Product_Code=PRODUCT123`.[^8]

## Good to know first

- Stores can share a domain, and admin users are shared across it, not kept per store.[^3] See [Roles and permissions](doc:miva/admin/roles).
- Templates run on the server.[^3] A tag that needs an order number or a product code gets it from a Miva template variable, so [Google Tag Manager on Miva](doc:miva/with/google-tag-manager) starts from a data layer that Miva supplies.
- Check the date of any guide. Some of Miva's public reference pages still describe version 9 screens.[^11]
