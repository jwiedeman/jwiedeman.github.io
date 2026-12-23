---
title: "How access works"
summary: "Staff access to a WooCommerce store is WordPress user accounts and roles. Integrations use API keys that belong to one of those accounts."
status: proven
checked: 2026-12-22
sources:
  - url: https://woocommerce.com/document/roles-capabilities/
    quotes:
      - 'WooCommerce adds two user roles—Customer and Shop Manager'
      - 'a Shop Manager can update a customer account only if every role assigned to that user is editable by Shop Managers'
      - 'Shop Managers can view user details for all roles'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/admin/class-wc-admin.php
    quotes:
      - 'Prevent any user who cannot ''edit_posts'' (subscribers, customers etc) from accessing admin.'
  - url: https://woocommerce.com/document/woocommerce-rest-api/
    quotes:
      - 'Each set of keys is linked to a WordPress user on your site.'
      - 'Go to WooCommerce > Settings > Advanced > REST API.'
      - 'The Consumer Secret is shown only once.'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/wc-user-functions.php
    quotes:
      - 'Revoke API keys.'
  - url: https://wordpress.org/documentation/article/roles-and-capabilities/
    quotes:
      - 'somebody who has access to all the administration features within a single site'
      - 'install_plugins'
order: 1
---

WooCommerce has no account system of its own. Staff and customers are all WordPress users, and the role decides what each can do. WooCommerce adds two roles to the WordPress set: **Shop manager** and **Customer**.[^1]

| Who | How they get in |
|---|---|
| Owner, developer | WordPress account with the Administrator role |
| Store staff | WordPress account with the [Shop manager role](doc:woocommerce/admin/roles) |
| Customer | My account page. WooCommerce keeps customers out of the WordPress admin [^2] |
| Outside service | An API key |

## API keys

Shipping, accounting and stock tools connect with a key from **WooCommerce → Settings → Advanced → REST API**. Each key belongs to a WordPress user, and its secret is shown once.[^3]

**Deleting that user revokes the key.**[^4] An integration set up under a former employee's account stops when the account goes. Create a separate user for each integration, named after it, and [check for keys before you delete anyone](doc:woocommerce/admin/add-users#remove-someone).

## Access outside WordPress

These can expose or change the store without a WordPress login, so include them when somebody leaves:

- Hosting panel, SFTP and database
- Payment provider accounts, where refunds and payouts are managed
- Domain and DNS
- The WooCommerce.com account that holds paid extensions

## Marketing and analytics people

They rarely need the store itself. Give them access in the analytics or ad platform. Someone who must install a tracking plugin needs an administrator to do it, because installing plugins is an administrator permission.[^5]
