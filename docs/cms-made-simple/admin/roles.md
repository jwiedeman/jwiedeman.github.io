---
title: "Roles and permissions"
summary: "What the default Admin, Editor and Designer groups can do, which permissions carry the most power, and how to build a group for tag work."
status: proven
checked: 2026-12-22
applies_to: CMS Made Simple 2.2
sources:
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/ad9a121ee8a666f5f335cc6c04c6564c78260309/phar_installer/app/install/base.php
    quotes:
      - "$admin_group->description = 'Members of this group can manage the entire site.';"
      - "$editor_group->GrantPermission('Manage All Content');"
      - "$designer_group->GrantPermission('Add Templates');\n$designer_group->GrantPermission('Manage Designs');\n$designer_group->GrantPermission('Modify Templates');\n$designer_group->GrantPermission('Manage Stylesheets');\n$designer_group->GrantPermission('Manage All Content');"
      - "$designer_group->GrantPermission('Modify Files');\n$designer_group->GrantPermission('Modify User-defined Tags');"
      - "$editor_group->GrantPermission('Manage My Account');\n$editor_group->GrantPermission('Manage My Settings');\n$editor_group->GrantPermission('Manage My Bookmarks');"
      - "$designer_group->GrantPermission('Manage My Account');\n$designer_group->GrantPermission('Manage My Settings');\n$designer_group->GrantPermission('Manage My Bookmarks');"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/lang/en_US.php
    quotes:
      - "A user with this permission can perform all tasks on any and all content pages"
      - "A user with this permission has additional editor privileges on all content pages"
      - "$lang['groups'] = \"Backend Groups\";"
      - "$lang['groupperms'] = \"Backend Group Permissions\";"
      - "$lang['addgroup'] = \"Add New Group\";"
      - "$lang['info_user_switch'] = \"Test as this user\";"
      - "$lang['users'] = \"Backend Users\";"
      - "$lang['groupassignments'] = \"Backend Group Assignments\";"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.ContentBase.php
    quotes:
      - "$basic_attributes = array('title','parent');"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/CMSContentManager/lib/class.ContentListBuilder.php
    quotes:
      - "$this->_module->CheckPermission('Remove Pages') && check_authorship($this->_userid,$page_id)"
      - "$this->_module->CheckPermission('Reorder Content') && $contentops->CheckPeerAuthorship($this->_userid,$page_id)"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/CMSContentManager/action.admin_editcontent.php
    quotes:
      - "if( !$this->CheckPermission('Add Pages') ) {"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.CmsAdminThemeBase.php
    quotes:
      - "$this->_perms['sitePrefPerms'] = check_permission($this->userid, 'Modify Site Preferences')"
      - "$this->_perms['adminPerms'] = $this->_perms['sitePrefPerms']"
      - "$items['adminlog'] = array('url'=>'adminlog.php','parent'=>'siteadmin'"
      - "$this->_perms['codeBlockPerms'] = check_permission($this->userid, 'Modify User-defined Tags');"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.usertagoperations.inc.php
    quotes:
      - "eval($code);"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/adduser.php
    quotes:
      - "$assign_group_perm = check_permission($userid, 'Manage Groups');"
      - "$groups = GroupOperations::get_instance()->LoadGroups();"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/FileManager/FileManager.module.php
    quotes:
      - "public function AccessAllowed() { return $this->CheckPermission(\"Modify Files\"); }"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/News/method.install.php
    quotes:
      - "$this->CreatePermission('Modify News', 'Modify News');\n$this->CreatePermission('Approve News', 'Approve News For Frontend Display');\n$this->CreatePermission('Delete News', 'Delete News Articles');"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/listusers.php
    quotes:
      - "// switch user functionality is only allowed to members of the admin group"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/DesignManager/DesignManager.module.php
    quotes:
      - "if( $this->CheckPermission('Add Templates') ||\n            $this->CheckPermission('Modify Templates') ||"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/contenttypes/Content.inc.php
    quotes:
      - "$props = parent::GetEditableProperties();\n\n\t\t// add in content blocks"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.contentoperations.inc.php
    quotes:
      - "if( !in_array($peers[$i]->get_tag('id'),$access) ) return FALSE;"
order: 3
---

A new installation has three groups. These are the rights the installer gives them, read from the version 2.2.21 installer, the last one we found in the public repository:[^1]

| Group | Site-wide permissions |
|---|---|
| **Admin** | Everything, without ticking a box |
| **Editor** | Manage All Content |
| **Designer** | Manage All Content, Add Templates, Modify Templates, Manage Stylesheets, Manage Designs, Modify Files, Modify User-defined Tags |

Editor and Designer also include **Manage My Settings**, **Manage My Bookmarks** and **Manage My Account**.[^1] The last one lets people change their own password, so tick it in any group you create.

Two things here surprise people. An Editor has no File Manager, because that needs **Modify Files**.[^9] A Designer can run PHP on your server, because User Defined Tags are PHP code.[^7]

## What the important permissions open

| Permission | What the person can do |
|---|---|
| Manage All Content | Everything on every page[^2] |
| Modify Any Page | Edit every page, but only the text blocks, title, parent and [any opened fields](doc:cms-made-simple/admin/access-overview#pages-have-owners-and-editors)[^2][^3][^13] |
| Add Pages | Create or copy a page[^5] |
| Remove Pages | Delete pages they own or are an editor of[^4] |
| Reorder Content | Move a page among its neighbors, if they can edit all of those neighbors[^4][^14] |
| Modify News, Approve News, Delete News | Exist only if the News module is installed[^10] |
| Modify Templates | Change templates in Design Manager[^12] |
| Modify Site Preferences | Open **Site Admin**, including Global Settings, the cache and the log[^6] |
| Modify User-defined Tags | Write PHP that runs on the site[^7] |
| Manage Users, Manage Groups | Create accounts and choose their groups[^8] |

Treat the last three rows and **Modify Modules** as administrator rights. A person who can run PHP, or who can choose which groups an account belongs to, can reach everything else.

## Make a group

1. Go to **User Management > Backend Groups** and choose **Add New Group**.[^2]
2. Open **User Management > Backend Group Permissions** and tick the group's permissions.[^2]
3. Put people in the group under **User Management > Backend Group Assignments**.[^2]

Then test it. In **User Management > Backend Users**, a member of the Admin group can use **Test as this user** to see the admin as that person does.[^2][^11] Log out afterwards to return to your own rights.

## A group for tracking tags

Someone who only [adds scripts](doc:cms-made-simple/setup/add-scripts) in Global Metadata needs **Modify Site Preferences**, which also opens every other global setting.[^6] **Modify Templates** is the alternative if your tags sit in a template.

Neither is small. If the person's work is mostly in a tag manager, install the container once yourself and give them access there instead of here.
