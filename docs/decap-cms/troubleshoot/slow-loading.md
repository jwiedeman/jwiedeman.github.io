---
title: Slow loading
summary: Decap adds nothing to public pages except, on some sites, a login widget and oversized uploads. When the editor itself is slow, the cause is usually one request per entry.
status: proven
checked: 2026-12-22
sources:
  - url: https://decapcms.org/docs/choosing-a-backend/
    quotes:
      - "Add the script to the <head> of your CMS index page at /admin/index.html, as well as the <head> of your site's main index page."
      - "This method is good for performance of your frontend, because it doesn't load the identity widget on the main page."
      - "The important part is to change the URLs"
  - url: https://decapcms.org/docs/configuration-options/
    quotes:
      - "The media_processing setting controls image transformations that run in the browser before Decap CMS saves uploads"
      - "Image transformations apply to JPEG, PNG, and WebP files uploaded directly through Decap CMS."
      - "The search functionally requires loading all collection(s) entries, which can exhaust rate limits on large repositories."
      - "It can be disabled by setting the top level search property to false."
  - url: https://github.com/decaporg/decap-cms/releases/tag/decap-cms%403.16.0
    quotes:
      - "Support browser image transformations"
  - url: https://decapcms.org/docs/widgets/image/
    quotes:
      - "max_file_size: 512000 # in bytes, only for default media library"
      - "You can set a limit on the maximum file size that users can upload directly into an image field."
  - url: https://decapcms.org/docs/turbo-how-it-works/
    quotes:
      - "you list the folder, then fetch every file — one request each, against that host's rate limit"
      - "A thousand entries is a thousand requests, on every new device."
      - "Turbo mirrors the repo into its own database and serves collections from there."
  - url: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
    quotes:
      - "All of these requests count towards your personal rate limit of 5,000 requests per hour."
  - url: https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/
    quotes:
      - "GitHub access token: grants permission to the linked repository."
  - url: https://decapcms.org/docs/github-backend/
    quotes:
      - "Note: not compatible with git-gateway"
      - "GraphQL allows to retrieve data using less individual API requests compared to a REST API."
      - "You can use the GraphQL API for the GitHub backend by setting backend.use_graphql to true"
  - url: https://decapcms.org/docs/turbo-troubleshooting-faq/
    quotes:
      - "use_graphql: true throws — on both turbo-github and turbo-gitlab."
      - "the plain github and gitlab backends support it, the Turbo backends don't"
  - url: https://github.com/decaporg/decap-cms/releases/tag/decap-cms%403.17.1
    quotes:
      - "decap-cms.js is 384 KB smaller: 4.86 MB instead of 5.24 MB"
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-core/src/lib/imageTransformations.ts
    quotes:
      - "if (width) { return { width, height: Math.round(width / aspectRatio) }; }"
      - "canvas.width = width;"
  - url: https://decapcms.org/docs/turbo-deploy-status/
    quotes:
      - "GitHub repositories only, on the turbo-github backend. Included on Starter, Pro and Agency."
order: 3
---

Work out which one is slow. The public site and the editor at `/admin/` share nothing at run time.

## The public site

Visitors never load Decap itself. For general speed work, start with [Core Web Vitals](doc:concepts/web-performance/core-web-vitals). Two problems do come from the CMS.

**The Netlify Identity widget on public pages.** Decap's setup guide has a variant that adds it to the home page as well as the admin page, so that sign-up and invitation links work there. If it went into a shared template, every visitor downloads a login box they never see. Limit it to `/admin/`, and change the links in Netlify's emails so they point there.[^1] [Add and remove users](doc:decap-cms/admin/add-users#git-gateway-on-netlify) has the link format.

**Photos straight from a camera.** By default Decap saves uploads as they are. Since version 3.16[^3] it can shrink and convert JPEG, PNG and WebP images in the editor's browser first:[^2]

```yaml
media_processing:
  enabled: true
  format:
    enabled: true
    default: webp
  quality: 80
  width: 1600
```

Smaller images are enlarged to that width too,[^11] so leave out `width` if editors also upload logos or icons.

You can also refuse large files on an image field. The limit works only with the built-in media library:[^4]

```yaml
- label: Cover
  name: image
  widget: image
  media_library:
    config:
      max_file_size: 512000 # bytes
```

Neither setting touches images already in the repository. One file size also cannot suit both phones and large screens, so the site generator should still produce [several sizes](doc:concepts/web-performance/image-optimization).

## The editor

**Opening a collection takes long.** Decap lists the folder, then fetches each file with its own request. A thousand entries is a thousand requests on every new device.[^5] In order of effort:

1. With the `github` or `gitlab` backend, set `use_graphql: true` under `backend`. It needs fewer requests. It does not work with Git Gateway,[^8] and Turbo refuses to start with it.[^9]
2. Split a large folder into smaller ones, by year for example, with a collection for each.
3. Move to Decap Turbo, which keeps a copy of the repository and serves collections from that.[^5]

**Searching is slow.** A search loads every entry of every collection. If editors can do without it, set `search: false` at the top level of `config.yml`.[^2]

**Entries stop loading at busy times.** That is probably the Git host's limit. GitHub allows 5,000 requests an hour for each account.[^6] With the `github` backend every editor has their own allowance. With Git Gateway all editors go through one stored token,[^7] so they share one.

**The first visit to `/admin/` is slow.** The script is large, 4.86 MB before compression in version 3.17.1.[^10] After that the browser has a copy. Editors on slow connections notice it again after an update.

## Slow between saving and seeing it

That wait is your host's build, not Decap. A smaller repository and fewer images to process at build time help. Decap Turbo can [tell editors when a change is live](https://decapcms.org/docs/turbo-deploy-status/), on its paid plans and for GitHub repositories only.[^12]
