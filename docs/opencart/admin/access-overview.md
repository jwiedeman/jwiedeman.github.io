---
title: "How access works"
summary: "Admin users, customers and API users are three separate kinds of account. An admin can do what their one user group allows, across every store in the installation."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/common/column_left.php
    quotes:
      - "if ($this->user->hasPermission('access', 'user/user_permission')) {"
      - "if ($this->user->hasPermission('access', 'user/api')) {"
      - "if ($this->user->hasPermission('access', 'customer/customer')) {"
      - "'name' => $this->language->get('text_api'),"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/library/cart/user.php
    quotes:
      - "SELECT `permission` FROM `\" . DB_PREFIX . \"user_group` WHERE `user_group_id`"
      - "return in_array($value, $this->permission[$key]);"
      - "AND `status` = '1'"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/startup/permission.php
    quotes:
      - "if (!in_array($route, $ignore) && !$this->user->hasPermission('access', $route)) {"
      - "'common/dashboard',"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/user/user.php
    quotes:
      - "if (!$this->user->hasPermission('modify', 'user/user')) {"
  - url: https://docs.opencart.com/admin-interface/system/users/user-groups.md
    quotes:
      - "Modify permissions automatically include access permissions"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/startup/api.php
    quotes:
      - "$allowed = [ 'api/order', 'api/subscription' ];"
      - "if (!in_array(oc_get_ip(), $ip_data)) {"
      - "hash_hmac('sha1', $string, $api_info['key'], true)"
      - "$this->model_user_api->addHistory($api_info['api_id'], $this->request->get['call'], oc_get_ip());"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/api/login.php
    quotes:
      - "$this->model_account_api->addApiSession($api_info['api_id'], $session->getId(), $this->request->server['REMOTE_ADDR']);"
      - "if (!in_array($this->request->server['REMOTE_ADDR'], $ip_data)) {"
      - "$json['api_token'] = $session->getId();"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/user/api.php
    quotes:
      - "You must have at least one IP added to the allowed list!"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/helper/general.php
    quotes:
      - "'HTTP_X_FORWARDED_FOR', // AWS LB and other reverse-proxies"
      - "$ip = trim(explode(',', $_SERVER[$header])[0]);"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/system/library/cart/user.php
    quotes:
      - "return in_array($value, $this->permission[$key]);"
order: 1
---

Three kinds of account exist and none of them opens the door of another:[^1]

| Account | Signs in to | Managed under |
|---|---|---|
| Admin user | The admin panel | **System → Users → Users** |
| Customer | The storefront | **Customers → Customers** |
| API user | The store's order API, by key | **System → Users → API** |

## How a permission is checked

Every admin user belongs to one user group, and the group holds the permissions.[^2] A permission is the internal address of an admin screen, such as `catalog/product` or `sale/order`. Each address has two switches:

- **Access** opens the screen. The check runs before every admin page except a few, such as the dashboard and the login page.[^3] It also decides which menu items appear.[^1]
- **Modify** allows saving and deleting there. Each screen checks it when you press the button.[^4]

Tick both when somebody has to edit. The official documentation says Modify includes Access,[^5] but in the code of 3.0.5.1 and 4.1.0.4 they are two separate lists,[^2][^10] so Modify alone leads to a permission error.

The group is read again on each request,[^2] so a change applies at the user's next click. [Groups and permissions](doc:opencart/admin/roles) covers which addresses to give.

## What you cannot restrict

The check knows the screen and nothing else.[^2] You cannot limit a person to one store of a multi-store setup, to one category, or to certain fields of a product. Somebody who may edit products may edit all of them. If two teams must not see each other's orders, give them separate installations or find an extension that adds the limit.

## API users

The API is narrower than its name suggests. In 4.1.0.4 outside callers can reach only `api/order` and `api/subscription`.[^6] It is not a general product or customer API.

| | Version 3 | Version 4.1 |
|---|---|---|
| Signing in | Send the key, get a session token[^7] | Sign every request with the key[^6] |
| IP allow list | Required[^7] | Required[^6][^8] |
| Recorded | The sign-in and its address[^7] | Each call and its address[^6] |

User groups play no part in either, so a key cannot be made read-only that way. Create one API user per integration, so that you can switch one off without breaking the rest.

On version 4 the allow list trusts the address in headers such as `X-Forwarded-For`,[^9] which a caller can write themselves unless your proxy overwrites them. Treat the key as the real protection, not the list.
