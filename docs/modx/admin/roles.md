---
title: 'Roles and policies'
summary: 'What the authority numbers mean, what each stock policy allows, and how to set up an editor or someone who manages only the tags.'
status: proven
checked: 2026-12-22
applies_to: MODX Revolution 3
sources:
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/roles.md
    quotes:
      - '**Lower numbers represent a stronger authority.**'
      - 'but a user Role with Authority 11 does NOT inherit any of the Group Policies from Role 10'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/_build/data/transport.core.usergrouproles.php
    quotes:
      - '''name'' => ''Member'', ''description'' => ''NULL'', ''authority'' => 9999,'
      - '''name'' => ''Super User'', ''description'' => ''NULL'', ''authority'' => 0,'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/lexicon/en/user.inc.php
    quotes:
      - 'Authority levels must be unique.'
      - 'There are users with this role. It cannot be deleted.'
      - 'authority can not be changed because this Role is currently assigned to one or more Access Control List entries.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/policies/index.md
    quotes:
      - 'Context administration policy with all default permissions.'
      - 'but no publishing Permissions (`publish_document` / `unpublish_document`)'
      - 'If you don''t do that all customizations will be lost when updating MODX to a newer version as they get overridden by the setup script.'
      - 'Media Source user policy, with basic viewing and using - but no editing - of Media Sources.'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/_build/data/transport.core.accesspolicies.php
    quotes:
      - 'modAccessPolicy::POLICY_DEVELOPER => [''about'', ''change_password'', ''change_profile'','
      - 'modAccessPolicy::POLICY_CONTENT_EDITOR => [''change_profile'', ''class_map'', ''countries'', ''delete_document'','
      - 'modAccessPolicy::POLICY_LOAD_ONLY => [''load''],'
      - '''new_document'', ''new_static_resource'', ''new_symlink'', ''new_weblink'', ''resource_duplicate'', ''resource_tree'', ''save_document'', ''source_view'','
      - '''edit_weblink'', ''element_tree'', ''empty_cache'','
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/security-tutorials/giving-a-user-manager-access.md
    quotes:
      - 'create a new role (lets call it "Editor") with an authority of 10.'
      - 'duplicate the administrator policy and rename it to whatever you want'
      - 'Context: ''mgr'' Minimum Role: ''Editor'', Access Policy ''AdminLite'''
      - 'Context: ''web'' Minimum Role: ''Editor'', Access Policy ''Load, List and View'''
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/security-tutorials/creating-a-second-super-admin-user.md
    quotes:
      - 'When you try to login using the other username with only a "Member" role, permission will be denied.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/policies/permissions/administrator-policy.md
    quotes:
      - 'To save any [Chunks]'
      - 'To edit any [Chunks]'
      - 'To view any [Chunks]'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/security-tutorials/restricting-an-element-from-users.md
    quotes:
      - 'Users in the Editors User Group will be able to see the elements, but they will be hidden from users outside the group.'
      - 'they wont be able to see the TVs'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/SECURITY.md
    quotes:
      - 'Scripts entered into the MODX manager (by a user with permission to do so) executing on the front-end is intentional product behavior'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/what-is-modx.md
    quotes:
      - 'are dynamic bits of PHP code that run when the page is loaded.'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/_build/data/transport.core.menus.php
    quotes:
      - '''text'' => ''acls'','
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/_build/resolvers/resolve.policies.php
    quotes:
      - 'modAccessPolicy::POLICY_CONTENT_EDITOR => modAccessPolicyTemplate::TEMPLATE_ADMINISTRATOR,'
order: 3
---

A role in MODX holds no permissions. It is a rank inside a user group, and the group's [ACLs](doc:modx/admin/access-overview) say which rank gets which policy. The policy is the list of permissions.

## Authority numbers

Lower is stronger. A role with authority 10 gets everything that its group grants to roles 10, 11 and up. A role with 11 gets nothing that needs 10.[^1]

Two roles come with MODX: **Super User** (0) and **Member** (9999).[^2] Leave gaps between the numbers you add, because each must be unique, and a role's number is locked once an ACL uses it. A role that someone holds cannot be deleted.[^3]

## Stock policies

| Policy | What it allows |
|---|---|
| Administrator | Everything, on a context[^4] |
| Developer | Nearly the same, without managing groups, resource groups or policies: templates, chunks, snippets, plugins, packages, settings[^5] |
| Content Editor | Create, edit and delete pages, but not publish them[^4] |
| Load, List and View | Look only[^4] |
| Load Only | Load an object, nothing more[^5] |
| Media Source User | View and use files, not change them[^4] |

Never edit a stock policy. An upgrade overwrites it and your changes are lost.[^4] Duplicate it, rename it and edit the copy.

## Set up an editor who can publish

These steps are adapted from the MODX tutorial,[^6] which adds the role to the Administrator group. A separate group is easier to review. Everything happens under [[fact:modx#acl_path]].[^12]

1. Under **Roles**, create `Editor` with authority 10.
2. Under **Access Policies**, duplicate **Administrator**, name the copy `Site Editor`, and untick what editors do not need. Keep `frames`, `publish_document` and `unpublish_document`.
3. Under **User Groups & Users**, create a group or edit an existing one.
4. Under its context access, add `mgr` with minimum role `Editor` and policy `Site Editor`.
5. Add `web` with minimum role `Editor` and policy **Load, List and View**.
6. Add the person to the group with the role `Editor`, and have them sign in again.

A common mistake is to add a colleague to the stock Administrator group as **Member**. Its grant asks for Super User, so the login is refused.[^7]

## Let someone manage tags and nothing else

Tracking code usually sits in a chunk. Content Editor has no permission for chunks,[^5] so a marketer with that policy cannot change it. Duplicate Content Editor, which already includes `frames`,[^5] and tick `view_chunk`, `edit_chunk`, `save_chunk`[^8] and `element_tree`. They are in the list because the policy uses the same template as Administrator.[^13] Untick the `document` permissions if the person should not edit pages. Do not start from a copy of Administrator here: it also grants packages, files and users,[^5] and you would have to find and remove each one. We worked this list out from the source and have not tested it, so sign in as the new user before you hand over the account.

These apply to all chunks. To hide the others, put them in a category and give another group access to it. The category then disappears for everyone outside that group.[^9] If you hide a template this way, editors also lose sight of its template variables, until their group gets **Load Only** on the category.[^9]

Leave out every permission for snippets and plugins. Snippets are PHP that runs on your server,[^11] so permission to write one amounts to server access. A chunk is less powerful but still puts any script on the site, and MODX treats that as intended behavior.[^10] Give it to people you would trust with the whole front end.
