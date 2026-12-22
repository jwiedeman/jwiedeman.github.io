---
title: Add and remove users
summary: A global administrator opens Manage, Users & Groups in Countly 27, or Management, User Management in the classic version, creates the user and grants apps, features or a group.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30251740108572.json
    quotes:
      - "The page lives under Manage, in the General section, and it is admin only."
      - "Open Manage, then Users &amp; Groups, and press Create user."
      - "Fill in the identity half: full name, username, email, and a password."
      - "In Access, choose Global administrator only when they genuinely need everything. Otherwise choose Custom permissions and groups."
      - "add projects to Admin of for full control, or build a permission set for feature-level access"
      - "Go on to Review, which shows the result, and press Create user."
      - "Creating a user emails them an invite link"
      - "You cannot save a user with no access at all."
      - "Open the Groups tab and press Create group."
      - "Press Add members and pick the people."
      - "it only appears when the groups plugin is enabled on the server"
      - "If the row carries an SSO badge, the account was provisioned by an identity provider."
      - "The group ID is generated from the name, and it is permanent"
      - "Deleting is permanent and revokes their dashboard access outright."
      - "To take access away without deleting the account, remove the grant that gives it"
      - "you cannot delete your own account"
      - "open the row's action menu and choose Reset failed logins"
      - "Never means they have not signed in successfully even once"
      - "Locked means the account is disabled outright and cannot authenticate at all."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/16102537607068.json
    quotes:
      - "In order to add a user, you must be the global admin."
      - "you will find the following View by default."
      - "Also, make sure Restrict Access is enabled."
      - "Fill in the details here and click"
      - "This option allows users who exceed the maximum number of failed login attempts"
      - "When you use AD or Okta integrations in Countly Enterprise, user and group management is completely hidden"
  - url: https://countly.com/learn/product-analytics-access
    quotes:
      - "Review on every move, not once a year."
  - url: https://github.com/Countly/countly-server/blob/master/plugins/plugins.default.json
    quotes:
      - '["mobile","web","desktop","plugins","density","locale","browser","sources","views","logger"'
      - '"compliance-hub","alerts","onboarding","consolidate","remote-config","hooks","dashboards","sdk","data-manager","guides"]'
order: 3
---

Only a **global administrator** can add people.[^2]

## In Countly 27

1. Open [[fact:countly#users_path]] and press **Create user**.
2. Enter full name, username, email and a password.
3. Under **Access**, choose **Global administrator** only for people who run the server. Otherwise choose **Custom permissions and groups**.
4. Pick groups, add apps to **Admin of** for full control, or build a permission set for single features.
5. Check the result under **Review**, then press **Create user**.[^1]

Countly emails an invite link, so you do not need to send the password yourself. An account with no access at all cannot be saved.[^1] If someone says the invite never came, look at **Last login**: "Never" means they have not signed in once.[^1]

## In Lite and the classic version

1. Under **Management → Feature Management**, make sure **Restrict Access** is on, if your server has it. The guide asks for it,[^2] but it is not among the plugins that ship with Lite.[^4]
2. Open [[fact:countly#users_path_classic]] and click **+ Create User**.
3. Enter the details, and either tick **Global Administrator** or choose the apps and rights. **+ Add Additional User Permission Set** gives different rights on other apps.
4. Click **Create User**.[^2]

## Use a group for a team

The **Groups** tab exists only on servers with the groups plugin,[^1] which Lite does not ship.[^4] Press **Create group**, set the rights once, save, then open the group and press **Add members**.[^1] The group's ID is made from its name and can never be changed, so name it well first.[^1] A group [only adds rights](doc:countly/admin/roles#groups-only-add).

## Remove someone

Open the person's row menu and delete the account. This is permanent and ends their dashboard access at once.[^1] You cannot delete your own account; another global administrator has to.[^1]

To take away part of someone's access, edit the account or remove them from the group that grants it.[^1] Countly advises a review each time somebody changes teams, not once a year.[^3]

With Active Directory or Okta connected, add and remove people in the directory. According to the classic guide, Countly then hides its user screens.[^2] In Countly 27, such accounts carry an **SSO** badge.[^1]

## Someone cannot sign in

**Blocked** means too many failed attempts. Choose **Reset failed logins** in the row menu. **Locked** means an administrator disabled the account; edit the account to undo it.[^1]
