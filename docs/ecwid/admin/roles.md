---
title: Roles and permissions
summary: Ecwid has no named roles. You combine seven section permissions, and one of them, store settings, also opens the API tokens.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.ecwid.com/blog/how-to-manage-staff-accounts.html
    quotes:
      - "Let your staff manage orders, abandoned carts, and customer lists."
      - "Let your staff manage products and prices, track inventory, update stock levels, and manage product categories and gift cards."
      - "Allow staff to manage advertising campaigns, discounts, newsletters, and automated emails."
      - "Enable staff to manage store analytics tools and view reports and sales stats."
      - "Allow staff to manage your ecommerce website (aka Instant Site) and change the website address. Plus, add your online store to other sites."
      - "Let staff members manage sales on social media and marketplaces."
      - "Enable staff to change the store’s legal, tax, and other settings."
      - "you can combine the permissions as you like"
      - "see billing information, and change the store’s subscription"
  - url: https://docs.ecwid.com/api-reference/rest-api/staff-accounts/get-staff-account-scopes.md
    quotes:
      - "Access to managing orders."
      - "Full Ecwid admin access including the"
      - "Managing marketing tools/SEO."
      - "SALES_CHANNELS_MANAGEMENT"
  - url: https://shop.netcash.co.za/blog/docs/running-your-store/security/adding-and-removing-staff-accounts/
    quotes:
      - "Staff can also access REST API tokens and the secret Manage your apps page"
      - "Allows staff to access the Settings, Design, Payment, and Shipping & Pickup sections of store admin."
      - "adjust storefront design, manage admin and customer notifications, tracking tools"
      - "Staff members can also see and install apps from Netcash Shop’s App Market that match their permissions."
      - "The store owner will get a dedicated email if a staff member installs the app."
  - url: https://netcash.co.za/?p=4773
    quotes:
      - "Powered by Ecwid eCommerce, Netcash Shop allows merchants to create an eCommerce shop"
order: 3
---

There are no named roles such as editor or administrator. The owner ticks any combination of seven permissions for each person.[^1] The API calls them by the names in the last column.[^2]

| Permission | What it allows[^1] | API name |
|---|---|---|
| Sales | Orders, abandoned carts and customer lists | `SALES_MANAGEMENT` |
| Catalog | Products, prices, stock, categories and gift cards | `CATALOG_MANAGEMENT` |
| Marketing | Ad campaigns, discounts, newsletters and automated emails | `MARKETING_MANAGEMENT` |
| Reports and analytics | Reports and sales figures, and the store's analytics tools | `REPORT_ACCESS` |
| Website | Instant Site, its address, and adding the store to other sites | `WEBSITE_MANAGEMENT` |
| Sales channels | Selling on social media and marketplaces | `SALES_CHANNELS_MANAGEMENT` |
| Store settings, shipping, and payment methods | Legal, tax, payment, shipping and notification settings | `STORE_MANAGEMENT` |

Billing and staff accounts are in none of them. They stay with [the owner](doc:ecwid/admin/access-overview).[^1]

## Treat store settings as full access

The name sounds like one section among seven. Ecwid's API documentation describes it as full admin access, including the page for custom apps.[^2] The help page of Netcash Shop, a store service that runs on Ecwid,[^4] lists the settings, design, payment and shipping sections, plus the store's REST API tokens.[^3] The two do not agree on how far it reaches, so assume the wider one.

Give it to people you would trust with your payment settings, and read [what happens to tokens](doc:ecwid/admin/access-overview#tokens-outlive-people) when they leave.

## Useful combinations

These are our suggestions, not presets:

| Job | Tick |
|---|---|
| Packing and customer service | Sales |
| Buyer or merchandiser | Catalog |
| Marketing agency | Marketing, Reports and analytics |
| Whoever installs tracking | Reports and analytics first; add store settings if they cannot reach the fields |
| Web designer on Instant Site | Website |

Tracking is the awkward one. Ecwid's blog puts the store's analytics tools under Reports,[^1] while the Netcash page lists tracking tools under store settings,[^3] and the ID fields are in **[[fact:ecwid#tracking_path]]**. If you do not want to give a contractor store settings, ask for the ID and paste it in yourself.

According to Netcash, staff can install App Market apps that match their permissions, and the owner gets an email when that happens.[^3] Read it: an app keeps its own access to store data.
