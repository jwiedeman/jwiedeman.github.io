---
title: How access works
summary: There are three ways into a Bludit site, namely the admin panel, the API and the files on the server. Whoever can edit the files controls everything.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/login.class.php
    quotes:
      - 'public function verifyUser($username, $password)'
      - "if ($userDB === false || $userDB['password'] === '!') {"
      - '$this->invalidateRememberMe();'
      - '// Invalidate all tokens on the user databases'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/users.class.php
    quotes:
      - 'return sha1($password.$salt);'
      - "$row['password'] = $this->generatePasswordHash($args['password'], $row['salt']); $row['tokenAuth'] = $this->generateAuthToken();"
      - "$this->db[$username]['tokenRemember'] = '';"
  - url: https://docs.bludit.com/en/api/authentication
    quotes:
      - 'A static token shared by the whole installation. Required for every request, read or write.'
      - 'A per-user token, tied to an account with the Administrator role. Required for write endpoints'
      - 'The API Token is regenerated when the API plugin is reinstalled.'
      - 'Admin panel > Manage > Users > {Username} > Security > Authentication Token'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-plugins/api/plugin.php
    quotes:
      - "$draft = (isset($args['draft']) ? $args['draft'] == 'true' : false);"
      - '$list = $pages->getList($pageNumber, $numberOfItems, $published, $static, $sticky, $draft, $scheduled);'
      - '// (GET) /api/users'
      - '// (PUT) /api/settings'
      - '''<input name="token" type="text" dir="auto" value="'' . $this->getValue(''token'')'
  - url: https://docs.bludit.com/en/security/brute-force-protection
    quotes:
      - "'minutesBlocked'=>5"
      - "'numberFailuresAllowed'=>10"
  - url: https://docs.bludit.com/en/security/password-recovery
    quotes:
      - 'You can recover the password for the admin user using the recovery.php script.'
      - 'A new password for the admin user is generated and displayed in the browser.'
      - 'we recommend delete the recovery.php file by hand'
  - url: https://docs.bludit.com/en/webservers/nginx
    quotes:
      - 'don''t forget to forbid access to PHP files inside the /bl-kernel/ folder, as well as the /bl-content/databases, /bl-content/pages, and /bl-content/workspaces folders'
  - url: https://github.com/bludit/bludit/blob/3.22.0/.htaccess
    quotes:
      - 'RewriteRule ^bl-content/(databases|workspaces|pages|tmp)/.*$ - [R=404,L]'
  - url: https://docs.bludit.com/en/security/custom-admin-panel-url
    quotes:
      - 'You can change it by editing the /bl-kernel/boot/variables.php file. Change the ADMIN_URI_FILTER constant to your own chosen value.'
  - url: https://github.com/bludit/bludit/security/advisories/GHSA-rpq2-j9w3-h4jw
    quotes:
      - 'active sessions remain valid even after the corresponding user account has been physically deleted from the database'
      - 'Patched versions 3.22.0'
  - url: https://github.com/bludit/bludit/security/advisories/GHSA-ggqg-xvx6-hgwh
    quotes:
      - 'any user with a pre-existing "Remember Me" cookie can bypass the account disablement'
      - 'Patched versions 3.22.0'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/variables.php
    quotes:
      - "define('REMEMBER_COOKIE_EXPIRE_IN_DAYS', 30);"
  - url: https://docs.bludit.com/en/developers/folder-structure
    quotes:
      - 'users.php <-- Database: users'
order: 1
---

| Way in | What it takes | What it gives |
|---|---|---|
| Admin panel at `/admin/` | A username and password[^1] | Whatever [the role](doc:bludit/admin/roles) allows |
| API plugin, reading | The API token, one for the whole site[^3] | Pages, tags, categories, user profiles and the list of files on a page[^4] |
| API plugin, writing | The API token and an Administrator's authentication token[^3] | Creating, changing and deleting pages, uploading files, and reading and changing settings[^3][^4] |
| FTP, SSH or the hosting panel | An account with the host | Everything, including the user file |

There are no groups and no guest invitations. To let an agency work on tags, [add an account](doc:bludit/admin/add-users) as Administrator, because plugins need that role. If the site already loads a tag manager, access to the tag manager is enough.

## Treat the files as the master key

Users live in `bl-content/databases/users.php`.[^13] Passwords in it are salted SHA-1 hashes,[^2] a fast and outdated method, so a stolen copy can be attacked quickly. Use long random passwords, and do not leave backups of `bl-content/` where the web can reach them.

On Apache, the `.htaccess` file that comes with Bludit blocks that folder.[^8] nginx ignores `.htaccess`, so [the rules have to go into its own configuration](https://docs.bludit.com/en/webservers/nginx).[^7]

## API tokens

Read access covers more than the public site. Anyone with the API token can also ask for drafts and scheduled pages.[^4] If it leaks, type a new long random value over it in the API plugin's settings,[^4] or deactivate the plugin and activate it again to have one generated.[^3]

An Administrator's authentication token is at **Manage → Users → (name) → Security**.[^3] Setting a new password replaces it.[^2]

## End somebody's access at once

Run 3.22.0 or later. In older versions a deleted person who was still signed in kept working,[^10] and a disabled person could return with a "Remember me" cookie.[^11]

Either [disable or delete the account](doc:bludit/admin/add-users#remove-somebody). Both end the session at the person's next click,[^1] and neither leaves a "Remember me" token behind.[^2] Decide first: the delete buttons disappear once an account is disabled. To end a session but keep the person, disable the account and then set a new password.

A new password by itself is not enough. On our 3.22.0 test site a signed-in Administrator kept working after somebody else changed the password. The "Remember me" token also stays as it was,[^2] and its cookie lasts 30 days.[^12]

One surprise in the other direction: when anybody signs out, Bludit clears the "Remember me" tokens of all users.[^1]

## Locked out

- **"IP address has been blocked":** ten failed attempts block the address for five minutes.[^5] Wait. If everybody is blocked at once, [the site is behind a proxy](doc:bludit/troubleshoot/common-problems#everybody-is-blocked-from-signing-in).
- **Lost password for `admin`:** upload the vendor's `recovery.php` to the site's main folder and open it in a browser. It shows a new password, then tries to delete itself. Check that it is gone, because anybody who opens it gets the password.[^6]
- **Lost password for anyone else:** an Administrator sets a new one on the person's **Security** tab.

You can move the sign-in page by changing `ADMIN_URI_FILTER` in `bl-kernel/boot/variables.php`.[^9] An upgrade replaces that file, so write the change down.
