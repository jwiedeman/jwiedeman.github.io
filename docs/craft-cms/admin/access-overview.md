---
title: How access works
summary: "The edition sets how many accounts you can have, groups and permissions set what they can do, and an account's status decides whether it can sign in."
status: proven
checked: 2026-12-22
sources:
  - url: https://craftcms.com/docs/5.x/system/user-management.html
    quotes:
      - "Craft Solo is limited to a single admin user."
      - "allows up to five users, and one user group"
      - "Craft Pro has no limitations on the number of registered users or groups, and supports public registration."
      - "must be granted permissions or added to groups to access the control panel or manage content"
      - "Admin users are special accounts that can do everything within Craft"
      - "New users and users that have been explicitly deactivated are marked as Inactive."
      - "Suspended users have been manually locked out of the system"
      - "An inactive user cannot log in, reset their password, or reactivate their account."
      - "never activated their account with an activation link"
      - "When a user makes too many unsuccessful login attempts"
      - "Require two-step verification: Choose which user groups (if any) are required to configure a two-step verification method."
      - "Individual users can elect to log in with a Passkey"
      - "they can use one of the recovery codes generated at the time it was set up"
      - "The control panel may require users to reauthorize to perform some actions"
      - "By default, an IP address can make 10 of each request per minute; any more get a 429 response."
      - "limits apply to each visitor’s IP address rather than the proxy’s"
  - url: https://craftcms.com/docs/5.x/reference/config/general.html
    quotes:
      - "The number of invalid login attempts Craft will allow within the specified duration before the account gets locked."
      - "3600 (1 hour) Defined by GeneralConfig::$invalidLoginWindowDuration"
      - "300 (5 minutes) Defined by GeneralConfig::$cooldownDuration"
      - "300 (5 minutes) Defined by GeneralConfig::$elevatedSessionDuration"
      - "The URI segment Craft should look for when determining if the current request should route to the control panel"
      - "5 Defined by GeneralConfig::$maxInvalidLogins"
  - url: https://craftcms.com/docs/5.x/system/project-config.html
    quotes:
      - "User settings and user groups"
      - "puts the Settings section of the control panel in read-only mode—even for admin users"
  - url: https://craftcms.com/docs/5.x/reference/cli.html
    quotes:
      - "Removes user's two-step verification method(s)"
      - "Unlocks a user's account."
      - "Lists admin users."
order: 1
---

Editors, developers and public members are all the same kind of account in Craft. An account can sign in by itself, but it needs permissions, directly or through a group, before it can open the control panel or manage content.[^1] The control panel is at `/admin` unless the `cpTrigger` setting changes that.[^2]

## What the edition allows

| Edition | Accounts | Groups |
|---|---|---|
| Solo | One, always an admin | None |
| Team | Up to five | One |
| Pro | No limit | No limit, plus public registration |

Those limits come from the license, not from settings.[^1] A site on Solo cannot give a second person their own login, so expect to find a shared password there. Moving to Team or Pro is the fix. [Prices are on the overview page](doc:craft-cms#what-it-costs).

## Admins and everyone else

An admin can do everything, including changing Settings and making other admins.[^1] Everyone else gets only what is granted. [Roles and permissions](doc:craft-cms/admin/roles) covers what to grant.

Two kinds of access sit outside Craft: the server or repository that holds the templates, and the account that holds the Craft license. Removing someone from the control panel does not touch either of them.

## What each status means

| Status | Can sign in? | How it gets there |
|---|---|---|
| Active | Yes, once a password is set | The person activated the account, or someone did it for them |
| Pending | Not yet | Created, but never activated |
| Inactive | No, and cannot reactivate it | New, or deactivated on purpose |
| Suspended | No, and cannot reset the password | Locked out by a moderator |
| Locked | Not until the wait ends or someone unlocks it | Too many wrong passwords |

The statuses are defined in Craft's user documentation.[^1] By default an account locks after five wrong passwords within an hour and opens again after five minutes.[^2] Locking slows down guessing. To keep someone out, [suspend or deactivate the account](doc:craft-cms/admin/add-users#remove-someone).

Craft 5.12 also limits sign-in attempts to 10 a minute for each IP address. Behind a proxy that does not pass on visitor addresses, that limit can hit everyone at once, with a 429 error.[^1]

## Stronger sign-in

Two-step verification with an authenticator app is built in, and you can require it for chosen groups in the user settings. Passkeys are optional for each person.[^1] A person who loses the app can use a recovery code. If the codes are gone too, a developer can run `php craft users/remove-2fa <user>`.[^4]

Craft may ask for the password again before sensitive changes, such as altering permissions.[^1] That confirmation lasts five minutes by default.[^2]

## Why Settings is locked on the live site

Groups and user settings are part of project config. Many projects turn off `allowAdminChanges` outside development, which makes Settings read-only there, even for admins.[^3] Accounts can still be created and assigned to groups. The groups themselves have to be changed in development and deployed.

## Review access

`php craft users/list-admins` prints every admin.[^4] Run it when a project changes hands. Agencies often leave several behind.
