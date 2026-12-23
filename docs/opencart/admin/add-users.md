---
title: "Add and remove users"
summary: "Add admin users under System \u2192 Users \u2192 Users, disable them when they leave, and test email before you turn on two-factor login."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.opencart.com/admin-interface/system/users.md
    quotes:
      - "go to **System → Users → Users**"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/user/user.php
    quotes:
      - "if (!oc_validate_length($post_info['username'], 3, 20)) {"
      - "$user_info = $this->model_user_user->getUserByEmail($post_info['email']);"
      - "$data['status'] = 0;"
      - "(int)$this->config->get('config_user_password_length'), 40)"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/library/cart/user.php
    quotes:
      - "AND `status` = '1'\"); if ($user_query->num_rows) {"
      - "} else { $this->logout();"
      - "} elseif ($user_query->row['password'] == md5($password)) { $rehash = true;"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/controller/user/user.php
    quotes:
      - "if ($this->user->getId() == $user_id) { $this->error['warning'] = $this->language->get('error_account');"
      - "ENT_QUOTES, 'UTF-8')) < 4)"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/view/template/setting/setting.twig
    quotes:
      - "<div id=\"tab-server\" class=\"tab-pane\">"
      - "name=\"config_user_password_length\" value=\"{{ config_user_password_length }}\""
      - "name=\"config_user_2fa\" value=\"1\""
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/model/user/user.php
    quotes:
      - "$this->deleteAuthorizes($user_id); $this->deleteLogins($user_id);"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/user/user.php
    quotes:
      - "Warning: You cannot delete your own account!"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/controller/common/login.php
    quotes:
      - "($login_info['total'] >= $this->config->get('config_login_attempts')) && strtotime('-1 hour')"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/common/login.php
    quotes:
      - "if (!$json && !$this->user->login($post_info['username'], html_entity_decode($post_info['password'], ENT_QUOTES, 'UTF-8'))) { $json['error'] = $this->language->get('error_login'); }"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/setting/setting.php
    quotes:
      - "$_['entry_user_2fa'] = 'Two-factor Security';"
      - "Two-factor security for admin users."
      - "$_['entry_login_attempts'] = 'Max Login Attempts';"
      - "Number of days until the token expires."
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/startup/authorize.php
    quotes:
      - "if ($this->config->get('config_user_2fa')) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/mail/authorize.php
    quotes:
      - "if ($this->config->get('config_mail_engine')) {"
      - "$mail->setTo($this->user->getEmail());"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/install/opencart-en-gb.sql
    quotes:
      - "(0, 'config', 'config_mail_engine', '', 0)"
      - "(0, 'config', 'config_2fa_expire', '90', 0)"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/language/en-gb/setting/setting.php
    quotes:
      - "Admin account can be unlocked on reset password."
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/common/forgotten.php
    quotes:
      - "if ($this->user->isLogged() || !$this->config->get('config_mail_engine')) { $json['redirect'] = $this->url->link('common/login', '', true);"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/system/library/cart/user.php
    quotes:
      - "OR password = '\" . $this->db->escape(md5($password)) . \"') AND status = '1'\""
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/model/user/user.php
    quotes:
      - "INSERT INTO \" . DB_PREFIX . \"customer_login SET email ="
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/setting/setting.php
    quotes:
      - "if ($this->request->post['config_user_2fa'] && !$this->request->post['config_mail_engine']) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/view/template/common/authorize.twig
    quotes:
      - "$('#button-send').on('click', function(e) {"
order: 3
---

This page is about people who work in the admin panel. Customers are separate accounts, as [groups, permissions and access](doc:opencart/admin/roles) explains.

## Add a user

1. Go to **System → Users → Users**[^1] and add a user.
2. Fill in a username of 3 to 20 characters, the name, an email address no other admin uses, and a password.[^2]
3. Choose the **User Group**. It decides [what they can do](doc:opencart/admin/roles).
4. Set **Status** to enabled. It is off by default for a new user,[^2] and a disabled user cannot sign in.[^3]
5. Save.

OpenCart does not send an invitation. Give the person the address, username and password yourself, and have them change the password. Version 3 accepts passwords of only 4 characters.[^4] In version 4 you set the rules yourself: go to **System → Settings**, edit your store and open the **Server** tab.[^5]

Give everyone their own account. A shared one tells you nothing about who changed a price.

## Remove a user

Open the user, turn **Status** off and save. OpenCart checks the status on every request,[^3] so somebody who is signed in is thrown out at their next click.

Prefer that to deleting. In version 4, deleting a user also deletes their login history and trusted devices,[^6] which is what you want to look at after a bad departure. You cannot delete the account you are signed in with.[^7][^4]

Then change what the person may have known: API keys, the database and hosting passwords, and the admin address if you use a private one. Remove their accounts in payment and tracking tools too.

## Version 4 does not limit login attempts for admins

Version 3 locks an admin username for an hour after too many wrong passwords.[^8] In 4.1.0.4 the admin login only answers that the login failed.[^9] The **Max Login Attempts** setting still exists there,[^10] but in the code we found it used only for customers. Put a limit on the admin address at your host or CDN, and turn on two-factor login.

## Two-factor login in version 4

Turn on **Two-factor Security** for admin users in the **Server** tab of the store settings.[^10][^5] It applies to every admin.[^11] The code goes out by email, not through an authenticator app,[^12] and a device stays trusted for 90 days by default.[^13]

**Set up and test email first.** A new store has no mail engine selected,[^13] and OpenCart refuses to save the two-factor setting until one is.[^18] It does not check that the mail arrives. If the engine is set up wrongly, every admin is locked out, including you.

After the password, the user has to press a button to have the code sent.[^19]

## Get back in

Use the forgotten-password link first. On version 3 a reset by email also lifts the lock.[^14] On version 4 the link just returns you to the login page if no mail engine is set.[^15]

With access to the database, set a temporary password. Both versions still accept an MD5 value here.[^16][^3] Your table prefix may differ from `oc_`:

```sql
UPDATE oc_user SET password = MD5('Temporary-9417'), status = 1 WHERE username = 'admin';
```

On version 3 this does not lift a lock from too many attempts. Wait an hour,[^8] or delete the row with that username from `oc_customer_login`, where the attempts are counted.[^17]

If two-factor codes never arrive on version 4, turn the check off:

```sql
UPDATE oc_setting SET value = '0' WHERE `key` = 'config_user_2fa';
```

Back up the database first. Sign in and set a proper password at once, because MD5 is far too weak to leave there. Version 4 replaces it with a strong hash at that first sign-in.[^3] Version 3 does not until you save a new password. We read these statements out of the code and did not run them on a live store.
