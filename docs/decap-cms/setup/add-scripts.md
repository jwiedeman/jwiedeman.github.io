---
title: Add scripts and tags
summary: The script goes in your site generator's base template; keep it out of /admin and out of the deploy previews that the editorial workflow creates.
status: proven
checked: 2026-12-22
sources:
  - url: https://decapcms.org/docs/install-decap-cms/
    quotes:
      - "it's a basic HTML starter page that loads the Decap CMS JavaScript file"
      - "Wherever you import Decap CMS, it automatically runs, taking over the current page. Make sure the script that imports it only runs on your CMS page."
  - url: https://gohugo.io/templates/types/
    quotes:
      - "applied to home.html and page.html when rendering all other pages"
      - "layouts/baseof.html"
  - url: https://jekyllrb.com/docs/layouts/
    quotes:
      - "The convention is to have a base template called default.html"
      - "Layouts live in the _layouts directory."
  - url: https://www.11ty.dev/docs/layouts/
    quotes:
      - "file in your includes folder at _includes/mylayout.njk"
  - url: https://docs.astro.build/en/basics/layouts/
    quotes:
      - "Layout components are commonly placed in a src/layouts directory in your project for organization, but this is not a requirement"
  - url: https://nextjs.org/docs/app/getting-started/layouts-and-pages
    quotes:
      - "The root layout is required and must contain html and body tags."
      - "the root layout (app/layout.js) would wrap the blog layout"
  - url: https://decapcms.org/docs/customization/
    quotes:
      - "The preview pane iframe's document instance."
      - "Register a custom stylesheet to use on the preview pane."
  - url: https://decapcms.org/docs/editorial-workflows/
    quotes:
      - "Commits to a new branch (named according to the pattern cms/collectionName/entrySlug), and opens a pull request"
  - url: https://docs.netlify.com/deploy/deploy-types/deploy-previews/
    quotes:
      - "By default, Netlify automatically builds Deploy Previews when you do one of the following"
      - "open pull / merge requests in a connected site repository"
  - url: https://docs.netlify.com/build/configure-builds/environment-variables/
    quotes:
      - "It can be production, deploy-preview, branch-deploy, or dev."
  - url: https://www.11ty.dev/docs/data-global-custom/
    quotes:
      - "global data can be added to the Eleventy config object using the addGlobalData method"
  - url: https://vercel.com/docs/environment-variables/system-environment-variables
    quotes:
      - "The value can be either production, preview, or development."
  - url: https://gohugo.io/functions/os/getenv/
    quotes:
      - "By default, Hugo allows access to the CI environment variable and to any environment variable beginning with HUGO_. Access to any other environment variable fails the build."
  - url: https://gohugo.io/configuration/introduction/
    quotes:
      - "To set custom site parameters, prefix the name with HUGO_PARAMS_."
  - url: https://docs.netlify.com/build/configure-builds/file-based-configuration/
    quotes:
      - "any property in [context.production], [context.deploy-preview], [context.branch-deploy], or [context.dev] will override less specific contexts"
      - "[context.deploy-preview.environment]"
      - "a deploy generated from a pull request or merge request"
  - url: https://decapcms.org/docs/collection-file/
    quotes:
      - "Files listed in a file collection must already exist in the hosted repository branch"
      - "a JSON file must have a non-empty value to be valid, such as an empty object"
  - url: https://docs.astro.build/en/guides/view-transitions/
    quotes:
      - "Bundled module scripts, which are the default scripts in Astro, are only ever executed once."
      - "turn your multi-page app into a single-page app"
  - url: https://nextjs.org/docs/app/getting-started/linking-and-navigating
    quotes:
      - "Next.js performs a client-side transition with the <Link> component."
  - url: https://www.11ty.dev/docs/config/
    quotes:
      - "Eleventy v3 added support for both ESM and Asynchronous callbacks"
      - "eleventy.config.mjs Added in v3.0.0"
order: 1
---

Decap edits files in your repository. A site generator such as Hugo, Astro or Eleventy turns them into pages. Add the script to the template that generator uses for every page:

| Generator | File |
|---|---|
| Hugo | `layouts/baseof.html`, or your theme's copy[^2] |
| Jekyll | `_layouts/default.html`, by convention[^3] |
| Eleventy | Your base layout in `_includes/`[^4] |
| Astro | The shared layout, commonly in `src/layouts/`[^5] |
| Next.js | The root layout, `app/layout.js` or `.tsx`[^6] |

```html
<script async src="https://example.com/tag.js"></script>
```

Commit and deploy. The script appears after the next build, not when an editor saves in Decap.

## Not in the admin

`admin/index.html` is a separate, basic HTML page.[^1] Served as a static file, it does not use your base template, so the script stays out of the editor by itself. Leave it that way: editors log in to their Git host on that page, and any script on it could act with their access to the repository.

If you import the `decap-cms-app` package instead, Decap takes over whichever page imports it.[^1] That page may share your site's layout. If it does, exclude its path.

The preview pane inside the editor is an iframe that Decap fills from its own templates and styles.[^7] Your site's template, and so your script, is not part of it.

## Deploy previews

With the editorial workflow, each draft is a branch with a pull request.[^8] Hosts such as Netlify build a preview site for each pull request by default.[^9] Those are full copies of the site with your script in them, so switch the script on from the host's build settings.

Netlify sets `CONTEXT` to `production` only for the real site.[^10] Eleventy can read it into global data.[^11] This form needs Eleventy 3 or later;[^19] in a CommonJS project, name the file `eleventy.config.mjs`:

```js
// eleventy.config.js
export default function (eleventyConfig) {
  eleventyConfig.addGlobalData('loadTags', process.env.CONTEXT === 'production');
}
```

```html
{% if loadTags %}
<script async src="https://example.com/tag.js"></script>
{% endif %}
```

Vercel's equivalent variable is `VERCEL_ENV`.[^12]

Hugo is different. By default, a template that reads `CONTEXT` fails the build, because Hugo only allows `CI` and names that start with `HUGO_`.[^13] Set a site parameter instead, with a `HUGO_PARAMS_` variable[^14] in the production section of `netlify.toml`:[^15]

```toml
[context.production.environment]
  HUGO_PARAMS_LOADTAGS = "true"
```

```go-html-template
{{ if site.Params.loadtags }}
<script async src="https://example.com/tag.js"></script>
{{ end }}
```

We have not run these samples on a live site. Check a preview after you add them.

## Letting editors change an ID

Add a file collection for site settings to `config.yml`. The file must already exist in the repository, and a JSON file must hold at least `{}`:[^16]

```yaml
collections:
  - name: settings
    label: Settings
    files:
      - name: site
        label: Site
        file: data/site.json
        fields:
          - { name: tagId, label: Tag ID, widget: string, required: false }
```

Read `tagId` from the data file in your template. Each change is a commit and needs a build. The value ends up in public pages, and the repository may be public too, so never store a secret this way.

## Page loads

Plain Hugo, Jekyll and Eleventy sites load a full page on every click. Next.js changes pages in the browser when visitors follow its links.[^18] Astro does the same if you add its client router, and then runs its bundled scripts only once.[^17] On those sites, make sure your tool counts [page changes without a reload](doc:concepts/tracking/spa-tracking).

## Check that it is live

Wait for the build to finish, then search the public page's source for the script's address. Open a deploy preview and `/admin/` and confirm that neither has it.
