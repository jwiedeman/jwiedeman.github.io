---
title: Add and remove users
summary: "Create the member under Members and give them a role. To shut someone out, remove their additional roles too, because the old role can stay ticked there."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.expressionengine.com/latest/control-panel/member-manager.html
    quotes:
      - "Members > Create"
      - "Username – The unique username for the user. This is a required field."
      - "Primary Role – The Role to assign the user to as Primary."
      - "Additional Roles – other roles to assign to member to extend the scope of permissions."
      - "permissions are additive"
  - url: https://docs.expressionengine.com/latest/troubleshooting/control-panel.html
    quotes:
      - "you will receive an email with a link that lets you reset your password"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Controller/Members/Members.php
    quotes:
      - "$roles[ee()->input->post('role_id')] = ee()->input->post('role_id');"
      - "show_error(lang('cannot_delete_super_admin'));"
      - "show_error(lang('can_not_delete_self'));"
      - "ee()->db->update('channel_titles', array('author_id' => $heir->getId()));"
      - "ee()->db->update('files', array('uploaded_by_member_id' => $heir->getId()));"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/legacy/libraries/Auth.php
    quotes:
      - "$always_disallowed = array(Member::GUESTS, Member::PENDING);"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Model/Member/Member.php
    quotes:
      - "->filter('role_id', 'IN', $this->getAllRoles()->pluck('role_id'))"
      - "// kill all sessions for this member except for the current one"
      - "$ip_address = ee('IpAddress')->anonymize($this->ip_address);"
      - "if (! $field->getItem('m_field_exclude_from_anon')) {"
  - url: https://docs.expressionengine.com/latest/control-panel/member-profile.html
    quotes:
      - "Members > Profile > Member Roles"
      - "Members > Profile > Username & Password"
      - "all personally identifying information is wiped from the system including their IP, username and screen name"
      - "Channel entry data and comments are preserved"
      - "Lists every permission the member has based on the Roles assigned."
      - "You can not change the role for Super Admins."
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/language/english/members_lang.php
    quotes:
      - "'member_delete_dont_reassign_entries' => 'Delete the member\\'s entries',"
      - "'member_delete_reassign_entries' => 'Reassign the member\\'s entries to:',"
      - "'cannot_change_your_group' => 'Super Admins cannot change their role assignment. Please have another Super Admin reassign you.',"
  - url: https://docs.expressionengine.com/latest/control-panel/settings/members.html
    quotes:
      - "Set whether site visitors are allowed to register for accounts."
      - "Inside the email is a special activation link that the user must visit within two days to activate their account."
      - "Only roles that don’t have “Security Lock” on can be selected."
  - url: https://docs.expressionengine.com/latest/control-panel/utilities/member-tools.html
    quotes:
      - "Username, Screen Name, and Email are required"
      - "Tools > Utilities > Member Import"
      - "Tools > Utilities > File Converter"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/language/english/utilities_lang.php
    quotes:
      - "a random encrypted password will be assigned to each imported user"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Controller/Members/Profile/Roles.php
    quotes:
      - "if (ee('Permission')->isSuperAdmin()) { $role_groups = ee('Model')->get('RoleGroup')"
      - "->filter('is_locked', 'n')"
order: 2
---

A new member who can open the control panel may change what you owe: from the second one on, the site [needs a Pro license](doc:expressionengine/admin/access-overview#the-second-user-needs-a-license).

## Add someone

1. Go to **Members** and create a new member.
2. Enter a username, email address and password.
3. Choose the **primary role**. Add further roles only if one is not enough, since their permissions add up.
4. Save.

You choose the password, and the form offers no invitation email.[^1] Rather than send the password in a message, set a long random one that you do not pass on. Tell the person the control panel address and their username, and have them use "Forgot Password?" on the login page. That sends a link for choosing their own.[^2] It also proves that the site can send email.

## Add many at once

**Tools → Utilities → Member Import** reads an XML file, and **File Converter** in the same menu makes one from a spreadsheet export. Username, screen name and email are required.[^9] If you leave out the password, each person gets a random one and has to reset it.[^10]

## Let people register themselves

This is for public members, not staff. Allow registration under **Settings → Member Settings** and choose a default role there. A role with Security Lock cannot be chosen. With activation by email, the person has two days to click the link.[^8]

## Remove access

Do this as a Super Admin, because other administrators are not shown role groups or locked roles.[^11] Open the member's profile, choose **Member Roles**, and do all of the following:

1. Set the primary role to **Banned** or **Members**.
2. Clear every other box under additional roles and role groups.
3. Save, then open **Access Overview** to confirm that no control panel permission is left.[^6]

Step 2 matters. When a member is created, the primary role is also stored among the additional roles.[^3] Permissions come from all of a member's roles, so changing only the primary one can leave the old access in place.[^5] The Banned role does not cancel the others. The password check itself turns away only guests and pending members.[^4] We read this in the 7.6.0 code and did not test it on a live site.

Then set a new password under **Username & Password**, which ends the person's other sessions.[^5] A Super Admin cannot demote their own account, so another one has to do it.[^7]

Also change what the account may have known: server logins, the database password and the store account.

## Delete or anonymize

| | What happens to their entries | Use it when |
|---|---|---|
| Remove roles | Nothing changes | Staff leave. This is the safe default |
| Anonymize | Kept, with the name replaced | Someone asks for their data to be erased but the content must stay |
| Delete | You choose: reassign them or delete them | The account was a mistake or is spam |

Anonymizing replaces the username and screen name, masks the IP address, and empties custom profile fields unless a field is set to be excluded.[^5] Entries and comments stay.[^6] When you delete a member who has entries, ExpressionEngine asks whether to **reassign** them to another member or **delete** them.[^7] Read that screen before confirming, because the second choice removes published content. Reassigning also moves the person's uploaded files to the new owner.[^3]

You cannot delete yourself or the only Super Admin.[^3]
