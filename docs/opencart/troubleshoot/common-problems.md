---
title: "Common problems"
summary: "Read the error log first. Then look up the symptom: permission errors, changes that do not show, lost carts, broken SEO addresses and blank pages."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.opencart.com/admin-interface/system/maintenance/error-logs.md
    quotes:
      - "go to **System → Maintenance → Error Logs**"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/config/default.php
    quotes:
      - "$_['error_display'] = true; // You need to change this to false on a live site."
      - "$_['error_filename'] = 'error.log';"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/install/controller/install/step_3.php
    quotes:
      - "DIR_STORAGE . \\'logs/\\');"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/extension/analytics.php
    quotes:
      - "addPermission($this->user->getGroupId(), 'access', 'extension/' . $extension . '/analytics/' . $code)"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/marketplace/modification.php
    quotes:
      - "Whenever you enable / disable or delete a modification you need to click the refresh button to rebuild your modification cache!"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/.htaccess.txt
    quotes:
      - "In your opencart directory rename .htaccess.txt (this file) to .htaccess"
  - url: https://docs.opencart.com/admin-interface/system/settings/server.md
    quotes:
      - "Never set **Display Errors** to \"Yes\" on a live store."
      - "you may need to edit `.htaccess` and set `RewriteBase /shop/`"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/startup/login.php
    quotes:
      - "($this->request->get['user_token'] != $this->session->data['user_token'])"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/startup.php
    quotes:
      - "if (version_compare(PHP_VERSION, '8.1', '<')) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/install/opencart-en-gb.sql
    quotes:
      - "(0, 'config', 'config_error_display', '1', 0)"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/marketplace/modification.php
    quotes:
      - "$ocmod = new \\Opencart\\System\\Library\\Log('ocmod.log');"
      - "$this->model_setting_setting->editValue('config', 'config_maintenance', '1');"
      - "$log[] = 'NOT FOUND - ABORTING!';"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/startup/maintenance.php
    quotes:
      - "!$user->isLogged()"
order: 1
---

Open **System → Maintenance → Error Logs**[^1] before you change anything. If the admin panel does not load either, read `error.log` in the `logs` folder of OpenCart's storage directory.[^2][^3]

## Look up the symptom

| Symptom | Usual cause | Fix |
|---|---|---|
| "Permission denied" on a new or updated screen | An install gives the permission only to the installer's group[^4] | [Tick it for the other groups](doc:opencart/admin/roles#a-new-extension-is-invisible-to-other-groups) |
| An extension changed nothing | The modification copies were not rebuilt[^5] | Press refresh on the **Modifications** page |
| A Theme Editor change has no effect, or an extension's change has none | Both touch the same template | [See which one wins](doc:opencart/setup/add-scripts#theme-editor-or-ocmod) |
| Version 4: customers come back from payment signed out, with a full cart | The session cookie is not sent on the way back | [Change the cookie setting](doc:opencart/troubleshoot/events-not-firing#version-4-loses-the-session-on-the-way-back-from-payment) |
| Product pages give a 404 after turning on SEO addresses | `.htaccess.txt` was not renamed to `.htaccess`,[^6] or the store is in a subfolder and `RewriteBase` still says `/`[^7] | Correct the file |
| Sent back to the admin login when opening a bookmark | Admin addresses carry a token that belongs to one session[^8] | Bookmark the login page only |
| The store stops at once after moving hosts | The server runs PHP older than 8.1[^9] | Raise the PHP version |
| No admin can sign in | A lock, or two-factor codes that are never sent | [Get back in](doc:opencart/admin/add-users#get-back-in) |

Two problems have pages of their own: [slow loading](doc:opencart/troubleshoot/slow-loading) and [events not firing](doc:opencart/troubleshoot/events-not-firing).

## Turn off error display on a live store

A new store shows PHP errors to visitors.[^10] A comment in the code tells you to change that before going live,[^2] and the documentation calls it a security risk.[^7] Errors reveal file paths, and a single notice printed into an answer meant for a script can break the cart button.

Go to **System → Settings**, edit the store, open the **Server** tab, turn **Display Errors** off and leave **Log Errors** on. The switch exists only in the settings of the main store, not in those of additional stores.

## Find the extension that broke it

1. Look at the log. The file path in the error usually names the extension.
2. For OCMOD extensions, open the **Log** tab on the **Modifications** page. Each refresh adds to the end of it, so clear it first. `NOT FOUND` marks a change that no longer matches the core file.[^11] That is the normal result of updating OpenCart under an old extension.
3. Disable the suspect, press refresh and test again.

A refresh puts the store into maintenance mode while it works and restores the setting at the end.[^11] If it crashes half way, the store can stay closed. Signed-in admins still see it as normal,[^12] so check in a private window, and turn **Maintenance Mode** off by hand if needed.

Take a copy of the files and the database before you update or install anything. OpenCart has no undo.
