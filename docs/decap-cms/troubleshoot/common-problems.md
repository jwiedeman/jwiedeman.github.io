---
title: Common problems
summary: Fixes for the errors people meet while loading the editor, logging in, previewing and publishing, with the exact messages Decap shows.
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-core/src/actions/config.ts
    quotes:
      - "Failed to load config.yml ("
  - url: https://decapcms.org/docs/install-decap-cms/
    quotes:
      - "Hugo, Gatsby, Nuxt 2, Gridsome, Zola, Sapper, SvelteKit /static"
      - "Next, Nuxt 3, Astro /public"
      - "Jekyll, GitBook / (project root)"
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-backend-git-gateway/src/implementation.ts
    quotes:
      - "Your Git Gateway backend is not returning valid settings. Please make sure it is enabled."
      - "You don't have sufficient permissions to access Decap CMS"
      - "this.branch = config.backend.branch?.trim() || 'master';"
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-backend-git-gateway/src/GitHubAPI.ts
    quotes:
      - "Please ask your site administrator to reissue the Git Gateway token."
      - "hasWriteAccess() { return this.getDefaultBranch()"
  - url: https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/
    quotes:
      - "If you change ownership on your repository, or convert a repository from public to private, you may need to reconnect Git Gateway with proper permissions"
      - "Go to Identity > Services > Git Gateway to add a new API access token"
      - "GitLab 15.0 removed support for OAuth tokens without expiration, which can cause errors using Git Gateway."
      - "these scopes: api, read_api, read_repository, and write_repository"
      - "Netlify's Deploy Request Policy may flag deploys triggered by a CMS as untrusted"
      - "a Team Owner will need to take action to approve the deploy"
      - "Roles: limits Gateway access to Identity users assigned a matching role"
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-backend-github/src/implementation.tsx
    quotes:
      - "If your repo is under an organization, ensure the organization has granted access to Decap CMS."
      - "Your GitHub user account does not have access to this repo."
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-backend-github/src/API.ts
    quotes:
      - "return result.permissions?.push ?? false;"
  - url: https://docs.github.com/en/organizations/managing-oauth-access-to-your-organizations-data/about-oauth-app-access-restrictions
    quotes:
      - "When you create a new organization, OAuth app access restrictions are enabled by default."
  - url: https://decapcms.org/docs/deploy-preview-links/
    quotes:
      - "The build status must include the word deploy. To use a status with another name, set preview_context in backend to its exact name."
      - "Decap CMS keeps checking for about two minutes until the deploy for the saved revision succeeds"
      - "provides a Check for Preview refresh button"
      - "Deploy preview links point to the site root by default"
      - "Using editorial workflow"
  - url: https://decapcms.org/docs/configuration-options/
    quotes:
      - "The filename is generated when the entry is first saved. Changing the date or title later doesn't rename the file."
      - "it will always fetch and commit files in your hosted repository (for example, on GitHub), on the branch you configured"
      - "such a file loads with empty fields, including the body, and the error is logged to the browser console. Saving it from the CMS replaces the whole file"
  - url: https://decapcms.org/docs/decap-proxy/
    quotes:
      - "The proxy server has no authentication: anyone who can reach it can read and write files in your repository."
      - "Run npx decap-server from the root directory of the above repository."
      - "editorial_workflow works only when the proxy server runs in git mode."
  - url: https://github.com/decaporg/decap-cms/security/advisories/GHSA-g884-37w2-8475
    quotes:
      - "listened on every network interface by default"
      - "Fixed in decap-server 3.11.6"
  - url: https://decapcms.org/blog/new-gatsby-plugin-for-decap-is-now-available/
    quotes:
      - "replace the import import CMS from \"netlify-cms-app\" with import CMS from \"decap-cms-app\""
      - "uninstall gatsby-plugin-netlify-cms and netlify-cms-app"
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-backend-git-gateway/src/GitLabAPI.ts
    quotes:
      - "hasWriteAccess = () => Promise.resolve(true);"
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-backend-gitlab/src/API.ts
    quotes:
      - "if (e.status === 404) { return []; }"
      - "params: { path, ref: branch, per_page: 100, recursive }"
order: 1
---

## The editor does not load

**"Failed to load config.yml (404)".** The number is the server's answer to the request for the file.[^1] Open `/admin/config.yml` in the browser. If it is missing there too, the `admin` folder is in the wrong place: it belongs in the folder your generator copies unchanged. That is `static/` for Hugo, Gatsby and SvelteKit, `public/` for Next.js, Nuxt 3 and Astro, and the project root for Jekyll.[^2]

**A site still uses Netlify CMS.** Packages and scripts named `netlify-cms` are the old project. Change `netlify-cms-app` to `decap-cms-app` in imports. On Gatsby, replace the old plugin as well.[^13] If the admin page has a script tag, use the [current one](https://decapcms.org/docs/install-decap-cms/). Test on a branch before your editors do.

## Login works, then an error appears

| Message | Cause and fix |
|---|---|
| "Your Git Gateway backend is not returning valid settings"[^3] | Git Gateway is off, or the site is not on Netlify. Check **[[fact:decap-cms#git_gateway_path]]** |
| "Please ask your site administrator to reissue the Git Gateway token"[^4] | The Git host no longer accepts the stored token. Create a new one and save it on the same Netlify page |
| "You don't have sufficient permissions to access Decap CMS"[^3] | Usually the user lacks a role listed in Git Gateway's **Roles** field.[^5] See [roles](doc:decap-cms/admin/roles#git-gateway-one-role-check-at-the-door) |
| "Repo … not found"[^6] | A misspelled `repo`, the wrong GitHub account, or an organization that has not approved the login app |
| "Your GitHub user account does not have access to this repo"[^6] | The person can see the repository but has no push access.[^7] Give them the Write role |

New GitHub organizations block outside login apps by default,[^8] so an owner has to approve yours once.

**Git Gateway broke after the repository moved or became private.** Link the repository to the site again, then add a new token.[^5] With GitLab, use a personal access token, because login tokens there now expire. It needs the scopes `api`, `read_api`, `read_repository` and `write_repository`.[^5]

**Git Gateway was set up without a `branch`.** Decap then uses `master`,[^3] which many repositories do not have. On a GitHub repository, login fails, because Decap checks that branch before it lets anyone in.[^4] On GitLab there is no such check[^14] and a missing branch counts as an empty folder,[^15] so the collections look empty. Set `branch: main`.

**The invitation link opens the home page and nothing happens.** The Identity widget is not on that page. See [add and remove users](doc:decap-cms/admin/add-users#git-gateway-on-netlify).

## Previews

**There is no preview link.** You need the editorial workflow and a host that reports each build to the repository. Decap looks for a status with "deploy" in its name. If your host calls it something else, put the exact name in `preview_context` under `backend`. Decap checks for about two minutes, and after that the editor has to press **Check for Preview**.[^9]

**The link opens the home page of the preview.** That is the default. Set `preview_path` on the collection to reach the entry.[^9]

## Saved, but wrong or missing on the site

**The commit is there, but there is no new deploy.** On Netlify, look for a deploy waiting for approval. Netlify can treat a commit from the CMS as untrusted, and then a Team Owner has to approve it.[^5]

**The title changed but the address did not.** Decap names the file at the first save and never renames it.[^10] Rename it in Git and add a redirect.

**An entry opens with every field empty.** Look at the top of the file. Since version 3.17.2 Decap does not read JavaScript front matter (`---js`). Do not save, because that replaces the whole file. Convert the front matter to YAML first.[^10]

**A test on your own computer changed the real site.** The editor always works on the repository at the Git host, wherever you open it.[^10] To edit local files, set `local_backend: true` and run `npx decap-server`. The editorial workflow needs its `git` mode.[^11] That server has no password.[^11] Before `decap-server` 3.11.6 it also listened on every network interface,[^12] so update an older copy.
