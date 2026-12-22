---
title: 'Add and remove users'
summary: 'Go to Administration > Users, choose Create editor, assign a group and save. To remove someone, disable the account first, which ends their session.'
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/UserManagement/UserSetup/Index.html
    quotes:
      - 'Click the button "Create editor" (1) or "Create admin" (2)'
      - 'Until TYPO3 V14 this module was called System > Backend Users.'
      - 'Use the User menu on the top right to find the "Exit switch user mode" button'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/UserManagement/BackendUsers/Index.html
    quotes:
      - 'Reset password - only available if the user has an email address in their settings.'
      - 'Simulate the backend user to try out the permissions.'
      - 'Compare the permissions of two or more backend users'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/12.4.x/Feature-106743-IntroduceSudoModeEvents.rst
    quotes:
      - 'requires step-up authentication when attempting to manipulate backend user accounts'
      - 'this behavior may pose challenges when integrating remote single sign-on (SSO) providers'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Configuration/DefaultConfiguration.php
    quotes:
      - '''minimumLength'' => 8, ''upperCaseCharacterRequired'' => true, ''lowerCaseCharacterRequired'' => true, ''digitCharacterRequired'' => true, ''specialCharacterRequired'' => true'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/Backend/AccessControl/PasswordReset/Index.html
    quotes:
      - 'The email address is used only once for all backend users of the instance.'
      - 'The link is valid for 2 hours'
      - 'no third-party login has been used'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Configuration/TCA/be_users.php
    quotes:
      - '''passwordGenerator'' => [ ''renderType'' => ''passwordGenerator'''
      - '''disabled'' => ''disable'', ''starttime'' => ''starttime'', ''endtime'' => ''endtime'''
      - '''timeRestriction'' => [ ''showitem'' => ''starttime, endtime'''
      - '''delete'' => ''deleted'''
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/PermissionsManagement/GeneralRecommendations/Index.html
    quotes:
      - 'use the feature to set an expiration date on accounts'
      - 'avoid usage of generic usernames like editor'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/backend/Classes/Command/CreateBackendUserCommand.php
    quotes:
      - './bin/typo3 backend:user:create --no-interaction'
      - 'Using this can be a security risk since the password may end up in shell history files.'
      - 'in case a user was deleted and will be restored, this could cause duplicated usernames'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/Authentication/MultiFactorAuthentication/Index.html
    quotes:
      - 'Do not require multi-factor authentication (default)'
      - 'Require multi-factor authentication only for admin users'
      - 'MFA needs to be disabled by an administrator for this specific user'
      - 'It is only meant as a fallback provider'
      - 'The user TSconfig option overrules the global configuration.'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Classes/Authentication/AbstractUserAuthentication.php
    quotes:
      - '$userRecord = $this->getRawUserByUid($this->userSession->getUserId() ?? 0);'
      - '$query->setRestrictions($this->userConstraints());'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/beuser/Resources/Private/Language/locallang.xlf
    quotes:
      - '<source>End session</source>'
      - '<source>Online users</source>'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/Troubleshooting/TYPO3.html
    quotes:
      - 'You can also use command vendor/bin/typo3 install:password:set to change the install tool password.'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/Troubleshooting/SystemModules.html
    quotes:
      - 'The TYPO3 CMS backend logs a number of actions performed by backend users'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/backend/Classes/Utility/BackendUtility.php
    quotes:
      - 'Returns an array with be_users records of all user NOT DELETED sorted by their username'
order: 2
---

Only an admin can do this. Set up a [group](doc:typo3/admin/roles) first, because an editor without one has nothing to edit.

## Add an editor

1. Go to **Administration > Users**. Before version 14 this was **System > Backend Users**.
2. Click **Create editor**. **Create admin** is for people who run the site.[^1]
3. Enter a username and password and choose the group. Use one account per person and a name you can recognize.[^7] The default password rule asks for at least eight characters with upper case, lower case, a digit and a special character.[^4] A button beside the field generates one.[^6]
4. Fill in the email address. Without it nobody can send the person a reset link.[^2]
5. For temporary staff, set a stop date on the Access tab.[^6] TYPO3 recommends this for students and temps.[^7]
6. Save. TYPO3 may ask for your own password again, because changes to accounts have to be confirmed since a 2025 security fix. If you log in through single sign-on, that step can fail and needs an adjustment by a developer.[^3]

Do not mail a password. Generate one, keep it to yourself, and use **Reset password** in the user list so the person receives a link. The link works for two hours, and only if no other back-end account uses the same address.[^5]

On the server, `vendor/bin/typo3 backend:user:create` asks the same questions. Let it prompt for the password, since one given on the command line can stay in the shell history.[^8]

## Check what they see

In the user list, click the switch-user button to work as that person, and leave through **Exit switch user mode** in the user menu.[^1] The list also shows a combined view of a user's rights and can compare two users.[^2] If pages are missing, read [what a user needs to edit a page](doc:typo3/admin/access-overview#what-a-user-needs-to-edit-a-page).

## Require a second factor

Users can set up an authenticator app themselves, but nothing makes them.[^9] To require it of admins, add this to `config/system/additional.php`:

```php
$GLOBALS['TYPO3_CONF_VARS']['BE']['requireMfa'] = 3;
```

The other values are 1 for everyone, 2 for users who are not admins and 4 for maintainers only. The user TSconfig option `auth.mfa.required = 1` does the same for one group and overrides the global value. Tell people to turn on recovery codes too. Someone who has lost their device and has no codes needs an admin to turn the second factor off in their user record.[^9]

## Remove someone

1. **Disable the account** in the user list. TYPO3 reads the account again on each request and skips disabled ones,[^10] so an open session stops working too. To end a session without disabling the account, use **End session** in the **Online users** view.[^11]
2. **If they were a maintainer**, change the installation password with `vendor/bin/typo3 install:password:set` (version 14 and later).[^12] It is shared, not tied to an account. Together with access to the server's files it is [enough to create a new admin](doc:typo3/admin/access-overview#get-in-when-no-admin-can).
3. **Delete later, or not at all.** A deleted user is only marked as deleted in the database,[^6] but the change history of a record looks up names only among accounts that are not deleted.[^14] Disabling keeps the name next to old changes. **Administration > Log** shows what an account did.[^13]

Access to the server, the code repository and the hosting panel is outside TYPO3. Remove that separately.
