---
title: Spree Commerce
summary: An open-source commerce backend, headless since version 6, with a ready-made Next.js storefront.
status: imported
---

Spree is an open-source commerce platform started in 2007. Version 6 changed what it is, so check the version before you follow any guide:

| | Spree 4 and 5 | Spree 6 |
|---|---|---|
| Shape | One Ruby on Rails application | An API backend that runs in Docker |
| Storefront | Rendered by Rails | A separate Next.js application, or anything that uses the Store API |
| Admin | Rendered by Rails | A separate React dashboard |
| API | v2 | v3 (Store, Admin and Seller APIs) |

Most tutorials describe version 4 or earlier. View overrides with Deface, ERB layouts and Ruby decorators do nothing to a Spree 6 storefront, because Ruby no longer renders it.

It suits teams with developers who want to own their storefront code or run a marketplace, wholesale and retail on one backend. A merchant without developers is better served by a hosted store.

To add scripts, see [add scripts and tags](doc:spree-commerce/setup/add-scripts). Product and order events for Google are built in: see [Google Tag Manager on Spree](doc:spree-commerce/with/google-tag-manager).
