---
title: "Add and remove users"
summary: "Add staff as WordPress users with the Shop manager role. Before you delete one, move any API keys that belong to them."
status: proven
checked: 2026-12-30
sources:
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/class-wc-install.php
    quotes:
      - '''list_users'' => true,'
  - url: https://github.com/WordPress/WordPress/blob/7.2/wp-admin/user-new.php
    quotes:
      - '_e( ''Send User Notification'' )'
      - 'elseif ( ! current_user_can( ''create_users'' ) )'
      - 'submit_button( __( ''Add User'' )'
  - url: https://woocommerce.com/document/roles-capabilities/
    quotes:
      - 'go to Users > All Users in the WordPress admin, select a user, and choose a role from the Role dropdown.'
      - 'People become Customers when they register via the checkout or sign-up process.'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/wc-user-functions.php
    quotes:
      - 'Revoke API keys.'
      - 'Clean up payment tokens.'
      - 'Reset _customer_user on orders when a user is deleted.'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/src/Internal/Utilities/WebhookUtil.php
    quotes:
      - 'If re-assignment isn''t selected during deletion, assign the webhooks to user_id 0'
  - url: https://woocommerce.com/document/woocommerce-rest-api/
    quotes:
      - 'Go to WooCommerce > Settings > Advanced > REST API.'
      - 'Each API key belongs to a WordPress user.'
      - 'choose the new owner in the User dropdown, and select Save changes'
  - url: https://github.com/WordPress/WordPress/blob/7.2/wp-admin/users.php
    quotes:
      - 'Attribute all content to another user.'
  - url: https://github.com/WordPress/WordPress/blob/7.2/wp-admin/user-edit.php
    quotes:
      - '_e( ''Log Out Everywhere'' );'
      - 'Application passwords allow authentication via non-interactive systems, such as XML-RPC or the REST API, without providing your actual password'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/admin/settings/class-wc-settings-accounts.php
    quotes:
      - 'Inactive accounts are those which have not logged in, or placed an order, for the specified duration. They will be deleted. Any orders will be converted into guest orders.'
order: 2
---

## Add someone

You need to be an administrator. A shop manager can see the user list[^1] but does not have WordPress's permission to create users.[^2]

1. In the WordPress admin, go to **Users → Add User**.
2. Enter a username and the person's email address.
3. Choose the role. **Shop manager** suits most store staff. See [what each role can do](doc:woocommerce/admin/roles).
4. Leave **Send User Notification** ticked, so they get an email about the account.[^2]
5. Select **Add User**.

To change a role later, open the person under **Users → All Users** and choose from the **Role** list.[^3]

If the email address is already in use, the person has probably bought something with an account. Customers get their account when they register at checkout or sign up.[^3] Change that account's role, or use a work address for the staff account.

## Remove someone

Deleting a WordPress user does more on a store than on a blog. WooCommerce also:

- deletes the REST API keys that belong to the user,[^4] which stops any integration using them
- deletes their saved payment methods[^4]
- detaches their own past orders, which become guest orders[^4]
- moves their webhooks to the user you choose, or to nobody if you do not choose one[^5]

So work in this order:

1. Open **WooCommerce → Settings → Advanced → REST API** and look for keys linked to the user.[^6]
2. Open each key still in use, choose another account under **User** and save.[^6]
3. Go to **Users → All Users** and delete the user. When WordPress offers it, choose **Attribute all content to another user**.[^7]
4. Remove their [access outside WordPress](doc:woocommerce/admin/access-overview#access-outside-wordpress).

If the person must lose access now, open their profile, set a new password and select **Log Out Everywhere**. Revoke any **Application Passwords** listed there too, because they let software sign in without the account's password.[^8] That does not touch their API keys, so integrations keep working while you do the steps above. Anyone who copied a key can still use it until you revoke it.

## Customer accounts

Do not delete customers to tidy the list. **WooCommerce → Settings → Accounts & Privacy** can remove inactive accounts after a time you set, and their orders stay as guest orders.[^9]
