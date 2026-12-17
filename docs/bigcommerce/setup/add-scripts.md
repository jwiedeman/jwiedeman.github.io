---
title: Add scripts and tags
summary: Use Script Manager, which covers storefront, checkout and order confirmation pages and follows the cookie banner.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.bigcommerce.com/articles/en_US/Knowledge/Using-Script-Manager
  - https://docs.bigcommerce.com/developer/docs/integrations/scripts
  - https://docs.bigcommerce.com/developer/docs/storefront/catalyst/guides/manually-installing-scripts
order: 1
---

1. Go to **[[fact:bigcommerce#script_manager_path]]**. With several storefronts, go to **Channels > Channel Manager** and click **Scripts** for the storefront.
2. Click **Create a script**.
3. Choose the placement, pages and category described below.
4. Set **Script type** to a URL and enter `https://example.com/tag.js`, or paste the code:

```html
<script async src="https://example.com/tag.js"></script>
```

5. Save. A change takes about 20 seconds to reach the store.

Your account needs the **Use Script Manager** permission.

| Setting | What to know |
|---|---|
| Placement | Header or footer. BigCommerce recommends footer for checkout and order confirmation, because some themes lack the header slot there. |
| Location | **Storefront pages** leaves out checkout and order confirmation. **All pages** includes them. **Checkout** and **Order confirmation** target one page each. |
| Script category | Essential, Analytics, Functional or Targeting/Advertising. The cookie banner uses this to hold scripts back. Uncategorized scripts count as Essential, so shoppers cannot refuse them. |

There is no setting for a single product or page. Check `location.pathname` in the script, or edit the theme template.

## Limits

- Each storefront can have 50 scripts made in the control panel, and each app 10 made through the API.
- An inline entry can hold up to five `<script>` tags.
- For a script installed by an app, you can change only the category or delete it.
- Site verification meta tags go in **[[fact:bigcommerce#data_solutions_path]] > Site Verification Tags**, not Script Manager.

## Checkout

Scripts load on checkout and order confirmation only with Optimized One-Page Checkout, the default for new stores.

Card rules (PCI DSS) require control over every script on a payment page. Add an integrity hash for each external script used there. A vendor that updates its file breaks the hash, and the browser then refuses to run it. For tags that change often, avoid the checkout page or ask the vendor for a fixed version.

## Themes and Catalyst

**Stencil themes** print these scripts where the templates contain `{{head.scripts}}` and `{{footer.scripts}}`. A custom theme without them shows nothing. Scripts can read store data with Handlebars. They do not render when you preview a theme with the Stencil CLI.

**Catalyst**, the Next.js storefront, also reads Script Manager from version 1.1, with differences:

- It loads only scripts set to **All pages** or **Storefront pages**. Scripts for order confirmation are ignored.
- Handlebars does not work.
- Moving between pages does not reload the document, so a script runs once per visit unless it watches for navigation.

Other headless storefronts need the script in their own code.

## Check that it works

Open the store in a private window and accept the cookie banner, then look for `tag.js` in the Network panel. Decline in a second window to confirm the category holds it back. Place a test order to check the last two pages.
