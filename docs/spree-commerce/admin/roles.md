---
title: Roles and permissions
summary: "Spree 6 roles are lists of View and Manage permissions you edit in the dashboard. Which ones to grant with care, and why staff can be locked out after an upgrade."
status: proven
checked: 2026-12-22
sources:
  - url: https://spreecommerce.org/docs/user/settings/roles
    quotes:
      - 'navigate to Settings → Roles, under the Users & permissions group'
      - 'Optionally click one of the three Start from templates, Order manager, Merchandiser or Support'
      - 'View for being able to open it, Manage for being able to change it'
      - 'The grid holds 28 resources in 9 groups.'
      - 'because they can give it to themselves'
      - 'Unless you hold the Admin role, you can only add or remove permissions you hold yourself.'
      - 'The built-in Admin role is protected and cannot be edited.'
      - 'Changes take effect for everybody holding that role'
      - 'so a role that creates or edits orders also needs View on Products'
      - 'Provider credentials and connections'
  - url: https://spreecommerce.org/docs/developer/core-concepts/staff-roles
    quotes:
      - 'Assigning someone a role therefore grants access to that owner and nothing else'
      - 'Each store gets one protected admin role meaning everything in this store'
      - 'Secret API keys belong to the store rather than the person who created them'
      - 'A role is deletable only when nothing depends on it'
      - 'Permissions apply to staff only. Customers never hold roles.'
      - 'The same vocabulary gates API keys.'
      - 'with details.required_permission when it is missing'
  - url: https://spreecommerce.org/docs/developer/upgrades/5.6-to-6.0
    quotes:
      - 'a pre-existing role row comes up with no permissions, so staff holding it are locked out (fail closed) until its permissions are filled in'
      - 'left staff of every store after the first with no role when that store had no pending invitation'
      - 'Paying a customer back needs write_refunds.'
      - 'Permission sets are removed with no bridge.'
      - 'secret keys minted with settings before 6.0 lose those endpoints'
  - url: https://spreecommerce.org/docs/v5/user/settings/users
    quotes:
      - 'While you can create new role names, they do not affect permission levels.'
  - url: https://spreecommerce.org/docs/user/settings/api-keys
    quotes:
      - 'A secret key carries a list of scopes'
  - url: https://raw.githubusercontent.com/spree/spree/main/spree/api/app/controllers/concerns/spree/api/v3/admin/role_grant_guard.rb
    quotes:
      - 'unbounded; the literal `admin` role is additionally grantable only'
order: 3
---

Open **Settings → Roles**, under **Users & permissions**. A role is a grid of 28 resources, each with **View** and **Manage**. You can start from a template: **Order manager**, **Merchandiser** or **Support**.[^1] Customers never hold roles.[^2]

The built-in **Admin** role can do everything in the store and cannot be edited.[^2] Each store has its own roles, so making someone a manager in one store gives them nothing in another.[^2]

## Permissions to be careful with

| Permission | Why |
|---|---|
| **Staff & roles**: Manage | The holder can change permissions, including their own. Spree says to grant it only to people you would trust with full access |
| **API keys**: Manage | Creates credentials for outside systems, which keep working when the person leaves |
| **Integrations** | Covers provider credentials and connections |
| **Refunds**: Manage | Paying a customer back needs it, in addition to **Orders** |

The first three rows are from Spree's role guide,[^1] except that keys outlast their maker because they belong to the store.[^2] The refund rule is from the upgrade guide.[^3] A key carries its own scopes, separate from the role of whoever made it.[^5] When somebody leaves, see [remove someone's access](doc:spree-commerce/admin/add-users#remove-someone).

There is one safeguard. Anyone without the Admin role can only add or remove permissions they hold themselves,[^1] and only an admin can give somebody the Admin role.[^6]

Some jobs need a second resource. A role that creates or edits orders also needs **View** on **Products**, because adding an item searches the catalog.[^1]

## Change or delete a role

An edit applies at once to everybody who holds the role.[^1] You cannot delete a role while staff or pending invitations still use it, so move them first.[^2]

When an Admin API call is refused with `403`, read `details.required_permission` in the response. It names the missing permission. Secret API keys use the same permission names as roles.[^2]

## After an upgrade from Spree 5

In Spree 5, role names created in the admin did nothing. Permissions had to be attached in code.[^4] Spree 6 removes that code and stores permissions on the role itself.[^3]

Your old custom roles arrive with no permissions, so the staff who hold them are locked out until you fill them in.[^3] Recreate the permissions before you deploy.

On an installation with several stores, early 6.0 and 6.1 releases could also leave staff of every store after the first with no role at all. The upgrade command lists them so that you can invite them again. Secret keys created before 6.0 with the `settings` scope lose access to the staff endpoints.[^3]
