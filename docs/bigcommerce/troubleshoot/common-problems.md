---
title: Common problems
summary: Symptoms that are particular to BigCommerce, such as stale pages, blocked crawlers, missed theme updates and refused API calls, with the cause of each.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.bigcommerce.com/developer/docs/storefront/stencil/getting-started/reverse-proxy
    quotes:
      - 'BigCommerce serves the canonical domain''s responses, including its default robots.txt file, which blocks crawlers'
      - 'Set the Host header to your vanity domain.'
      - 'The proxy is serving cached pages.'
      - 'If the page loads with updated data when you add the query string, a cache is involved.'
      - 'Caching these pages can show one shopper''s cart or account details to another shopper'
      - 'Storefront AJAX and API requests (/remote/v1/* and /api/storefront/*)'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Content-Delivery-Network
    quotes:
      - 'it may be cached locally on your browser rather than on the CDN itself'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Marketplace-Theme-Updates
    quotes:
      - 'Uploaded custom themes and copies of marketplace themes will not receive updates.'
      - 'If it has both actions, then it is a custom theme.'
      - 'If you are using an original marketplace theme that has only been customized using Page Builder, the theme will still receive updates.'
      - 'No, theme updates cannot be undone.'
      - 'make a copy of your current theme before updating'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Platform-Limits
    quotes:
      - 'Trial, Core, and Growth 20,000 150'
      - 'Scale 60,000 450'
      - 'errors indicate that you have exceeded the maximum number of requests'
      - 'In these instances, the specific field value is truncated to meet the limit.'
      - 'if you attempt a POST or PUT request with values that exceed a parameter''s limit'
      - 'Maximum SKUs or variants per product 600'
      - 'Maximum category name length 50 characters'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Data-Solutions
    quotes:
      - 'Improperly formatted code entered into one of the tools under Data Solutions can display as plain text on storefront pages.'
      - 'The Tracking Code option is still available'
      - 'we recommend removing any scripts from the Tracking Code field and migrating them into Script Manager instead'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Logging-Into-Your-Store
    quotes:
      - 'software may be configured to automatically clear cookies'
      - 'you may need to enable third-party cookies in your browser'
  - url: https://docs.bigcommerce.com/developer/docs/integrations/webhooks/overview
    quotes:
      - 'A webhook subscription becomes deactivated after 90 days of inactivity.'
      - 'any response outside the 200 range indicates the callback was not received'
      - 'After the final retry attempt (cumulatively 48 hours after the first delivery attempt), the webhook will be deactivated'
      - 'To reactivate the webhook, set is_active back to true using the Update a webhook endpoint.'
order: 1
---

For missing tags or orders in analytics, go to [events not firing](doc:bigcommerce/troubleshoot/events-not-firing). For speed, go to [slow loading](doc:bigcommerce/troubleshoot/slow-loading).

## Changes do not appear on the storefront

Open the page in a private window first. If it is right there, only your browser's copy was old.[^2]

If it is still old, find out whether the store runs behind its own proxy or CDN, such as a separate Cloudflare account. Add `?test=test` to the address. If that shows the new version, a cache is holding the old one, and you have to purge it at that provider.[^1]

Script Manager changes take [about 20 seconds](doc:bigcommerce/setup/add-scripts).

## Search engines are blocked, or links point to mybigcommerce.com

This is the usual sign of a proxy that sends the wrong `Host` header. BigCommerce uses that header to choose the storefront. If the proxy sends the `mybigcommerce.com` address, the store answers with that domain's `robots.txt`, which blocks crawlers.[^1]

Compare the two files:

```bash
curl https://www.example.com/robots.txt
curl https://store-abc123.mybigcommerce.com/robots.txt
```

If your own domain returns the second file, set the `Host` header to your own domain at the proxy.[^1] Check again after each certificate or routing change there.

## Shoppers see someone else's cart

Stop and purge the proxy's cache. Cart, checkout, account, login and wish list pages must never be cached there, and neither must `/api/storefront/*` and `/remote/v1/*`.[^1]

## The theme stopped getting updates

Only the original copy of a marketplace theme is updated. An uploaded theme or a copy is not. To tell which you have, open the theme's action menu: if it offers both **Edit theme files** and **Rename**, it is a custom theme.[^3]

Changes made in Page Builder do not cut a theme off from updates.[^3] So use Page Builder and Script Manager where they can do the job, and edit theme files only when they cannot. For a custom theme, a developer has to carry each update over by hand.

A theme update cannot be undone. Make a copy of the theme first.[^3]

## Code shows as text on the page

A tool under **[[fact:bigcommerce#data_solutions_path]]** holds badly formed code.[^5] Look first at the old Tracking Code field, left over from Universal Analytics. BigCommerce advises moving what is in it to Script Manager.[^5]

## An import or API call fails or loses data

- **Error 429:** too many requests. REST calls are limited to 150 per 30 seconds and 20,000 per hour on Trial, Core and Growth plans, and to 450 and 60,000 on Scale.[^4]
- **Error 403 on a write:** a value may be over a platform limit,[^4] such as more than 600 variants on a product or a category name over 50 characters.[^4]
- **Text cut short:** some fields save without a warning and drop what does not fit.[^4] Compare the length after an import.

## An integration stopped receiving orders

A reply outside the 200 range, or none, counts as a failed delivery. BigCommerce retries for about 48 hours and then switches the webhook off. It also switches off one that has been inactive for 90 days. Fix the receiving server, then set `is_active` back to `true` through the webhooks API.[^7] Webhooks also disappear when [the API account that made them is deleted](doc:bigcommerce/admin/access-overview#api-accounts-outlive-people).

## Login asks for a code every time, or just reloads

A code at each login usually means something clears your cookies when the browser closes. If the login page reloads with no message, third-party cookies may be blocked.[^6]
