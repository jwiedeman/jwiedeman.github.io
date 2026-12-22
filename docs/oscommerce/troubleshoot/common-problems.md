---
title: "Common problems"
summary: "Changes that do not show, a missing js menu, lockouts in version 4, and PHP 8 crashes, exposed installers and public database errors in version 2."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/controllers/Cache_controlController.php
    quotes:
      - "public $acl = ['TEXT_SETTINGS', 'BOX_HEADING_CACHE_CONTROL'];"
      - "//remove css cache"
      - "$message = 'Theme cache flushed';"
      - "$message = 'Opcode cache flushed';"
      - "\\common\\helpers\\Hooks::rebuildHooks();"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/sql/trueloaded.sql
    quotes:
      - "BOX_HEADING_CACHE_CONTROL','admin/main','Cache control'"
      - "TEXT_SETTINGS','admin/main','Settings'"
      - "TEXT_SMARTY','admin/cache_control','Smarty'"
      - "TEXT_ENABLE_USER','admin/main','Enable User'"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/themes/basic/design/menu.tpl
    quotes:
      - "{if $designer_mode == 'expert'}"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/controllers/LoginController.php
    quotes:
      - "$stamp = date('Y-m-d H:i:s', strtotime(\"-1 hour\"));"
      - "if ($check_admin['login_failture'] >= 3) {"
      - "$errorMessage = TEXT_LOGIN_BLOCK;"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/config/main.php
    quotes:
      - "'logFile' => '@app/runtime/logs/sql_error.log',"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/extensions/ErrorLogViewer/Setup.php
    quotes:
      - "This extension allows you to view error logs"
      - "'parent' => 'BOX_HEADING_TOOLS',"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/README.md
    quotes:
      - "Make sure your web user has write permissions to the following directories"
      - "forget delete subdirectory install after installation"
  - url: https://github.com/osCommerce/osCommerce-V4/commits/main
    quotes:
      - "Commits on Jun 26, 2024"
      - "Security fix - Stripe Checkout Plugin - Unauthorized Order Cancellation"
      - "Commits on May 21, 2024"
      - "Security fix - Unauthenticated Arbitrary File Upload"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.2rc2a/catalog/includes/functions/database.php
    quotes:
      - "$$link = mysql_connect($server, $username, $password);"
  - url: https://www.php.net/manual/en/migration70.incompatible.php
    quotes:
      - "ext/mysql functions were removed"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/functions/compatibility.php
    quotes:
      - "while (list($key, $value) = each($ar)) {"
      - "if (!get_magic_quotes_gpc()) {"
  - url: https://www.php.net/manual/en/migration80.incompatible.php
    quotes:
      - "each() has been removed."
      - "get_magic_quotes_gpc()"
      - "Methods with the same name as the class are no longer interpreted as constructors."
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/classes/osc_template.php
    quotes:
      - "class oscTemplate {"
      - "function oscTemplate() {"
  - url: https://www.vulncheck.com/advisories/oscommerce-installer-unauth-config-file-injection-php-code-execution
    quotes:
      - "By default, the /install/ directory remains accessible after installation."
      - "inject arbitrary PHP code into the configure.php file"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/functions/database.php
    quotes:
      - "$errno . ' - ' . $error . '<br /><br />' . $query"
      - "<font color=\"#ff0000\">[TEP STOP]</font>"
order: 1
---

Problems with tracking are on [their own page](doc:oscommerce/troubleshoot/events-not-firing).

## osCommerce 4

### A change does not show in the shop

The shop keeps compiled templates, styles and hooks. Go to **Settings → Cache control**, tick what fits, and flush:[^1][^2]

| You changed | Flush |
|---|---|
| A template file | **Smarty**, which also removes the cached theme styles and scripts |
| Styles in the theme designer | **Themes** |
| An extension's hooks | **Hooks** |
| A PHP file, and the old code still runs | **OPcache** |

Do it at a quiet hour. The first visitor to each page waits while the shop [builds its files again](doc:oscommerce/troubleshoot/slow-loading).

### The js, css or styles button is missing

They appear in the theme menu only in **Expert** mode.[^3] [Switch the mode](doc:oscommerce/setup/add-scripts) on the list of themes.

### An admin is locked out

Three wrong passwords block the account. The block ends an hour after the last attempt.[^4] Another admin can end it sooner with **Enable User** on the member.[^2]

### A page is blank or shows an error

Look at the log files in `lib/frontend/runtime/logs/`. Database errors are kept apart, in `sql_error.log`.[^5] The public code comes with an extension called Error Log Viewer, which adds the logs to the **Tools** menu.[^6]

If the shop broke right after a move or an update, check first that the web server can still write to the `assets`, `themes` and `runtime` folders that the readme lists.[^7]

### Is it safe to stay on an older 4.x?

No. In May 2024 the public code received a fix for a hole that let anyone upload files without signing in, and in June 2024 one for unauthorized order cancellations through the Stripe plugin.[^8] Update anything older, and look for unknown PHP files afterwards. Delete the `install` folder too, as the readme asks.[^7]

## osCommerce 2

### The shop broke after the host changed PHP

| Version | Breaks on | Why |
|---|---|---|
| 2.2 | PHP 7 | It uses the `mysql_` functions,[^9] which were removed[^10] |
| 2.3.4.1 | PHP 8 | It calls `each()` and `get_magic_quotes_gpc()`,[^11] which were removed[^12] |

Replacing the removed functions is not the end of it. Version 2.3 names its constructors after the class,[^13] and PHP 8 no longer runs those.[^12] The objects are then created half empty, often without an error message. Every add-on may have the same fault. Setting the host back to PHP 7.4 brings the shop up again, but only buys time to [move away from version 2](doc:oscommerce#version-2-has-reached-a-dead-end).

### The install folder is still there

Delete it today. In 2.3.4.1 the folder stays reachable after installation, and a stranger can use it to write PHP code into the shop's configuration file and take over the server.[^14] If it was there, assume that somebody found it: compare the files with a clean copy, and change the database and admin passwords.

### Visitors see database errors

A failed query prints the error and the full SQL to the visitor, followed by `[TEP STOP]`.[^15] That shows table names to attackers. Search your access logs for the address that causes it. An unexpected character in an address, or an add-on that expects a missing table, is a common cause.
