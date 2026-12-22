---
title: Roles and permissions
summary: "Create a role per job, give it control panel access and only the sections it needs. Permissions from several roles add up and none can take away another."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.expressionengine.com/latest/control-panel/member-manager.html
    quotes:
      - "This means that if a member belongs to multiple roles they will have the sum of all the permissions granted by each of their roles."
      - "You can do that by clicking “New Role” button, or you can create a new role based on an existing one"
      - "You should be very careful when assigning permissions marked with a shield icon."
      - "If enabled, only Super Admin users can add or remove members to the role."
      - "Locked roles cannot be set as default role"
      - "Defines the permissions that members in this role have for creating/editing/deleting entries in each of the channels."
      - "the members would need access to respective upload directories to modify those"
      - "Granular administrative permissions can also be set per template group."
      - "the members in this role will not be able to access site pages that are using these templates"
      - "These members will have all the permissions granted by all of the roles within the Role Group."
      - "Members > Roles"
      - "Defines if members of this role can modify system settings"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/language/english/members_lang.php
    quotes:
      - "'can_access_cp' => 'Access control panel',"
      - "'can_access_design' => 'Access template manager',"
      - "'template_variables' => 'Template variables',"
      - "'edit_template_variables' => 'Edit variables',"
      - "'can_access_dock' => 'Access Front-End Content Management Tools',"
      - "'can_access_file_manager' => 'Access file manager',"
      - "'site_access' => 'Website Access',"
      - "'cp_access' => 'CP Access',"
  - url: https://docs.expressionengine.com/latest/templates/overview.html
    quotes:
      - "Enabling PHP in a template enables anyone with editing rights for that template to become a de-facto Super Admin"
      - "$config['allow_php'] = 'y';"
      - "the allow_php config override will automatically be set to ‘y’ if templates already exists that have PHP enabled"
  - url: https://docs.expressionengine.com/latest/control-panel/member-profile.html
    quotes:
      - "Lists every permission the member has based on the Roles assigned."
      - "Members > Profile > Access Overview"
  - url: https://docs.expressionengine.com/latest/msm/overview.html
    quotes:
      - "Member Role permissions are Site specific"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Controller/Design/Variables.php
    quotes:
      - "if (! ee('Permission')->can('edit_template_variables')) {"
order: 3
---

Roles are under **Members → Roles**. Click **New Role**, or open an existing role and copy it with **Clone to New Role** from the Save menu. A member can hold several roles and gets the sum of their permissions.[^1] You therefore cannot restrict someone by adding a role. You have to remove the one that allows too much.

## The four tabs

| Tab | What it sets |
|---|---|
| Role | Name, multi-factor requirement, security lock |
| Website Access | What members can do on the public site |
| CP Access | Which control panel sections they can open, and what they can do there |
| Template Access | Which *pages* they can view |

The last one is easy to misread. Clearing a template there stops people from seeing the pages that use it. The right to *edit* templates is on the CP Access tab.[^1]

## Set up an editor

On **CP Access**, turn on **Access control panel**.[^2] Then:

1. Under **Channel Entries**, choose for each channel whether the role can create, edit and delete.
2. Under **Files**, allow the upload directories those channels use. Without them, an editor cannot change a file field in an entry.[^1]
3. Turn on **Access Front-End Content Management Tools** if they should edit from the public page.[^2] They then see [uncached pages](doc:expressionengine/troubleshoot/common-problems#you-see-the-change-and-visitors-do-not).

Leave Settings, Utilities and Add-Ons off. Permissions with a shield icon affect the site's security.[^1]

## Let someone manage tags

A marketer who looks after tracking code does not need to edit templates. Keep the code in a [template variable](doc:expressionengine/setup/add-scripts#let-others-change-the-code). Then give the role **Access control panel**, **Access template manager**, and **Edit variables** under **Template variables**.[^2] The control panel checks that last permission on its own.[^6]

This is still a lot of trust. Whoever can edit the variable can run any JavaScript on every page, and the permission covers all variables, not only yours.

## Template editors can be stronger than they look

If PHP is allowed in a template, anyone who can edit it can run any code and is a Super Admin in practice. PHP needs `$config['allow_php'] = 'y'` in `config.php` as well as a setting on the template. The upgrade to version 6 turned the first one on for sites that already used PHP in templates, so check older sites.[^3]

Template permissions can be set for each template group.[^1] Give people only the groups they work on.

## Lock powerful roles

Turn on **Security Lock** for any role that can manage members or settings. Only Super Admins can then add or remove people. A locked role cannot be the default for new registrations.[^1]

**Role Groups** bundle several roles, and a member assigned to the group gets all of them.[^1] They are another place to look when someone can do more than expected.

## Check what a person can do

Open the member's profile and choose **Access Overview**. It lists every permission they have.[^4] With several sites in one installation, role permissions differ from site to site, so look at each one.[^5]
