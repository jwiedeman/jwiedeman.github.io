---
title: Common problems
summary: "Joomla faults that are not about speed or tracking: 404s on inner pages, security token errors, broken styles, blank pages and changes lost after an update."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_config.ini
    quotes:
      - 'COM_CONFIG_FIELD_SEF_REWRITE_LABEL="Use URL Rewriting"'
      - 'Apache and Litespeed: Rename <code>htaccess.txt</code> to <code>.htaccess</code>'
      - 'NginX: you must'
      - 'COM_CONFIG_FIELD_ERROR_REPORTING_LABEL="Error Reporting"'
      - 'On live sites use None for security reasons.'
      - 'COM_CONFIG_FIELD_DEBUG_SYSTEM_LABEL="Debug System"'
      - 'can be a security risk if left enabled on live sites'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/installation/src/Model/ConfigurationModel.php
    quotes:
      - '$registry->set(''sef_rewrite'', false);'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/htaccess.txt
    quotes:
      - 'ERR_CONTENT_DECODING_FAILED in your browser console network tab, ## then your server is already gzipping css and js files'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/language/en-GB/joomla.ini
    quotes:
      - 'JINVALID_TOKEN="The most recent request was denied because it had an invalid security token.'
      - 'JINVALID_TOKEN_NOTICE="The security token did not match. The request was cancelled to prevent any security breach.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Session/Session.php
    quotes:
      - 'return ApplicationHelper::getHash($user->id . Factory::getApplication()->getSession()->getToken($forceNew));'
      - '$app->enqueueMessage(Text::_(''JLIB_ENVIRONMENT_SESSION_EXPIRED''), ''warning'');'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Cache/Cache.php
    quotes:
      - 'The following code searches for a token in the cached page and replaces it with the proper token.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/plugins/user/joomla/src/Extension/Joomla.php
    quotes:
      - 'Add "user state" cookie used for reverse caching proxies like Varnish, Nginx etc.'
      - '''joomla_user_state'','
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/plg_installer_override.ini
    quotes:
      - 'A file that you have an override for in your template has been updated and you should'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_templates.ini
    quotes:
      - 'COM_TEMPLATES_TAB_UPDATED_FILES="Updated Files"'
      - 'The original of the template override files listed below has been updated.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Console/ExtensionDisableCommand.php
    quotes:
      - 'protected static $defaultName = ''extension:disable'';'
      - '<extension_id></info>'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Console/ExtensionsListCommand.php
    quotes:
      - 'protected static $defaultName = ''extension:list'';'
      - '[''Name'', ''Extension ID'', ''Version'', ''Type'', ''Enabled'']'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/MVC/Controller/BaseController.php
    quotes:
      - '$this->app->enqueueMessage(Text::_(''JINVALID_TOKEN_NOTICE''), CMSWebApplicationInterface::MSG_WARNING);'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/language/en-GB/lib_joomla.ini
    quotes:
      - 'JLIB_ENVIRONMENT_SESSION_EXPIRED="Your session has expired. Please log in again."'
  - url: https://github.com/joomla/joomla-cms/issues/46548
    quotes:
      - 'If you modify a core template, things will always be overwritten when updating the core.'
      - 'make your modifications in that copy. These will not be lost when updating the core.'
order: 1
---

Labels are from Joomla 6.2.2. Some problems have their own pages:

- Visitors see old content: [clear the page cache](doc:joomla/troubleshoot/slow-loading#clear-it-after-a-change)
- A script disappears when you save: [text filters](doc:joomla/setup/add-scripts#custom-module)
- The Super User cannot log in: [get back in](doc:joomla/admin/access-overview#get-back-in-when-the-super-user-is-locked-out)
- A member sees an empty page: [access levels](doc:joomla/admin/access-overview#access-levels)
- Tracking is missing or wrong: [events not firing](doc:joomla/troubleshoot/events-not-firing)

## Inner pages return 404

**Symptom:** the home page works and every other address fails, often just after a move or after removing `index.php` from addresses.

**Use URL Rewriting**, under **System > Global Configuration > Site**, is off on a new site[^2] because it needs help from the server. On Apache or LiteSpeed, rename the supplied `htaccess.txt` to `.htaccess`. On Nginx, the host has to add the rules.[^1] File copies often skip names that begin with a dot, which is why this breaks in a move.

To get the site back while you sort it out, turn the setting off.

## Styles and scripts break after enabling .htaccess

The supplied file serves compressed copies of CSS and JavaScript. If the server compresses them as well, the browser reports `ERR_CONTENT_DECODING_FAILED` and the page loses its styling. Joomla's own note says to leave out that block in this case.[^3] Comment out the section headed GZIP & BROTLI and keep the rest.

## "Invalid security token"

**Symptom:** a login or contact form answers "The security token did not match. The request was cancelled to prevent any security breach."[^4][^12] Other screens word it as "The most recent request was denied because it had an invalid security token".[^4]

Every form carries a token tied to the visitor's account and session.[^5] The error means that the two no longer match. Either the visitor logged in or out in another tab, or **a cache outside Joomla served a form made for someone else**.

A visitor who has no session yet, or whose session ran out, is sent to the home page with "Your session has expired. Please log in again."[^5][^13] A cached form can cause that message too, even for people who never had an account.

Joomla's own page cache puts the right token into each stored page,[^6] but a CDN or host cache cannot. If the error affects many visitors, exclude pages with forms there, including any page with a login module. Also bypass it for people who are logged in. Joomla sets a cookie named `joomla_user_state` for that purpose.[^7]

## Blank page or error 500

1. Look in the server's PHP error log. This is the only step that needs no change to the site.
2. If you can reach the administrator, set **Error Reporting** to Maximum under **System > Global Configuration > Server**, load the page, then set it back to None.[^1] If you cannot, edit `$error_reporting` in `configuration.php`.
3. If the error names an extension and the administrator is down too, disable it from the command line. `php cli/joomla.php extension:list` gives the ID,[^11] and `php cli/joomla.php extension:disable <id>` turns it off.[^10]

Leave **Debug System** off on a live site. It shows technical detail that Joomla itself calls a security risk.[^1]

## The site looks wrong after an update

Changes made directly in a core template such as Cassiopeia are overwritten by a core update. Changes in a template of your own are kept,[^14] which causes the opposite problem: an old copy running against new code.

Joomla tells you when the original of an override has changed.[^8] Open the template under **System > Site Templates** and look at the **Updated Files** tab.[^9] Compare each one, or rename your override to see whether the standard version cures the fault.
