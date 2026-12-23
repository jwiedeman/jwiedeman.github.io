---
title: Roles and permissions
summary: Writer, Publisher, Administrator and one Owner per repository. On Starter and Small, everyone is an administrator.
status: proven
checked: 2026-12-22
sources:
  - url: https://prismic.io/docs/users
    quotes:
      - "In Small and Starter plans, all users are Administrators."
      - "Plans from Medium and above include additional roles for more granular control."
      - "use the Role Type dropdown next to the user's name"
      - "Create and edit pages and releases"
      - "Publish and delete pages and releases"
      - "Create and edit page types and slices"
      - "Access and edit billing information"
      - "Transfer ownership - Delete repository"
      - "users who are Writers or Publishers appear as Contributors at the repository level"
      - "custom roles lets you define permissions for each locale within a Space"
      - "Full access in all locales and Spaces. Custom Role restrictions do not apply to them."
  - url: https://prismic.io/features/user-roles
    quotes:
      - "User roles are available as part of the Medium, Platinum, and Enterprise plans. Roles per locale and team spaces are available on enterprise plan only."
      - "Available as an add-on on Prismic's enterprise plan."
  - url: https://prismic.io/docs/releases
    quotes:
      - "Only Publishers, Administrators, and Repository Owners can publish content."
      - "Writers can only add pages to releases without a scheduled date."
      - "you must have Publisher permissions in all spaces included in the release"
  - url: https://prismic.io/docs/mcp
    quotes:
      - "Your account needs a Publisher (Manager) role."
  - url: https://prismic.io/docs/overview
    quotes:
      - "Spaces group related page types together"
order: 3
---

Prismic has four repository roles. Which ones you can use depends on the plan: on Starter and Small, every user is an administrator.[^1] Writer and Publisher need [[fact:prismic#role_plans]].[^2]

So on a cheaper plan, anyone you invite can publish, change slices, see billing and manage the other users. Allow for that before giving an account to a freelancer.

## What each role can do

Each role adds to the one before it.[^1]

| Role | Adds |
|---|---|
| Writer | Create and edit pages and releases |
| Publisher | Publish and delete pages and releases |
| Administrator | Page types and slices, repository settings, user roles, billing |
| Owner (one per repository) | Transfer ownership, delete the repository |

To change a role, go to [[fact:prismic#users_path]] and use the **Role Type** list next to the person's name.[^1]

## Where the roles cause surprises

- **Writers and scheduled releases.** A Writer can add a page to a release only while the release has no date. Once it is scheduled, it takes a Publisher or higher.[^3]
- **No role for developers.** Editing slices starts at Administrator, which also brings billing and user management. None of the listed roles covers slices alone.
- **"Manager".** Some Prismic pages write "Publisher (Manager)".[^4] Read it as Publisher.

## Custom roles

On Enterprise, custom roles set what a person can do in each locale of a Space, which is a group of related page types.[^5] The choices are Read-only, Writer and Publisher, set in **Space settings → User roles**.[^1] Prismic's feature page calls this an add-on, so check that it is in your contract.[^2]

Three effects to know about:

- Writers and Publishers appear as **Contributor** in the repository's user list. Their real rights are in the Space settings.[^1]
- Administrators and the owner are not limited by custom roles.[^1]
- To publish a release that has pages from several Spaces, a person needs Publisher rights in all of them.[^3]
