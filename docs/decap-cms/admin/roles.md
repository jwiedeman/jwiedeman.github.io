---
title: Roles and limits
summary: Open-source Decap has no per-person roles. What you can limit depends on the backend; per-collection permissions need a paid Decap Turbo plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://decapcms.org/state-of-decap/
    quotes:
      - "the CMS can only do what their account is allowed to do in the repository"
  - url: https://decapcms.org/docs/configuration-options/
    quotes:
      - "true allows users to create new items in the collection; defaults to false"
      - "false prevents users from deleting items in a collection; defaults to true"
      - "for publish_mode: editorial_workflow only; false hides UI publishing controls for a collection; defaults to true"
      - "true hides a collection in the CMS UI; defaults to false."
  - url: https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/
    quotes:
      - "Roles: limits Gateway access to Identity users assigned a matching role"
      - "Leaving this field blank will give access to all Identity users on the site."
      - "Be sure the token is generated for a user with sufficient permission on your linked repository"
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-backend-git-gateway/src/implementation.ts
    quotes:
      - "const validRole = intersection(userRoles, this.acceptRoles).length > 0;"
      - "You don't have sufficient permissions to access Decap CMS"
  - url: https://docs.netlify.com/manage/security/secure-access-to-sites/identity/manage-existing-users/
    quotes:
      - "Roles: not Identity user editable; you can assign one or more roles of your choosing"
      - "You can edit these fields by selecting Edit settings on an individual Identity user page"
      - "Role changes take effect on the user's next login or token refresh."
  - url: https://decapcms.org/docs/turbo-roles-and-members/
    quotes:
      - "Custom roles — named roles you define, each collection set to edit, view or none."
      - "Creating and editing custom roles needs Pro or above"
      - "Without it every member is on Full access."
      - "Deleting a custom role puts anyone holding it back on Full access."
      - "Managing a site — its settings, members, roles, variables and Danger Zone — is owner-only."
      - "Restrictions are enforced server-side, not just hidden in the UI."
  - url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
    quotes:
      - "collaborators can only push changes to a protected branch via a pull request that is approved by the required number of reviewers with write permissions"
      - "By default, the restrictions of a branch protection rule don't apply to people with admin permissions to the repository"
  - url: https://decapcms.org/docs/editorial-workflows/
    quotes:
      - "By default, saving a post in the CMS interface pushes a commit directly to the publication branch"
      - "Merges pull request and deletes branch"
  - url: https://decapcms.org/docs/open-authoring/
    quotes:
      - "There is no distinction between users with write access to the repo and users without — all editorial workflow entries are visible from within the CMS and can be published with the CMS."
  - url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews
    quotes:
      - "Pull request authors cannot approve their own pull requests."
order: 3
---

With the `github` and `gitlab` backends, an editor can do in Decap what their account may do in the repository, and nothing more.[^1] Decap adds no finer control per person, so everybody who gets in sees every collection in `config.yml`. The one exception is Decap Turbo.

## Limits that apply to everyone

These `config.yml` options are set per collection and are the same for every editor:[^2]

| Option | Effect | Default |
|---|---|---|
| `create` | `true` allows new entries, in folder collections | `false` |
| `delete` | `false` stops entries from being deleted | `true` |
| `publish` | `false` hides the publishing controls. Editorial workflow only | `true` |
| `hide` | `true` hides the collection | `false` |

They tidy the screen and prevent accidents. They are not security: an editor with push access can still change the same files at the Git host.

## Require a review before publishing

`publish_mode: editorial_workflow` adds draft and review stages, but any editor with write access can still press publish, which merges the pull request.[^8] To enforce a second person, protect the branch at the Git host. On GitHub, required reviews mean that changes reach the branch only through an approved pull request.[^7]

- **Turn on the editorial workflow first.** Without it, Decap commits straight to the publishing branch,[^8] which the rule blocks. Saving then fails for everyone the rule covers.
- **Include administrators.** By default the rule does not apply to people with admin rights.[^7]
- **Check whose token does the merging.** With Git Gateway it is always the one stored at Netlify,[^3] so if an administrator created it, the rule may stop nobody. That same account also opens the pull requests, and on GitHub authors cannot approve their own.[^10] Create the token from an account that nobody reviews with.

## Git Gateway: one role check at the door

Netlify Identity lets you put any role names on a user, under **Edit settings** on the user's page.[^5] For Decap they do one thing. If you fill in the **Roles** field at **[[fact:decap-cms#git_gateway_path]]**, only users with a matching role get in. If you leave it blank, every Identity user does.[^3] Anyone without the role sees "You don't have sufficient permissions to access Decap CMS".[^4]

Past that check, Git Gateway users are all equal: each can see and publish every entry in the workflow.[^9] Names such as `editor` and `reviewer` mean nothing to Decap. A role you add or remove counts from the person's next login or token refresh.[^5]

There is no `config.yml` setting for this. The list of accepted roles comes from Netlify.

## Decap Turbo: permissions per collection

Turbo has two layers.[^6]

- **Organization:** owners manage sites, people and billing. Members only get the sites they are given.
- **Site:** each member has **Full access** or a custom role that sets every collection to edit, view or none. Turbo's server enforces this, so it holds even if someone gets around the screen.

Custom roles need the Pro plan or higher; on Free and Starter everyone has full access. Be careful when you tidy up: deleting a custom role puts everybody who held it back on full access.[^6]
