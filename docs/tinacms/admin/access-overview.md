---
title: How access works
summary: TinaCloud signs editors in and commits for them, so they need no GitHub account. What controls access are the project's collaborator list, its Site URLs, its tokens and your branch rules.
status: proven
checked: 2026-12-22
sources:
  - url: https://tina.io/docs/tinacloud/faq
    quotes:
      - "Only the individual who sets up the TinaCloud project, linking it to a GitHub repository, requires GitHub."
      - "Editors can create a TinaCloud account with just their email."
  - url: https://tina.io/docs/tinacloud/git-co-authoring
    quotes:
      - "By default, these commits are authored by our tina-cloud-app"
      - "Code (Read & Write)"
      - "Pull Requests (Read & Write)"
      - "Repository Hooks (Read & Write)"
      - "the action will automatically fall back to being performed by the bot's identity"
      - "Navigate to your Account Settings in TinaCloud."
      - "The co-author email is publicly viewable on GitHub."
  - url: https://tina.io/docs/tinacloud/dashboard/projects
    quotes:
      - "For security reasons, TinaCMS will only work at these locations."
      - "Content tokens provide read-only access to your project's content."
      - "Search tokens provide write access to the TinaCloud search API."
      - "a new project will automatically generate both types of tokens with access to all branch types"
  - url: https://tina.io/blog/october-tinacloud-auth-changes
    quotes:
      - "Updated 18/11/2026: The migration is complete. TinaCloud now uses WorkOS for authentication instead of AWS Cognito."
      - "If you signed in with a password, you must reset it."
      - "If you also used two-factor authentication, you must enroll again."
      - "If you sign in with GitHub, nothing changes."
  - url: https://tina.io/docs/reference/config
    quotes:
      - "This prevents sensitive credentials from leaking into the publicly served admin index.js."
      - "Read-only token for TinaCloud (not exposed in admin)"
  - url: https://tina.io/docs/self-hosted/overview
    quotes:
      - "This function will expose a GraphQL endpoint for your content and handle all aspects of authentication and authorization."
  - url: https://tina.io/pricing
    quotes:
      - "GitHub Enterprise support SSO included"
order: 1
---

With TinaCloud, only the person who connects the repository needs a GitHub account. Editors join with an email address.[^1] TinaCloud's GitHub app then commits for them, so GitHub's own collaborator list does not decide who can edit the site through Tina.

| Layer | What it controls | Where |
|---|---|---|
| Collaborators | Who can open the editor for this project | [Roles and permissions](doc:tinacms/admin/roles) |
| Site URLs | Which addresses the editor works at[^3] | Project, Configuration tab |
| Tokens | Which programs can read content or write the search index[^3] | Project, Tokens tab |
| Branch rules | Whether a save can reach `main` directly | GitHub, or the [editorial workflow](doc:tinacms/admin/roles#keep-editors-off-the-main-branch) |

If you self-host, your own API function does all of the signing in and checking,[^6] and none of the TinaCloud settings apply. [Add and remove users](doc:tinacms/admin/add-users) covers both.

## Signing in

TinaCloud has moved its login system from AWS Cognito to WorkOS, and announced on November 18, 2026 that the move was complete. People with a password had to set a new one, and two-factor authentication had to be set up again. GitHub sign-in did not change.[^4] An editor who has not signed in since then may still meet this. Single sign-on comes with the Enterprise plan.[^7]

## What the GitHub app can do

The app can read and write code, pull requests and repository hooks.[^2] That is wider than any editor needs, so limit its installation to the repositories that use Tina.

Commits carry the app's name by default, which hides who made a change. Each user can fix that in their own **Account Settings**, under **GitHub Authoring**:[^2]

- **Act as you** commits as the person's GitHub account. If that account lacks permission, the commit goes through anyway under the app's name. It is a way to credit people, not to restrict them.
- **Co-authoring** adds the person to the commit message. The email address is visible to anyone who can see the commit, so use GitHub's noreply address on a public repository.

An administrator who needs a reliable record should ask every editor to turn one of these on.

## Tokens

A new project gets a content token and a search token, both valid for all branches.[^3] Content tokens are read-only, but they read every branch they cover, including branches that hold unpublished work. If a preview site or a partner needs access, make a separate token limited to the branches it needs.

The files under `/admin` are public. Tina leaves `TINA_TOKEN` out of them, and includes any variable that starts with `TINA_PUBLIC_` or `NEXT_PUBLIC_`.[^5] Never give a secret one of those prefixes.
