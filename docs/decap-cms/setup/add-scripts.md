---
title: Add scripts and tags
summary: The script goes in your site generator's base template; keep it out of /admin and out of the deploy previews that the editorial workflow creates.
status: reviewed
checked: 2026-12-16
sources:
  - https://decapcms.org/docs/install-decap-cms/
  - https://decapcms.org/docs/deploy-preview-links/
  - https://decapcms.org/docs/customization/
order: 1
---

Decap edits files in your repository. A site generator such as Hugo, Astro or Eleventy turns them into pages. Add the script to the template that generator uses for every page:

| Generator | File |
|---|---|
| Hugo | `layouts/_default/baseof.html`, or your theme's head partial |
| Jekyll | `_layouts/default.html` |
| Eleventy | Your base layout in `_includes/` |
| Astro | The shared layout in `src/layouts/` |
| Next.js | `app/layout.tsx` |

```html
<script async src="https://example.com/tag.js"></script>
```

Commit and deploy. The script appears after the next build, not when an editor saves in Decap.

## Not in the admin

`admin/index.html` is a separate static file. It does not use your base template, so the script stays out of the editor by itself. Leave it that way: that page holds the editor's Git login, and any script on it could act with that person's access to the repository.

If you import `decap-cms-app` into a page of your site instead, that page **does** share the layout. Exclude its path.

The preview pane inside the editor is drawn by Decap, not by your site. Your script does not run there.

## Deploy previews

With the editorial workflow, each draft is a branch, and most hosts build a preview site for it. Those are full copies of the site with your script in them. Switch the script on from the host's build settings. With Eleventy on Netlify, for example:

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

Vercel's equivalent variable is `VERCEL_ENV`.

## Letting editors change an ID

Add a file collection for site settings to `config.yml`:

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

Read `tagId` from the data file in your template. Each change is a commit and needs a build. The repository and `config.yml` may be public, so never store a secret this way.

## Page loads

Hugo, Jekyll and Eleventy sites load a full page on every click. Next.js, Gatsby and Nuxt do not, and Astro does not when its client router is on. There the script runs once per visit.

## Check that it is live

Wait for the build to finish, then search the public page's source for the address. Open a deploy preview and `/admin/` and confirm that neither has it.
