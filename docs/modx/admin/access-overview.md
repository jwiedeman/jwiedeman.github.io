---
title: 'How access works'
summary: 'Permissions belong to user groups, apply per context and only add up. A change may not reach people who are already signed in.'
status: proven
checked: 2026-12-22
applies_to: MODX Revolution 3
sources:
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/index.md
    quotes:
      - 'ACLs usually have the following:'
      - '**Principal** - The object that is getting the access permissions. This is in MODX, by default, a User Group.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/user-groups.md
    quotes:
      - 'Permissions in MODX are granted to _User Groups_, not to individual users'
      - '**Context Access** -- this is where you would define access to the manager or to a front-end login portal.'
      - '**Element Category Access** -- this is where you could limit access to only certain Chunks'
      - '**Media Source Access** -- this is where you could limit access to certain folders on the filesystem or S3 buckets.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/policies/permissions/index.md
    quotes:
      - 'MODX permissions are always additive'
      - 'Adding more policies will never remove permissions for a user.'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modAccessibleObject.php
    quotes:
      - 'if ($user->get(''sudo'')) { return true;'
      - 'if ($principalAuthority <= $applicablePolicy[''authority'']) {'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/setup/includes/new.install.php
    quotes:
      - '$user->setSudo(true);'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/policies/acls.md
    quotes:
      - 'does **not** unlock manager publish controls. You need a Context Access ACL on **`mgr`**.'
      - 'are a different ACL surface. The current manager publish UI and save path do not use them.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/resource-groups.md
    quotes:
      - 'Membership alone does not hide the page. You still need a User Group and an ACL on the Resource Group.'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modUser.php
    quotes:
      - '$_SESSION["modx.user.{$id}.attributes"] = $this->_attributes;'
      - '$stale = array_search($context, $staleContexts);'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modCacheManager.php
    quotes:
      - 'UPDATE {$this->modx->getTableName(modUser::class)} SET {$this->modx->escape(''session_stale'')}'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/lexicon/en/topmenu.inc.php
    quotes:
      - 'This will destroy all current and recent user sessions, including your own, forcing everyone to login again.'
      - 'NOTE: This does not affect other user sessions.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/policies/permissions/administrator-policy.md
    quotes:
      - 'To use the MODX Manager UI at all.'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/Processors/Security/Login.php
    quotes:
      - 'if (!$this->modx->hasPermission(''frames'')) {'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/security-tutorials/more-on-the-anonymous-user-group.md
    quotes:
      - 'they will get a 404 Page Not Found response. If you want them to see a 401 Unauthorized response instead'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/Processors/Context/Create.php
    quotes:
      - 'if ($this->getProperty(''enableAnonymous'', true)) { $this->enableAnonymousAccess();'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/contexts.md
    quotes:
      - 'Note that new contexts don''t automatically get "load" permission for Anonymous users'
order: 1
---

You never give a permission to a person in MODX. You put the person in a user group, and the group receives permissions.[^2] Each grant, called an ACL, has four parts:[^1]

| Part | Question it answers | Example |
|---|---|---|
| User group | Who? | Editors |
| Minimum role | How senior in that group? | Member (9999) |
| Target | Where? | The `mgr` context |
| Access policy | What may they do? | Content Editor |

A role is a number, and a lower number is stronger. A person passes when their number is equal to or below the one in the grant.[^4] [Roles and policies](doc:modx/admin/roles) covers both parts and the steps for creating an editor.

## What can be a target

- **A context.** `mgr` is the Manager and `web` is the public site. Nobody gets into the Manager without the `frames` permission on `mgr`.[^11][^12]
- **A resource group**, which is a set of pages.
- **An element category**, which can hold the chunks and templates that carry your tags.
- **A media source**, which is a folder or an S3 bucket.[^2]

## Grants only add up

If any of a person's groups allows something, it is allowed. Adding a stricter policy never takes a permission away.[^3] To restrict someone, remove the grant that is too wide.

The **Sudo User** flag skips every check.[^4] The account created during installation has it,[^5] so never test permissions with that account. Everything will seem to work.

## Grants that do not do what they seem to

**Publishing granted on `web`.** The Publish controls in the Manager check `publish_document` on `mgr`. A grant on the public context has no effect there, and neither do the `publish` permissions in a resource policy.[^6]

**A page placed in a resource group.** The page stays public until a user group has an ACL on that resource group.[^7] After that, visitors who are not signed in get a 404. To send a 401 and your own sign-in page, give the Anonymous group **Load Only** on it.[^13]

**A new context.** The MODX page on contexts says that visitors get no access to it until you grant it.[^15] The 3.2.5 source does the opposite: a context created in the Manager gives the Anonymous group **Load Only** straight away.[^14] For a private site, remove that grant from the Anonymous group.

## Make a change take effect

MODX keeps a person's permissions in their session.[^8] Removing someone from a group can therefore leave their open session as powerful as before.

[[fact:modx#logout_all_path]] ends all sessions, including yours.[^10] Use it after you take access away. **Flush Your Permissions**, in the same menu, says that it does not affect other sessions.[^10] In the 3.2.5 source, it marks the permissions of every account as out of date,[^9] so they are read again without a new login.[^8] We read this in the code and have not tested it, so use the full logout when it matters.
