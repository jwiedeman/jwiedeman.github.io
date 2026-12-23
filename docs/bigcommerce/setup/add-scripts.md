---
title: Add scripts and tags
summary: Use Script Manager, which covers storefront, checkout and order confirmation pages and follows the cookie banner.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Using-Script-Manager
    quotes:
      - 'go to Channels › Channel Manager and click Scripts under the Quick links menu for the storefront'
      - 'To add a new script, click Create a script.'
      - 'the Use Script Manager permission must be enabled on your user account'
      - 'Scripts have a cache time of 20 seconds'
      - 'Storefront pages — All pages, except for checkout or order confirmation pages.'
      - 'All pages — Includes storefront, checkout, order confirmation, and cart pages.'
      - 'Uncategorized scripts default to this category.'
      - 'This categorization is used by the storefront cookie consent banner.'
      - 'Shoppers cannot opt out of essential scripts.'
      - 'For third-party scripts, you can only update the Script category field in the Script Manager.'
      - 'Site verification HTML meta tags should be placed into the Site Verification Tags section of the control panel.'
      - 'If you enter code that is not wrapped in <script> tags or contains <noscript> tags, the script cannot be saved'
      - 'you must include at least 1 integrity hash for any scripts used to customize your payment pages'
      - 'the browser will fail to load the script with a network error'
      - 'The Script Manager supports Handlebars.'
      - 'Load Method (URL scripts only)'
      - 'The script will be fetched in parallel to parsing and evaluated as soon as it''s available.'
      - 'The script will execute in the order it appears on the page.'
  - url: https://docs.bigcommerce.com/developer/docs/integrations/scripts
    quotes:
      - 'Each app can have 10 API-created scripts'
      - 'Each channel can have 50 control panel-created scripts'
      - 'If you use inline scripts, you can include up to five <script> tags'
      - 'we recommend {{footer.scripts}} over {{head.scripts}} for the checkout, order_confirmation, and all_pages contexts'
      - 'Stencil templates must have the Handlebars expressions {{head.scripts}} and {{footer.scripts}} in the pages to render scripts.'
      - 'This is the default checkout type for all new Stencil stores.'
      - 'When you are using Stencil CLI to develop a theme locally, scripts added with the Scripts API will not render.'
      - 'My Account Product Compare Order Confirmation Page Payment Methods Login Contact Form'
      - 'Category Product Compare Page Contact Form Product Search'
      - 'Script support was added to Catalyst in version 1.1.'
      - 'Scripts in Catalyst do not support Handlebars templating.'
      - 'This means that scripts are not guaranteed to fire on every page navigation'
      - 'You can add up to five SRI hashes and remove hashes when they are no longer valid.'
      - 'authorized control panel users can change the consent category or entirely delete any script using Script Manager'
  - url: https://docs.bigcommerce.com/developer/docs/storefront/catalyst/guides/manually-installing-scripts
    quotes:
      - 'Catalyst fetches scripts that apply to All Pages or Storefront Pages and ignores other options, such as Order Confirmation.'
      - 'Catalyst does not automatically manage user consent'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Platform-Limits
    quotes:
      - 'Maximum script HTML length 65,535 characters'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Security-and-Privacy-Settings
    quotes:
      - 'Security settings can be accessed by going to Settings › Security & Privacy.'
      - 'displays a banner on your storefront, prompting shoppers for their consent to use cookies'
      - 'This setting is disabled by default.'
order: 1
---

1. Go to **[[fact:bigcommerce#script_manager_path]]**. With several storefronts, go to **Channels > Channel Manager** and click **Scripts** for the storefront.[^1]
2. Click **Create a script**.
3. Choose the placement, pages and category described below.
4. Set **Script type** to a URL and enter `https://example.com/tag.js`, or paste the code:

```html
<script async src="https://example.com/tag.js"></script>
```

5. Save. A change takes about 20 seconds to reach the store.[^1]

Your account needs the **Use Script Manager** permission.[^1]

| Setting | What to know |
|---|---|
| Placement | Header or footer. BigCommerce recommends the footer for scripts on all pages, checkout or order confirmation, because it works with more themes.[^2] |
| Location | **Storefront pages** leaves out checkout and order confirmation.[^1] It also leaves out the login, account and payment method pages. **All pages** includes them all.[^2] **Checkout** and **Order confirmation** target one page each. |
| Script category | Essential, Analytics, Functional or Targeting/Advertising. The cookie banner uses this to hold scripts back. Uncategorized scripts count as Essential, so shoppers cannot refuse them.[^1] |
| Load method | Only for scripts added by URL. **Async** runs the file as soon as it arrives. **Defer** keeps the order of the scripts on the page.[^1] |

The category does nothing until the banner is on. It is off by default. The switch is **Settings > Security & Privacy > Cookie consent tracking**.[^5]

None of these locations is a single product or page. Check `location.pathname` in the script, or edit the theme template.

## Limits

- Each storefront can have 50 scripts made in the control panel, and each app 10 made through the API.[^2]
- An inline entry can hold up to five `<script>` tags[^2] and 65,535 characters.[^4]
- Code outside a `<script>` tag, or with a `<noscript>` tag, is refused with "Enter a valid script".[^1] Leave out the `<noscript>` half of a vendor's snippet.
- For a script installed by an app, you can change only the category or delete it.[^2]
- Site verification meta tags go in **[[fact:bigcommerce#data_solutions_path]] > Site Verification Tags**, not Script Manager.[^1]

## Checkout

Scripts load on checkout and order confirmation only with Optimized One-Page Checkout, the default for new stores.[^2]

BigCommerce asks for an integrity hash on each external script used on a payment page, to meet the card rules ([PCI DSS](doc:concepts/compliance/pci-dss)). A vendor that updates its file breaks the hash, and the browser then refuses to run it.[^1] You can store up to five hashes, so add the new one before the file changes.[^2] For tags that change often, avoid the checkout page or ask the vendor for a fixed version.

## Themes and Catalyst

**Stencil themes** print these scripts where the templates contain `{{head.scripts}}` and `{{footer.scripts}}`. A custom theme without them shows nothing. Scripts added through the API do not render when you preview a theme with the Stencil CLI,[^2] so test on the live store. They can read store data with Handlebars.[^1]

**Catalyst**, the Next.js storefront, also reads Script Manager from version 1.1,[^2] with differences:

- It loads only scripts set to **All pages** or **Storefront pages**. Scripts for order confirmation are ignored.[^3]
- Handlebars does not work.[^2]
- Moving between pages may not reload the document, so a script is not certain to run on each page unless it watches for navigation.[^2]
- A script added in code with the Next.js `<Script>` component skips the consent check. Script Manager entries do not.[^3]

Other headless storefronts need the script in their own code.

## Check that it works

Open the store in a private window and accept the cookie banner, then look for `tag.js` in the Network panel. Decline in a second window to confirm the category holds it back. Place a test order to check the last two pages.
