---
title: How access works
summary: User groups decide what staff can do. Since version 4.22.1 a group can also forbid an action, and new stores block scripts and add-on uploads for everyone but the root administrator.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.cs-cart.com/latest/user_guide/users/user_groups/index.html
    quotes:
      - "Permissions from different groups are combined."
      - "An explicit prohibition in any group, including a system group, overrides permission for the same action."
      - "It applies automatically and cannot be renamed, disabled, deleted, or assigned manually."
      - "Can view only does not cancel editing permission granted by another group."
      - "The exemption from group restrictions applies to the root administrator of the entire store or marketplace"
      - "a group can grant a permission or leave it ungranted, but cannot explicitly forbid it"
      - "Under Settings privileges, select Custom access."
      - "from Forbidden to Unaffected by this group"
      - "Allow viewing settings, editing settings, and installing add-ons manually."
  - url: https://docs.cs-cart.com/latest/user_guide/settings/security_settings.html
    quotes:
      - "The setting is enabled on a fresh installation of version 4.22.1. After an upgrade from an earlier version, it remains disabled"
      - "installing add-ons from archives; using advanced HTML code without sanitization; managing administrator groups; managing administrator accounts."
      - "a store administrator without enabled ordinary group memberships retains the previous full access"
      - "Administrators without ordinary groups may lose access to work areas when you enable the new mode"
      - "Existing groups do not automatically receive the new permissions to install add-ons from archives or manage store administrators."
      - "Enable Improved access management in Security settings."
      - "If you disable this setting, system privileges, explicit prohibitions, permission dependencies, and the setting for undefined privileges stop applying."
      - "that administrator's access depends on system privileges and the setting for undefined privileges"
      - "Forbidden — do not grant access. This is the default value."
  - url: https://docs.cs-cart.com/latest/user_guide/users/administrators/admin_group.html
    quotes:
      - "Name your user group and set its Type to Administrator."
      - "Set the status to Active for the group you've just created."
      - "Go to Users → Administrators."
      - "Click the + New user group(s) button"
  - url: https://docs.cs-cart.com/latest/user_guide/users/administrators/index.html
    quotes:
      - "Administrators are users who can access both the storefront and the administration panel."
      - "You can manage administrator accounts just like any other user accounts."
  - url: https://docs.cs-cart.com/latest/developer_guide/api/index.html
    quotes:
      - "In Plus, only the root administrator can access the API."
      - "Relies on user group-defined privileges."
      - "Switch to the API access tab and check the Yes, allow this user to use the API box"
      - "auto-generated API key as password"
      - "Go to Customers → Administrators"
  - url: https://docs.cs-cart.com/latest/user_guide/users/access_tokens/index.html
    quotes:
      - "it doesn't replace an API key in the REST API settings"
      - "Open Settings → Access tokens to review other users' tokens."
      - "The token stops working immediately"
      - "an AI assistant can use a token to read your catalog through the MCP server"
  - url: https://docs.cs-cart.com/latest/user_guide/addons/vendor_privileges/index.html
    quotes:
      - "It is available only in Multi-Vendor Plus and Ultimate."
      - "Common permissions are configured under Users → User groups → Default vendor privileges."
  - url: https://docs.cs-cart.com/latest/user_guide/stores/index.html
    quotes:
      - "When you create the first administrator for a new storefront, the user automatically becomes the root administrator of this storefront."
      - "you cannot assign any user groups to them"
  - url: https://docs.cs-cart.com/latest/install/security.html
    quotes:
      - "$config['admin_index'] = 'admin.php';"
      - "limit access to the administration panel and storefront based on IP addresses"
  - url: https://docs.cs-cart.com/latest/developer_guide/addons/compatibility/adapting_4212_to_4221.html
    quotes:
      - "The core now has access tokens."
      - "A token stops working when its owner is disabled"
order: 1
---

Staff who use the admin panel are **administrators**.[^4] What each one can do comes from the user groups they belong to, and permissions from several groups add up.[^1] The **root administrator** of the whole store is exempt from group restrictions,[^1] so keep that account for yourself.

## Two sets of rules since 4.22.1

Version 4.22.1 added **Improved access management**, under **Settings → Security settings**. It is on in new stores and stays off after an upgrade.[^2] Find out which mode you are in before you change anything.

| | Off (upgraded stores) | On (new stores) |
|---|---|---|
| A group can | Allow[^1] | Allow or forbid[^1] |
| When groups disagree | The permission wins, because nothing can forbid it[^1] | **Forbidden** wins[^1] |
| Rules for all staff | Ignored[^2] | **Default administrator privileges**, applied automatically[^1] |
| An administrator in no group | Has full access[^2] | Depends on the default privileges, then on **Privileges not covered by user groups**, which starts as **Forbidden**[^2] |

The last row matters in both directions. In an upgraded store, forgetting to assign a group gives a new hire everything. If you then turn the new mode on, administrators without a group can lose access to their work until you set up the default privileges.[^2]

**Can view only** does not take editing rights away. If another group allows editing, the person can edit.[^1]

## What a new store forbids

On a fresh installation of 4.22.1, everyone except the root administrator is barred from four things:[^2]

- installing add-ons from an archive
- saving advanced HTML, which includes scripts
- managing administrator accounts
- managing administrator groups

This is why a script can vanish when a marketing colleague or an agency saves it, and why they cannot upload a tracking add-on. Allowing it in their group is not enough, because the ban is stronger. As the root administrator, open **Default administrator privileges**, change that one action from **Forbidden** to **Unaffected by this group**, and then allow it in a group for the people who need it. Uploading add-ons also requires permission to view and edit settings.[^1]

After an upgrade, existing groups do not receive the new permission to upload add-ons.[^2]

## Give someone access

1. Go to **[[fact:cs-cart#user_groups_path]]**, click **+ New user group(s)**, and set the type to **Administrator**. Set the privileges and create it.[^3]
2. Go to **Users → Administrators** and open the person's profile.
3. On the **User groups** tab, set the group's status to **Active**.[^3]

Some guides call the menu **Customers** instead of **Users**.[^5]

## Vendors and storefronts

In Multi-Vendor, permissions for vendors' staff come from the **Vendor Privileges** add-on. CS-Cart's documentation limits it to Multi-Vendor Plus and Ultimate.[^7] In Store Builder Ultimate, the first administrator you create for a new storefront becomes the root administrator of that storefront, and you cannot put that account in a group.[^8] Decide who that should be before you create it.

## Keys and tokens

- **REST API key.** Turned on per administrator, on the **API access** tab of the profile. It follows the person's group privileges. In Store Builder Plus, only the root administrator can use the API.[^5]
- **Access token.** New in 4.22.1,[^10] for services such as the MCP server. It does not work as a REST API key.[^6] Review everyone's tokens under **Settings → Access tokens**. Revoking one takes effect at once.[^6]

When someone leaves, disable the account. Their tokens stop working too.[^10] If they used the root account, change its password and its API key.

## Protect the login page

The panel opens at `admin.php` unless you rename the file and change `admin_index` in `config.local.php`. The **Access Restrictions** add-on can limit it to certain IP addresses.[^9]
