---
title: Common problems
summary: Symptom, cause and fix for the Shopify problems that come up most, from missing tracking to lost customizations.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/testing
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/app-pixels
  - https://help.shopify.com/en/manual/your-account/users/users-plan-requirements
  - https://shopify.dev/docs/storefronts/themes/architecture/layouts
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/audit-remove-third-party-scripts
  - https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation
  - https://shopify.dev/docs/storefronts/themes/architecture/limits
order: 1
---

## Tracking

| Symptom | Likely cause | Fix |
|---|---|---|
| Purchases stopped in 2025 or 2026 | The script was in **Additional scripts** or `checkout.liquid`, which Shopify shut down | Move it to [a pixel](doc:shopify/setup/add-scripts) |
| No events at all from a pixel | Not connected, or waiting for consent | [Events not firing](doc:shopify/troubleshoot/events-not-firing) |
| Everything is counted twice | Two copies of the same tool | Check the theme, custom pixels, apps and GTM. See the page for [GA4](doc:shopify/with/google-analytics#events-counted-twice), [GTM](doc:shopify/with/google-tag-manager#events-counted-twice) or [Meta](doc:shopify/with/meta-ads#events-counted-twice) |
| Analytics shows fewer orders than Shopify | Refused consent, ad blockers, orders made outside checkout | Expected. [Why](doc:shopify/with/google-analytics#why-ga4-shows-fewer-orders-than-shopify) |
| `gtag` or `fbq is not defined` in a pixel | The pixel cannot see functions from the theme | Load the library inside the pixel |
| Tracking disappeared after a redesign | The code was in the old theme | Add it to the new one, and switch app embeds on again |

## Theme

| Symptom | Likely cause | Fix |
|---|---|---|
| `theme.liquid` cannot be saved | `{{ content_for_header }}` or `{{ content_for_layout }}` is missing | Put it back |
| The store broke after a code edit | A mistake in a Liquid file | Open the file, use **Timeline**, then **Revert contents** |
| Customizations are gone after an update | The update is a new copy of the theme without your edits | Publish the old copy again, then [move the edits over](doc:shopify/use/themes#what-editing-code-costs-you) |
| No more sections or blocks can be added | 25 sections per template, 50 blocks per section | Combine some. See [limits](doc:shopify/reference/limits) |
| Prices are 100 times too big | Liquid prices are in hundredths | [Liquid mistakes](doc:shopify/use/liquid#common-mistakes) |

## Apps

| Symptom | Likely cause | Fix |
|---|---|---|
| An app was installed but nothing shows | Its embed or block is off | Turn it on in **[[fact:shopify#app_embeds_path]]** |
| A removed app still loads scripts | It left code in the theme | [Clean up](doc:shopify/use/apps#remove-an-app-completely) |
| An app's storefront feature will stop on [[fact:shopify#script_tags_end]] | It uses script tags | Ask the developer, or replace the app |
| The store is slow or jumps about | App scripts, large images | [Slow pages](doc:shopify/troubleshoot/slow-loading), [layout shift](doc:shopify/troubleshoot/layout-shift) |

## Access

| Symptom | Likely cause | Fix |
|---|---|---|
| A user cannot be added | The Basic plan has no places, or the plan is full | [Plans](doc:shopify/admin/plans), or a [collaborator account](doc:shopify/admin/collaborators) |
| An agency suddenly cannot log in | No login for [[fact:shopify#collaborator_expiry]] | Reactivate them |
| Staff were locked out after a plan change | The new plan allows fewer users | Remove some, or move back up |

## Finding the cause of something else

1. Open the store in a private window. If the problem is gone, it was your browser or an extension.
2. Preview an untouched copy of a Shopify theme such as Dawn. If the problem is gone, it is in your theme.
3. On a duplicate of your theme, turn app embeds off one at a time.
4. Read the browser console. The file name in an error usually names the app.
