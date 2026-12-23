---
title: "Roles and permissions"
summary: "Shop managers can run the store, including its settings and orders, but cannot install plugins, switch themes or edit staff accounts."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/class-wc-install.php
    quotes:
      - '''manage_woocommerce'', ''create_customers'', ''view_woocommerce_reports'','
      - '$capability_types = array( ''product'', ''shop_order'', ''shop_coupon'' );'
      - '''edit_theme_options'' => true,'
      - '''export'' => true,'
      - '''list_users'' => true,'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/admin/class-wc-admin-settings.php
    quotes:
      - 'if ( ! current_user_can( ''manage_woocommerce'' ) ) {'
  - url: https://woocommerce.com/document/roles-capabilities/
    quotes:
      - 'WooCommerce adds two user roles—Customer and Shop Manager'
      - 'a Shop Manager can update a customer account only if every role assigned to that user is editable by Shop Managers'
      - 'Shop Managers can view user details for all roles'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/wc-user-functions.php
    quotes:
      - 'Shop managers can only edit customer info.'
      - 'apply_filters( ''woocommerce_shop_manager_editable_roles'', array( ''customer'' ) )'
  - url: https://wordpress.org/documentation/article/roles-and-capabilities/
    quotes:
      - 'somebody who has access to all the administration features within a single site'
      - 'install_plugins'
      - 'Allows user to post HTML markup or even JavaScript code in pages, posts, comments and widgets.'
      - 'this capability grants access to the Site Editor'
      - 'manage_options'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/admin/class-wc-admin-api-keys.php
    quotes:
      - 'if ( ! current_user_can( ''manage_woocommerce'' ) ) {'
      - 'You do not have permission to revoke this API Key'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/rest-api/Controllers/Version2/class-wc-rest-system-status-tools-v2-controller.php
    quotes:
      - 'This tool will reset the admin, customer and shop_manager roles to default. Use this if your users cannot access all of the WooCommerce admin pages.'
order: 3
---

| Task | Administrator | Shop manager |
|---|---|---|
| Products, orders and coupons | Yes | Yes [^1] |
| Sales reports, import and export | Yes | Yes [^1] |
| Store settings, including payments and tax | Yes | Yes [^2] |
| Edit posts and pages | Yes | Yes [^3] |
| See the user list | Yes | Yes [^1] |
| Edit customer accounts | Yes | Yes, if the user has no other role [^3] |
| Edit staff accounts | Yes | No [^4] |
| Install plugins, change WordPress settings | Yes | No [^1][^5] |

The defaults come from WooCommerce 11.4.1. A plugin can change them.

**Customer** is for shoppers. It gives no access to the WordPress admin.

## What to know before you hand out Shop manager

- **It is not a limited role.** Every store setting is open to it, because the settings screen asks only for the `manage_woocommerce` permission.[^2] That includes payment methods. It suits a trusted manager, not a temporary packer.
- **It exposes customer data.** Shop managers can view the details of users in every role,[^3] and export.[^1]
- **It can create API keys.** The key screen asks for the same permission. It cannot open or revoke a key that belongs to another staff member.[^6]
- **It can change the design.** The role includes `edit_theme_options`,[^1] which opens the Site Editor,[^5] so on a block theme a shop manager can edit the store's templates.
- **It cannot paste scripts.** The role does not include `unfiltered_html`, the WordPress permission for posting script code in content.[^5][^1]

## Something between the two

WooCommerce has no role for order packing only or reports only. To make one, use a role editor plugin or code to create a role with a few of WooCommerce's permissions. Orders, products and coupons each have their own set, such as `edit_shop_orders`.[^1] Test the result with a spare account, because some screens also check `manage_woocommerce`.

To let shop managers edit another role, such as a wholesale customer, a developer can add it with the `woocommerce_shop_manager_editable_roles` filter.[^4]

## Missing menus

If an administrator or shop manager cannot see WooCommerce screens, the stored permissions may be damaged. Go to **WooCommerce → Status → Tools** and run **Reset capabilities**. It puts the administrator, customer and shop manager roles back to their defaults,[^7] so custom changes to those roles are lost.
