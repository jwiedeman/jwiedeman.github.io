---
title: How access works
summary: Account Manager decides who can sign in and to which instance. Roles inside each Business Manager decide what they can do there.
status: proven
checked: 2026-12-22
sources:
  - url: https://trailhead.salesforce.com/content/learn/modules/b2c-configure-users-roles-permissions/b2c-admin-configure-business-manager-users
    quotes:
      - 'All B2C Commerce users require an account set up in Account Manager.'
      - 'Account Manager roles pertain to actions within Account Manager, while Business Manager roles pertain to actions within Business Manager.'
      - 'In Account Manager on the User tab, click Add User.'
      - 'Only account admins for the primary organization can manage Peter''s account.'
      - 'For most organizations, Salesforce has integrated MFA into the B2C Commerce login experience and you can''t disable MFA.'
      - 'you can change all user account information, except the email address'
      - 'Click the Add Instances Filters tab and select an organization.'
      - 'Account admins can also create accounts, disable accounts, and so on.'
      - 'The storefront password doesn''t expire.'
  - url: https://trailhead.salesforce.com/content/learn/modules/b2c-configure-users-roles-permissions/b2c-admin-configure-roles-permissions
    quotes:
      - 'When you assign a user multiple roles, the user has all of the permissions of all the assigned roles.'
      - 'Module permissions: Grant access to Business Manager modules.'
      - 'Functional permissions: Grant permission to perform certain tasks.'
      - 'select Administration | Organization | Roles & Permissions'
      - 'From the merchandiser role, click the Locale Permissions tab.'
      - 'Click the WebDAV Permissions tab.'
      - 'You grant module permissions in the context of a site or organization'
      - 'This role is what grants you the permissions to manage users and access roles.'
  - url: https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-users.html
    quotes:
      - 'The Business Manager User role lets a user log in to the instance.'
      - 'Because roles are instance-specific, assign the role in every B2C Commerce instance where the user works, and then recreate or import the role into each instance.'
      - 'On the Users tab, select the users to assign to this role, and then click Assign.'
      - 'During the beta, storefront operations require this role.'
      - 'Account Manager: The User Administrator or Account Administrator role'
      - 'or a role with access to the Roles & Permissions and Users modules'
      - 'Predefined project roles: Admin, Developer, Marketer, and Viewer'
  - url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/reports-and-dashboards.html
    quotes:
      - 'Have the Reports and Dashboards user role in Account Manager with the scopes of the permission set to the environments in your realm.'
  - url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/managed-runtime-administration.html
    quotes:
      - 'Users added at the organization level still need to be assigned specific project roles to access individual projects.'
      - 'Click Users & Permissions from the left navigation.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c_cc_roles.html
    quotes:
      - 'An account administrator for your org then assigns the appropriate Control Center roles.'
      - 'There are two predefined Control Center roles.'
      - 'a Control Center Administrators can create fine-grained roles'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html
    quotes:
      - 'GitHub users who have been inactive for 90 days are removed from the org.'
      - 'This connects your GitHub user account to your Account Manager user account.'
  - url: https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html
    quotes:
      - 'Shopper APIs are secured with the Shopper Login and API Access Service (SLAS), but SCAPI Admin APIs are secured with Account Manager (AM) instead.'
      - 'It can take up to 15 minutes for role changes to propagate and take effect.'
order: 1
---

A person needs access in two places, and each has its own roles.[^1]

1. **Account Manager** (`account.demandware.com`) holds the user's account. It decides whether they can enter Business Manager, and on which instances.
2. **Business Manager** has roles of its own on each instance. They decide what the person sees once inside.

If someone can sign in but finds an empty menu, the second step is probably missing. The Account Manager role **Business Manager User** lets someone sign in to an instance.[^3] What they can open there comes from the Business Manager role.

## Give someone access to Business Manager

You need the **Account Administrator** or **User Administrator** role in Account Manager. In Business Manager you need the **Administrator** role, or one that includes the **Users** and **Roles & Permissions** modules.[^3]

1. In Account Manager, open the **User** tab and click **Add User**. Enter the email address and the person's details.[^1]
2. Under **Organizations**, add the organization and choose the primary one. Only account admins of the primary organization can manage the account later,[^1] so do not pick an agency's organization for your own staff.
3. Under **Roles**, add **Business Manager User**. Use **Business Manager Administrator** only for people who should control everything.
4. Click the filter icon beside the role and add the instances they need.[^1]
5. In Business Manager on that instance, go to **Administration > Organization > Roles & Permissions** and open a role.[^2] On its **Users** tab, click **Assign**, select the person and click **Assign** again.[^2]
6. Repeat step 5 on every other instance. Roles belong to one instance, so a role made on staging does not exist on production until you import or recreate it.[^3]

## What a Business Manager role contains

| Permission | What it controls |
|---|---|
| Business Manager modules | Which parts of the menu open, set for one site or for the whole organization |
| Functional permissions | Particular actions, such as `Manage_Site_Catalog` |
| Locale permissions | Which languages the role can edit |
| WebDAV permissions | Which file folders the role can read and write |

These are separate tabs, and a job often needs more than one of them.[^2] Someone who edits products needs the catalog module, the functional permission to manage the catalog, and write access to the language.

Roles add up. A person with two roles has everything both allow,[^2] so a narrow second role takes nothing away.

## Access that is not a Business Manager role

| What they need | Where it is granted |
|---|---|
| Reports & Dashboards | The Account Manager role for Reports and Dashboards, limited to the right environments[^4] |
| PWA Kit or Storefront Next hosting | **Managed Runtime User** or **Managed Runtime Admin** in Account Manager, then a role on each project under **Users & Permissions** in Runtime Admin[^5] |
| Control Center | **Control Center Administrator** or **Control Center User**, given in Account Manager. An administrator can then add narrower roles inside Control Center[^6] |
| The SFRA source code | A GitHub account linked to the person's Account Manager login. GitHub access ends after 90 days without activity[^7] |
| APIs | Admin APIs use Account Manager. Shopper APIs use a separate service, SLAS, with its own admin screen. A new role can take 15 minutes to work there[^8] |

The four project roles in Managed Runtime are Admin, Developer, Marketer and Viewer. For Storefront Next, Salesforce is testing permissions inside Business Manager instead. During that beta, people need both.[^3]

## Changes and leavers

An email address cannot be edited. If a company changes its domain, each person needs a new user record.[^1]

When someone leaves, an account admin disables their account in Account Manager.[^1] Then change any shared storefront password they knew, because it never expires.[^1] Review the API clients they set up as well.

Multi-factor sign-in cannot be switched off for most organizations.[^1] Plan for it before you create a shared login for an agency.
