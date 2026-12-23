---
title: Add and remove users
summary: "Create an account and send its activation email, then suspend, deactivate or delete it when someone leaves."
status: proven
checked: 2026-12-22
sources:
  - url: https://craftcms.com/docs/5.x/system/user-management.html
    quotes:
      - "visit the Users control panel screen, then click New user"
      - "Users must be identified with at least an Email and a Username"
      - "Select Create and set permissions"
      - "The permissions screen will include a Save and send activation email button"
      - "Activate account without setting a password"
      - "They will be unable to log in or reset their password."
      - "User administration includes changing emails, sending password reset emails, setting passwords, and deactivating users."
      - "Moderation includes editing other users’ names, usernames, custom fields, and addresses, and sending activation emails."
      - "Public user registration is disabled by default"
      - "Select this group’s permissions carefully"
      - "Deactivate users by default: Place users in the Inactive state after registering, rather than sending an activation email."
      - "the user may be garbage-collected after remaining trashed for the configured softDeleteDuration"
      - "Craft Pro has no limitations on the number of registered users or groups, and supports public registration."
  - url: https://craftcms.com/docs/5.x/reference/config/general.html
    quotes:
      - "86400 (1 day) Defined by GeneralConfig::$verificationCodeDuration"
      - "The amount of time a user verification code can be used before expiring."
      - "2592000 (30 days) Defined by GeneralConfig::$softDeleteDuration"
      - "Any content assigned to a pending user will be deleted as well when the given time interval passes."
      - "0 Defined by GeneralConfig::$purgePendingUsersDuration"
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/elements/User.php
    quotes:
      - "'label' => Craft::t('app', 'Send activation email')"
      - "Craft::t('app', 'Copy activation URL…')"
      - "'label' => Craft::t('app', 'Suspend')"
      - "'label' => Craft::t('app', 'Deactivate')"
      - "Deactivating a user revokes their ability to sign in."
      - "($user->can('deleteUsers') && (!$this->admin || $user->admin))"
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/elements/deletionblockers/EntryAuthorsBlocker.php
    quotes:
      - "@since 5.10.0"
      - "assigned as an author."
      - "'Reassign {numEntries, plural, =1{entry} other{entries}}'"
      - "'Remove {numUsers, plural, =1{author} other {authors}} from {numEntries, plural, =1{entry} other{entries}}'"
      - "'label' => Craft::t('app', 'Delete {type}'"
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/services/Users.php
    quotes:
      - "only and admin should be able to suspend another admin"
      - "if (!$suspender->can('moderateUsers')) {"
  - url: https://craftcms.com/docs/5.x/reference/cli.html
    quotes:
      - "Whether to send the user an activation email."
      - "The group handles to assign the created user to."
      - "Whether the user should be an admin."
      - "The email or username of the user to inherit content when deleting a user."
      - "Whether the user should be hard-deleted immediately, instead of soft-deleted."
  - url: https://craftcms.com/knowledge-base/why-doesnt-craft-send-emails
    quotes:
      - "Sendmail is the default option"
      - "you can send password reset and account activation links yourself if you have permissions to manage users"
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/console/controllers/UsersController.php
    quotes:
      - "$this->confirm('Make this user an admin?')"
      - "$this->confirm('Set a password for this user?')"
      - "You must specify either --delete-content or --inheritor to proceed."
      - "and transfer their content to user"
order: 2
---

## Add someone

1. Open **Users** in the control panel and click **New user**. If the button is missing, your account lacks the permission or [the edition's user limit](doc:craft-cms/admin/access-overview#what-the-edition-allows) may be reached.
2. Enter an email address and a username, then choose **Create and set permissions**.
3. Assign groups or permissions. [Roles and permissions](doc:craft-cms/admin/roles) says which.
4. Click **Save and send activation email**.[^1]

The person sets their own password from the email. The code in the link works for one day by default.[^2] If it expires, open the account's action menu and choose **Send activation email** again.

If the email never comes, someone who may administrate users can choose **Copy activation URL** in the same menu and send the link another way.[^3] Then fix the mail setup. Craft uses the server's own `sendmail` until you change it, and that often fails quietly.[^7] [Common problems](doc:craft-cms/troubleshoot/common-problems#emails-do-not-arrive) has the steps.

You can also do it from a terminal:

```bash
php craft users/create --email=ana@example.com --username=ana --groups=editors --send-activation-email=1
```

The options are in Craft's command reference.[^6] The command stops to ask whether to make the person an admin and whether to set a password.[^8] Answer no to both, and the person chooses a password from the email. We have not run this example against a live project.

## Let people register themselves

Public registration needs Pro. It is off by default, and is switched on at **Settings → Users → Settings** with **Allow public registration**. You also have to build the registration form in your own templates.[^1]

Two settings on that screen matter most. The **Default User Group** decides what a stranger can do straight after signing up, so give it no control panel access. **Deactivate users by default** holds each new account until someone approves it.[^1]

## Remove someone

| Action | Effect | Use it when |
|---|---|---|
| Suspend | No sign-in and no password reset | You need them out now and may reverse it |
| Deactivate | Removes the ability to sign in and keeps the account | They have left but wrote content |
| Delete | Moves the account to the trash | The account should no longer exist |

**Suspend** and **Deactivate** are in the account's action menu.[^3] Suspending takes the **Moderate users** permission, and only an admin can suspend another admin.[^5] Deactivating takes **Administrate users**.[^1]

Deactivating is the safer default for a former author, because it leaves their name on their work.

### Before you delete

If the person is an author of any entries, Craft 5.10 and later lists them and makes you choose: **Reassign entries** to someone else, **Remove author from entries**, or **Delete entries**.[^4] The last one takes the entries off the site, so read the box carefully.

From a terminal, name the heir with `--inheritor`.[^6] Craft asks you to confirm before it deletes the account and transfers the content:[^8]

```bash
php craft users/delete ana@example.com --inheritor=editor@example.com
```

A deleted account stays in the trash for 30 days by default, and after that Craft may remove it for good.[^2] For a legal erasure request that wait may be too long, and the command's `--hard` option skips it.[^6]

Then remove the access that Craft does not control: the server, the code repository, the hosting account and any API tokens the person made.

## Accounts nobody activated

Pending accounts stay forever by default. The `purgePendingUsersDuration` setting clears them after a set time, but it also deletes any content assigned to them.[^2] Check for that first if you create accounts for authors ahead of time.
