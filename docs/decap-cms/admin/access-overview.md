---
title: How access works
summary: Decap keeps no user list. The backend you choose decides what editors sign in with, whose rights each save uses and where you remove someone.
status: proven
checked: 2026-12-22
sources:
  - url: https://decapcms.org/state-of-decap/
    quotes:
      - "Decap CMS is a JavaScript app that runs in the editor's browser."
      - "the CMS can only do what their account is allowed to do in the repository"
  - url: https://decapcms.org/docs/github-backend/
    quotes:
      - "Note that all users must have push access to your content repository for this to work."
      - "Because GitHub requires a server for authentication, Netlify facilitates basic GitHub authentication."
  - url: https://decapcms.org/docs/gitlab-backend/
    quotes:
      - "Note that all users must have push access to your content repository for this to work."
      - "Authorization Code with PKCE Flow, which operates without the need for an authentication server."
  - url: https://decapcms.org/docs/turbo-how-it-works/
    quotes:
      - "Turbo authenticates editors against their Turbo account and makes the Git API calls server-side"
  - url: https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/
    quotes:
      - "Any Identity users you add will have access to edit site content with Decap CMS, without a GitHub/GitLab account or access to the repository."
      - "Be sure the token is generated for a user with sufficient permission on your linked repository"
      - "new Git Gateway configurations are not recommended"
      - "we will no longer fix bugs in the functionality of Git Gateway"
      - "requires Netlify Identity"
  - url: https://decapcms.org/docs/open-authoring/
    quotes:
      - "the CMS forks your repository for them behind the scenes, and all the changes are made to the fork"
      - "You must use the GitHub backend or, from version 3.15, the Forgejo backend"
      - "Enable the editorial workflow by setting publish_mode to editorial_workflow"
      - "they can move the card into the \"Ready To Review\" column to create a pull request"
      - "Open Authoring users cannot publish entries through the CMS."
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-backend-git-gateway/src/implementation.ts
    quotes:
      - "commitAuthor: pick(userData, ['name', 'email'])"
  - url: https://www.netlify.com/blog/auth0-extension-identity-changes/
    quotes:
      - "Netlify Identity will continue as a supported authentication option on Netlify."
      - "Update, February 19, 2026"
  - url: https://decapcms.org/docs/external-oauth-clients/
    quotes:
      - "you can use one of the community-maintained projects below"
  - url: https://github.com/decaporg/decap-cms/security/advisories/GHSA-fmjm-vjmx-5xhq
    quotes:
      - "runs code in the CMS with the signed-in user's backend token as soon as the entry is listed or opened"
      - "None short of upgrading."
      - "ships in decap-cms-app 3.17.2 and decap-cms 3.17.2"
  - url: https://github.com/decaporg/decap-cms/security/advisories/GHSA-h6vp-4qr8-gvh5
    quotes:
      - "Affected: backends that use the implicit flow (Azure, and GitLab or Bitbucket with auth_type: implicit)."
      - "Fixed in decap-cms-lib-auth 3.5.0, shipped in decap-cms and decap-cms-app 3.19.0."
  - url: https://decapcms.org/docs/releases/
    quotes:
      - "Patch updates: 3.0.0 → 3.0.1"
      - "Minor updates: 3.0.0 → 3.1.0, 3.2.0"
      - "Recommended for most users."
  - url: https://decapcms.org/docs/turbo-connecting-a-site/
    quotes:
      - "GitHub makes the App the author and credits you on a trailer"
  - url: https://decapcms.org/docs/backends-overview/
    quotes:
      - "Decap ships backends for GitHub, GitLab, Gitea, Forgejo, Bitbucket, Azure and Git Gateway"
order: 1
---

Decap runs in the editor's browser and has no user list of its own.[^1] The `backend` in `config.yml` decides who gets in:

| Backend | Editors sign in with | They need repository access | Saves use |
|---|---|---|---|
| `github` | Their GitHub account | Yes, push access[^2] | Their own rights |
| `gitlab` | Their GitLab account | Yes, push access[^3] | Their own rights |
| `turbo-github`, `turbo-gitlab` | A Decap Turbo account | No[^4] | Your organization's connection to the Git host |
| `git-gateway` on Netlify | A Netlify Identity account | No[^5] | One access token stored at Netlify |

The backends for Bitbucket, Azure, Gitea and Forgejo[^14] follow the first pattern: editors use their own account at the Git host.[^1]

Everything else follows from the last two columns. With `github` or `gitlab`, the CMS can do only what that person may do in the repository,[^1] and you add or remove people at the Git host. With Turbo and Git Gateway, the shared connection does the writing, so the people you let in can change content without any rights in the repository.

Who may do what after signing in is a separate subject: see [roles and limits](doc:decap-cms/admin/roles).

## Choosing one

**Editors who already use GitHub or GitLab:** use that backend. GitLab needs no login server if you choose the PKCE flow.[^3] GitHub does need one. Netlify runs one for you,[^2] and there are community projects you can host yourself.[^9]

**Editors without a Git account:** use Decap Turbo. Older guides recommend Git Gateway, but Netlify has deprecated it. Existing sites keep working and get fixes for major security issues only, and Netlify advises against new setups.[^5] Netlify Identity, the login it depends on, is not going away: Netlify reversed that plan on 19 February 2026.[^8]

**Strangers who send corrections:** turn on open authoring, for the GitHub backend or, from version 3.15, the Forgejo backend. It needs the editorial workflow. Decap saves each contributor's changes to their own fork and opens a pull request when they mark the draft ready. They cannot publish.[^6]

## Who a commit belongs to

With Git Gateway, Decap puts the editor's name and email on the commit even though the stored token does the writing.[^7] With `turbo-github`, the author is the Turbo app, and the editor is named in a `Co-authored-by` line.[^13] Search for that line, not the author, when you want to know who changed something.

## Protect the admin page

Anyone can open `/admin/`. The login is what keeps them out, and after login the page holds an access token that can write to your content.[^10] Two things follow.

- Keep other scripts [off that page](doc:decap-cms/setup/add-scripts#not-in-the-admin).
- Keep Decap current. Before 3.17.2, a content file with JavaScript front matter could run code with the signed-in editor's token as soon as it was listed, and upgrading is the only fix.[^10] Version 3.19.0 closed a login flaw in the older implicit flow, which Azure uses and GitLab and Bitbucket can be set to.[^11]

A script tag that asks for `decap-cms@^3.0.0` picks up new 3.x versions by itself.[^12] A pinned version, or a copy you host, does not.
