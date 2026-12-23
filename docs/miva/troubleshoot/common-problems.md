---
title: Common problems
summary: Why a change is not live, why a template edit vanished, why a script breaks on some products, and what the API's access_denied messages mean.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.miva.com/developer/developer-training/admin-overview/user-interface/branch-management/
    quotes:
      - 'The branch you are currently editing in the admin interface'
      - 'The Branch Status Box is located in the upper-left corner of the User Interface panel.'
      - 'Only the changesets you explicitly select are applied'
      - 'Restore any template to an earlier state'
      - 'Each version includes a timestamp, author, and diff view highlighting what changed'
      - 'https://yourdomain.com/storefront.html?BranchKey=<unique_branch_key>'
  - url: https://docs.miva.com/developer/developer-training/pages-items/pages-overview/
    quotes:
      - 'changes in Point-and-Click mode may overwrite customizations made in Advanced mode'
  - url: https://docs.miva.com/developer/developer-resources/miva-feature-documentation/integrating-page-builder/
    quotes:
      - 'editing a hardcoded CSS or JS file in a branch immediately affects the live site'
      - 'Deleting a Resource Group in a development branch removes it from production immediately.'
  - url: https://docs.miva.com/developer/developer-training/template-language/core-syntax-fundamentals/entities_encoding/
    quotes:
      - 'Depending on the items assigned to a page, different entities become accessible'
      - 'preventing syntax errors in the JavaScript object'
      - 'Encodes special characters into their HTML entity equivalents.'
  - url: https://docs.miva.com/developer/developer-training/pages-items/items-overview/
    quotes:
      - 'To use an item within a template, it must first be assigned to the corresponding page.'
      - 'Starting with Miva Version 10.08.00, item assignments are branch-specific.'
      - 'Open the Items tab.'
  - url: https://docs.miva.com/developer/developer-resources/json-api/troubleshooting/
    quotes:
      - 'if you do not pass the Miva X-Miva-API-Authorization header or its name is incorrect, no response will be given'
      - 'IP address is not whitelisted'
      - 'This message will appear when the function has not been assigned to the token.'
      - '"error_message": "Timestamp outside configured window"'
      - '"error_message": "Invalid request signature"'
      - '"error_message": "API token is disabled"'
      - 'Your request must use http method type of "POST".'
      - 'Your request must pass a content type of "application/json"'
      - 'Access Token does not have sufficient privileges'
  - url: https://docs.miva.com/developer/developer-resources/json-api/concepts/timeouts-and-limits/
    quotes:
      - 'Default timeout in most Miva stores is 60 seconds.'
      - 'X_MIVA_API_TIMEOUT'
  - url: https://docs.miva.com/release-notes/miva10/miva-10-13-00-feature-list/
    quotes:
      - 'one must also assign privileges to it before it can be used'
  - url: https://docs.miva.com/release-notes/miva26/miva-26-02-00-feature-list/
    quotes:
      - 'Page Cache now automatically updates cache keys when related product, category, or page content changes.'
order: 1
---

A script that never appears on the page has its own checklist in [Add scripts and tags](doc:miva/setup/add-scripts#if-it-does-not-appear). For missing or wrong analytics events, see [Google Analytics on Miva](doc:miva/with/google-analytics#why-the-numbers-look-odd).

## My change is not on the live store

Look at the Branch Status Box, in the upper-left corner of the User Interface panel. It names the branch you are editing, which may not be the live one. Merging copies only the changesets you select, so one you missed stays behind.[^1]

To see a branch as a shopper would, use its preview address, which ends in `?BranchKey=` and a code.[^1] If you are testing on that address, remember that customers are not.

If the branch is right, suspect the page cache. Since version 26.02, editing a product, a category or a page makes Miva build a fresh copy.[^9] On an older version, clear the cache after a change that matters. [Slow loading](doc:miva/troubleshoot/slow-loading#is-the-page-cached) shows how to tell whether a page came from the cache.

## A change went live too early

Two things ignore branches:[^3]

- **Files linked directly in a template.** The branch and the live store share the file, so an edit shows at once. Make a copy under a new name and link the branch to that.
- **Resource groups.** Deleting one in a branch deletes it on the live store.

## A template edit disappeared

Some templates have two editors, Point-and-Click and Advanced. Saving in Point-and-Click can overwrite code written in Advanced.[^2] Agree on one editor per page, and use the template's version history to see who saved it and when, and to restore an earlier copy.[^1]

## A script breaks on some products

The usual cause is a quote mark in the product name. `&mvt:` prints the raw value, and `&mvte:` prints HTML codes such as `&quot;`. Inside JavaScript or JSON use `&mvtj:`, which escapes the value correctly.[^4]

## A template variable prints nothing

Variables come from items, and an item has to be assigned to the page.[^4] Go to **User Interface → Templates**, open the page and look at its **Items** tab. Since version 10.08 these assignments belong to a branch, so an item can be present in one and missing in another.[^5]

## The API says access_denied

Read `error_message`, which names the cause.[^6]

| Message | What to check |
|---|---|
| Function not assigned to token | Give the token that function, or a group that includes it. A new token has no permissions[^8] |
| Invalid request signature | The signing key, or a missing signature |
| Timestamp outside configured window | The clock on your server |
| API token is disabled | The token's settings |
| Access denied | The token and its permissions, the caller's IP address, or the content type, which must be `application/json` |

No reply at all means the `X-Miva-API-Authorization` header is missing or misspelled. Requests must use `POST`.[^6]

If a large request stops partway, it may have hit the time limit, which is 60 seconds on most stores. Send the `X_MIVA_API_TIMEOUT` header with a higher number, or split the work.[^7]
