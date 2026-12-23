---
title: Roles and permissions
summary: TinaCloud has Admin and Editor, set separately for the organization and for each project. Neither limits which content an editor can change. The editorial workflow puts a review before the main branch.
status: proven
checked: 2026-12-22
sources:
  - url: https://tina.io/docs/tinacloud/dashboard/users
    quotes:
      - "Project collaborators can have one of the following project-level roles:"
      - "Edit Project Content ✔️ ✔️"
      - "View Project Overview ✔️ ✔️"
      - "Manage Project Configuration ✔️ ❌"
      - "Manage Project Collaborators ✔️ ❌"
      - "Both users can save content changes directly to a site's GitHub repository using TinaCMS."
  - url: https://tina.io/docs/tinacloud/dashboard/organizations
    quotes:
      - "Create new projects ✔️ ✔️"
      - "List all organization projects ✔️ ❌"
      - "Manage project collaborators ✔️ ❌"
      - "Edit project content ❌ ❌"
      - "the org user needs to be explicitly added to the given project"
  - url: https://tina.io/pricing
    quotes:
      - "Roles 3 3 3 Unlimited (Beta)"
      - "Team support Editorial Workflow"
  - url: https://tina.io/docs/tinacloud/editorial-workflow
    quotes:
      - "The Editorial Workflow feature is available on select paid plans."
      - "Go to the \"Configuration\" tab of your project in the dashboard."
      - "Enter the names of the branches you want to protect."
      - "When you are on a protected branch and click \"Save,\" a modal will prompt you to enter the name of the new branch you wish to save to."
      - "A pull request will be created, as a draft or ready for review depending on the save option you choose."
      - "Choose Save to protected branch in the prompt to write the media directly to the protected branch."
      - "merge the pull request into the protected branch (e.g., main) through GitHub"
  - url: https://tina.io/docs/tinacloud/troubleshooting
    quotes:
      - "Until July 2024, the TinaCloud GitHub app had admin rights to repositories which allowed it to bypass these rules for most repositories."
  - url: https://github.com/tinacms/tinacms/blob/main/packages/tinacms-authjs/src/index.ts
    quotes:
      - "jwt.role = !!result.data?.authorize ? 'user' : 'guest';"
  - url: https://github.com/tinacms/tinacms/blob/main/packages/@tinacms/graphql/CHANGELOG.md
    quotes:
      - "only users listed in `authCollection.admins` can add, edit, or remove users from the admin"
  - url: https://tina.io/docs/tinacloud/faq
    quotes:
      - "Only the individual who sets up the TinaCloud project, linking it to a GitHub repository, requires GitHub."
order: 3
---

TinaCloud has two sets of roles, and both use the names Admin and Editor. A person's organization role gives them no access to content. They can edit a site only after someone adds them to that project.[^2]

## Project roles

These decide what a person can do with one site:[^1]

| | Project Admin | Project Editor |
|---|---|---|
| Edit content | Yes | Yes |
| View the project overview | Yes | Yes |
| Change the project's configuration | Yes | No |
| Manage collaborators | Yes | No |

## Organization roles

These cover the account that holds the projects:[^2]

| | Org Admin | Org Editor |
|---|---|---|
| Create projects | Yes | Yes |
| List every project | Yes | No |
| Manage collaborators on projects | Yes | No |
| Edit content | No | No |

An Org Editor can create projects, which surprises people who read the role as "content only".

The pricing page counts three roles on every plan below Enterprise, and offers unlimited roles, in beta, on Enterprise.[^3] The documentation describes only the two above, so check the choices in your own dashboard.

## What the roles do not cover

Neither table has a permission for a single collection, folder or field. A Project Editor can change anything the schema exposes, including a settings file that holds navigation or a tag ID. If editors should not touch something, leave it out of `tina/config.ts`.

The schema itself is code. Changing it takes write access to the repository, whatever the person's role in TinaCloud.

## Keep editors off the main branch

Both roles save straight to the repository.[^1] To put a review in between, turn on the editorial workflow. It is included from the Team plan up.[^3]

1. Open the project's **Configuration** tab and switch on **Enable**.
2. Enter the branches to protect, usually `main`.
3. Refresh the editor.[^4]

A save on a protected branch now asks for a new branch name and opens a pull request. Someone merges it on GitHub.[^4] That person needs a GitHub account, although editors do not.[^8]

There is one documented way round it. The prompt for an image upload or delete offers **Save to protected branch**, which skips the review.[^4]

GitHub's own branch protection also applies to TinaCloud's app, which lost its admin rights to repositories in July 2024.[^5] If you protect `main` on GitHub without the editorial workflow, [saves fail](doc:tinacms/troubleshoot/common-problems#saving-fails).

## Self-hosted sites

The default Auth.js login has no Editor and Admin. A person is in the user collection or is refused.[^6] The one distinction is who can manage users: since `@tinacms/graphql` 4, only the names in `authCollection.admins` can.[^7]
