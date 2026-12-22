---
title: Add and remove users
summary: Create accounts under Members, deactivate people who leave, and know what is lost before you delete an account.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/install/base/single_pages/dashboard.xml
    quotes:
      - 'name="Add User" path="/dashboard/users/add"'
      - 'name="Search Users" path="/dashboard/users/search"'
      - 'name="User Groups" path="/dashboard/users/groups"'
      - 'name="Bulk User Assignment" path="/dashboard/users/groups/bulk_user_assignment"'
      - 'name="Account Options" path="/dashboard/system/registration/open"'
      - 'name="User Deactivation Settings" path="/dashboard/system/registration/deactivation"'
      - 'name="Password Requirements" path="/dashboard/system/registration/password_requirements"'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/single_pages/dashboard/users/add.php
    quotes:
      - 't(''Place this user into groups'')'
      - '$form->submit(''add'', t(''Add'')'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/concrete.php
    quotes:
      - 'A username may only contain letters, numbers, dots (not at the beginning/end), and underscores (not at the beginning/end).'
      - '''maximum'' => 64, ''minimum'' => 3,'
      - '''maximum'' => 128, ''minimum'' => 5, ''required_special_characters'' => 0,'
      - '''threshold'' => 120, // in days'
      - '''enable_login_threshold_deactivation'' => false,'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/User/RegistrationService.php
    quotes:
      - '// Now we notify any relevant users.'
      - '$type = $this->application->make(''manager/notification/types'')->driver(''user_signup'');'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/elements/dashboard/users/header.php
    quotes:
      - 'Are you sure you want to deactivate this user?'
      - 'Are you sure you want to permanently remove this user?'
      - 'Are you sure you force the user to change their password at next login?'
      - 'This will end your current session and sign you in as %s'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/User/User.php
    quotes:
      - 'if (!$row[''uIsActive'']) { return false; }'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/User/UserInfo.php
    quotes:
      - '// we will NOT let you delete the admin user'
      - '''update Users set uIsActive = 0 where uID = ? limit 1'','
      - '''DELETE FROM Logs WHERE uID = ?'''
      - '// Delete private file sets from this user'
      - '''UPDATE Pages set uID = ? WHERE uID = ?'', [(int)USER_SUPER_ID'
      - '''UPDATE Blocks set uID = ? WHERE uID = ?'', [(int)USER_SUPER_ID'
      - '// Conversation messages and ratings should be detached from the user'
      - '$expressEntity->setAuthor($superAdminEntity);'
  - url: https://documentation.concretecms.org/9-x/user-guide/running-website/user-management
    quotes:
      - 'Set the Activated field to Inactive.'
      - 'Click on the user''s name and then Activate User.'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/single_pages/dashboard/system/registration/open.php
    quotes:
      - 'Off - only admins can create accounts from Dashboard'
      - 'On - anyone can create an account from Login page'
      - 'Validate - anyone can create an account from Login page, once validated by email'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/single_pages/dashboard/system/registration/deactivation.php
    quotes:
      - 'You will need to run the "Deactivate Users" job in order for these deactivations to actually occur.'
      - 'Any person can attempt to log into any account, causing account deactivation'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/single_pages/dashboard/users/add_group.php
    quotes:
      - 'Automatically remove users from this group.'
      - '''DEACTIVATE'' => t(''Deactivate the user account''),'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/install/base/permissions.xml
    quotes:
      - '<permissionkey handle="sudo" name="Sign in as User" package="" category="user"> </permissionkey>'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Http/DefaultDispatcher.php
    quotes:
      - 'if (!$user->checkLogin()) { $isActive = $user->isActive(); $user->logout();'
      - 'return Redirect::to(''/login'', ''account_deactivated'')->send();'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/controllers/single_page/dashboard/users/groups/bulk_user_assignment.php
    quotes:
      - 'Validate the CSV file and extract all mail addresses.'
      - 'The given CSV file contains more than one column.'
      - '$removeUnlistedUsers = $this->request->request->has(''removeUnlistedUsers'');'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/authentication/concrete/required_password_upgrade.php
    quotes:
      - 'Reset and Email Password'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/authentication/concrete/controller.php
    quotes:
      - '$mh->to($userInfo->getUserEmail());'
      - '$mh->load(''forgot_password'');'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/controllers/single_page/dashboard/users/search.php
    quotes:
      - '$this->canDeleteUser = $this->canEdit && $tp->canDeleteUser() && $me->getUserID() != $ui->getUserID();'
order: 2
---

## Add a user

1. Go to **Dashboard → Members → Add User**.[^1]
2. Enter a username, password and email address.
3. Check the groups under **Place this user into groups**.[^2] Without one, the account can log in but gets only what every registered user has. See [how access works](doc:concrete-cms/admin/access-overview).
4. Click **Add**.[^2]

Usernames have 3 to 64 letters, numbers, dots and underscores. Hyphens are refused. Passwords need only five characters by default, with no rule about what they contain.[^3] Raise that first under **Dashboard → System & Settings → Login & Registration → Password Requirements**.[^1]

Concrete notifies people subscribed to sign-ups,[^4] but the code that creates the account sends the new user nothing. Tell them the address, username and password yourself. Then open their account and click **Reset Password**, which forces a change at the next login.[^5] When they enter the password you gave them, Concrete does not let them in but offers a button that emails them a link to set a new one.[^15][^16] If the site cannot send email, they are locked out, so test that first.

To put many existing accounts into a group, use **Dashboard → Members → User Groups → Bulk User Assignment**.[^1] It takes a CSV file with one column of email addresses. One option removes everyone who is not in the file from the group, so check it before you start.[^14]

## Let people register themselves

**Dashboard → System & Settings → Login & Registration → Account Options**[^1] has three choices: off, on, and on after the email address is confirmed.[^9] Leave it off unless the site has members. Every account joins Registered Users, and [tracking that skips logged-in users](doc:concrete-cms/setup/add-scripts#leave-editors-out) will skip them.

## Give access for a limited time

A group can remove its members by itself. When you add a group, check **Automatically remove users from this group** and set a date or a period. It can also deactivate the account.[^11] Use this for contractors.

## Remove a user

Open the account from **Dashboard → Members** and click **Deactivate**.[^5] The next page the person opens logs them out and sends them to the login page, even in a session that was already running.[^6][^13] Only a flag on the account changes,[^7] so everything they made stays under their name.

To find the account later, open the advanced search, add the **Activated** field and set it to inactive. Then open the account and activate it.[^8]

**Delete** cannot be undone.[^5] Concrete then does the following:[^7]

| Data | What happens |
|---|---|
| Pages and blocks | Reassigned to the original `admin` account |
| Form and other Express entries | Kept, with `admin` as the author |
| Log entries recorded under the account | Deleted |
| Private file sets | Deleted |
| Comments | Kept, without the author |

The deleted log entries are the reason to deactivate after a security incident: deleting the account removes evidence. Delete when someone has a right to have their data erased.

You cannot delete your own account,[^17] and nobody can delete the original `admin` account.[^7]

## Deactivate unused accounts

**Login & Registration → User Deactivation Settings**[^1] can deactivate accounts that have not logged in for a while. It is off by default, with a threshold of 120 days.[^3] Turning it on is not enough: the **Deactivate Users** task has to run as well.[^10] Run it under **[[fact:concrete-cms#tasks_path]]**, or [set up the scheduler](doc:concrete-cms/troubleshoot/common-problems#the-database-keeps-growing) so that it runs by itself.

The same page can deactivate an account after failed logins. Be careful with it. Anyone who knows a username can lock that person out.[^10]

## See the site as a user

**Sign in As User** on the account page ends your session and logs you in as that person.[^5] No group has the right at first, so only `admin` sees the button.[^12]
