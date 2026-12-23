---
title: Roles and permissions
summary: There is one Super Admin level, and everyone else gets a set of Access Keys. Which keys to give for tags, design, orders and reports, and which ones open more than their name says.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.volusion.com/s/adminaccessrules
    quotes:
      - 'The Super Admin has access to every section of your store'
      - 'typically assigned Customer ID #1'
      - 'Click Edit Cust # Access Rules below the Access Key value.'
      - 'Customers: Ability to view / edit Customers Accounts (non-Administrator accounts), including customer passwords.'
      - 'This Access Key is also a prerequisite for the following Access Keys: CRM System, Accounts, Administrators, Affiliates, and LoginAsCustomer.'
      - 'File Editor: Ability to view / edit Themes, Custom Fields, IP Firewall and File Editor.'
      - 'Administrators: Ability to create/edit Administrators and update Access Keys.'
      - 'ConfigSetup: Ability to view / edit Config Variables, Company, SEO and Product Display Settings.'
      - 'Articles: Ability to view / edit articles (Site Content) and the Knowledge Base.'
      - 'Maintenance: Ability to open/close the store and use tools in Maintenance.'
      - 'StoreStats: Ability to view/generate reports at Reporting and view graphs/statistics on the Dashboard.'
      - 'ROI Tracker: Ability to view / edit ROI Tracking.'
      - 'Orders: Ability to view / edit Orders, Phone Orders, Recurring Billing, Returns / RMAs and Abandoned/Live Carts.'
      - 'no administrator will ever have access to view a customer''s full credit card number'
      - 'Export: Ability to use Data Export tool. This Access Key is also a prerequisite for the API Access Key.'
      - 'Products: Ability to view / edit Products, Options, Option Categories, Warehouses, and In-Stock Requests.'
      - 'Categories: Ability to view / edit Categories (including subcategories).'
      - 'WebsiteDesign: Ability to view / edit styles and settings in Navigation Menu.'
      - 'BrandingImages: Ability to view / edit Logos.'
      - 'This Access Key is also a prerequisite for the BrandingImages (Logos) Access Key.'
      - 'an administrator needs all of the following Access Keys: Import, Export, API, Administrators, Shipping Methods, Customers, Orders, Products'
      - 'an administrator needs the Export, API, and Products Access Keys'
      - 'Credit / Debit Cards: Ability to view/complete Credit / Debit Card / eCheck details of an Order.'
      - 'LoginAsCustomer: Ability to log in as a customer.'
      - 'PaymentMethods: Ability to view / edit settings on the Payment page. This Access Key is also a prerequisite for the Credit / Debit Cards Access Key.'
  - url: https://help.volusion.com/s/administratoraccountmanagement
    quotes:
      - 'customer accounts can only be granted administrator access by a Super Admin'
  - url: https://help.volusion.com/s/customersettings
    quotes:
      - 'customer passwords display to administrators with access to the Customers section in the Admin Area'
order: 3
---

Volusion has no preset roles such as "marketing" or "editor". There is the **Super Admin**, normally customer number 1, who can do everything. Everyone else is an administrator with a set of **Access Keys** you tick one by one. Volusion's article describes 38 of them and mentions one more, `Shipping Methods`, without explaining it.[^1]

To change them, go to **[[fact:volusion#administrators_path]]**, click the account's ID, then **Edit Cust # Access Rules**.[^1] Each key covers viewing and editing together. There is no read-only version, apart from areas that are only reports.

## Which keys for which job

The grouping is ours. What each key opens is from Volusion's list:[^1]

| Job | Keys |
|---|---|
| Tags on a classic theme | `File Editor` for the template, `Articles` for order scripts in Article 130, `ConfigSetup` for the SEO field |
| Reports only | `StoreStats`, and `ROI Tracker` if you use it |
| Products | `Products`, `Categories` |
| Orders and customer service | `Orders`, `Customers`; `Credit / Debit Cards` only for people who take payments |
| Design | `File Editor`, `WebsiteDesign` for menus, `BrandingImages` for logos |
| Google Merchant Center feed | `Export`, `API`, `Products` |

Volusion does not say which key opens Site Designer or the checkout settings. Sign in as the new person, or have them check, before you promise a date.

## Keys that open more than their name says

- **`File Editor`** also covers the IP Firewall.[^1] Someone who only came to paste a tag can lock others out of the admin, and code in the template can read what shoppers type on its pages.
- **`Customers`** shows customer passwords. Volusion says so in two places.[^1][^3] Give it to as few people as possible. `LoginAsCustomer` needs this key as well.
- **`Administrators`** lets the holder edit other administrators and their keys.[^1] Another Volusion article says only a Super Admin can grant admin access.[^2] Since the two disagree, treat this key as full access.
- **`ConfigSetup`** covers store-wide variables, company details and SEO,[^1] including the field that adds code to every page.
- **`Maintenance`** can close the store.[^1]

Nobody can see a full card number, whatever keys they hold.[^1]

## When a page refuses to open

Some keys work only together with others.[^1]

| To use | Also needs |
|---|---|
| `Administrators`, `Affiliates`, CRM, `LoginAsCustomer` | `Customers` |
| `API` | `Export` |
| `BrandingImages` | `File Editor` |
| `Credit / Debit Cards` | `Orders` and `PaymentMethods` |
| The API help tools | Eight keys: `Import`, `Export`, `API`, `Administrators`, `Shipping Methods`, `Customers`, `Orders`, `Products` |

That last row amounts to nearly full access. For a developer who needs the API, a [separate administrator account for the integration](doc:volusion/admin/access-overview#the-api-uses-an-administrators-login) is easier to control than a person's own login.
