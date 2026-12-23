---
title: Events not firing
summary: On the public site the cause is usually the build, not Decap. Inside the editor, Decap's own save and publish events fire at times you may not expect.
status: proven
checked: 2026-12-22
sources:
  - url: https://gohugo.io/configuration/markup/
    quotes:
      - "Whether to render raw HTML mixed within Markdown. This is unsafe unless the content is under your control. Default is false."
  - url: https://decapcms.org/docs/widgets/richtext/
    quotes:
      - "Your static site generator may or may not render the markdown to HTML automatically."
      - "The richtext widget outputs a raw markdown string."
  - url: https://gohugo.io/functions/os/getenv/
    quotes:
      - "Access to any other environment variable fails the build."
  - url: https://decapcms.org/docs/registering-events/
    quotes:
      - "Supported events are prePublish, postPublish, preUnpublish, postUnpublish, preSave and postSave."
      - "The handler can return either the entry's new data, as above, or the whole entry."
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-core/src/backend.ts
    quotes:
      - "if (!useWorkflow) { await this.invokePrePublishEvent(entryDraft.get('entry')); }"
      - "await this.invokePostSaveEvent(entryDraft.get('entry')); if (!useWorkflow) { await this.invokePostPublishEvent(entryDraft.get('entry')); }"
      - "await this.invokePrePublishEvent(entry); await this.implementation.publishUnpublishedEntry!(collection, slug); await this.invokePostPublishEvent(entry);"
      - "await this.invokePreUnpublishEvent(entry);"
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-core/src/lib/registry.js
    quotes:
      - "const result = await handler(_data, options);"
      - "if (result !== undefined) {"
  - url: https://raw.githubusercontent.com/gohugoio/hugo/master/markup/goldmark/hugocontext/hugocontext.go
    quotes:
      - "Raw HTML omitted while rendering"
  - url: https://raw.githubusercontent.com/decaporg/decap-cms/main/packages/decap-cms-core/src/actions/editorialWorkflow.ts
    quotes:
      - ".deleteEntry(state, collection, slug) .then(() => backend.persistEntry({"
order: 2
---

Two different things go by this name: tags on your public site, and the events Decap raises when an editor saves or publishes.

## Tags on the public site

Decap is not on your public pages, so it cannot block a tag there. Work through [the general checks](doc:concepts/tracking/events-not-firing) after ruling out three causes that come with this setup.

**The build has not run, or it failed.** A saved change is a commit. Nothing on the site moves until your host builds it. Compare the time of the latest successful deploy with the time of the commit.

**An editor pasted a script into the body.** Decap stores the body as Markdown and leaves the rest to your site generator.[^2] Hugo drops raw HTML in Markdown by default,[^1] so a pasted pixel or embed code disappears. The build still succeeds; the only trace is a warning in its log, "Raw HTML omitted while rendering".[^7] You could turn on `markup.goldmark.renderer.unsafe`, but then every editor can run code on your site. It is safer to put the script [in the template](doc:decap-cms/setup/add-scripts) and give editors a field for the ID.

**The production switch is wrong.** If you turn tags off on deploy previews, a missing or misspelled variable turns them off everywhere. In Hugo, reading a variable whose name is neither `CI` nor starts with `HUGO_` fails the build.[^3] See [deploy previews](doc:decap-cms/setup/add-scripts#deploy-previews) for a way that works.

## Decap's own events

Decap has six: `preSave`, `postSave`, `prePublish`, `postPublish`, `preUnpublish` and `postUnpublish`. Register a handler in `admin/index.html`, after the script that loads Decap:[^4]

```html
<script>
  CMS.registerEventListener({
    name: 'postPublish',
    handler: ({ entry, author }) => {
      console.log(entry.getIn(['data', 'title']), author.login);
    },
  });
</script>
```

When each one fires depends on `publish_mode`:[^5]

| Editor's action | Without the editorial workflow | With it |
|---|---|---|
| Save | `preSave`, `prePublish`, `postSave`, `postPublish` | `preSave`, `postSave` |
| Publish | Same as save | `prePublish`, `postPublish` |
| Delete a published entry | `preUnpublish`, `postUnpublish` | `preUnpublish`, `postUnpublish` |

With the workflow, unpublishing an entry deletes the published file and saves the entry back to the workflow.[^8] That raises `preUnpublish` and `postUnpublish`, then `preSave` and `postSave`.

A `postPublish` handler on a site without the workflow counts every small correction as a publication.

Other surprises:

- **Handlers run in the editor's browser.** A pull request merged at the Git host, or a commit pushed from a laptop, raises no event. If you need every change, use a webhook at the Git host.
- **"Published" means merged, not live.** The event comes before the site is rebuilt.
- **A slow or broken `preSave` handler holds up the save.** Decap waits for each handler to finish before it goes on.[^6] Do not wait for an analytics request there, and catch its errors.
- **What `preSave` returns gets saved.** Decap takes it as the entry's new data.[^6] Return nothing unless you mean to [change the entry](https://decapcms.org/docs/registering-events/). A one-line arrow function returns its result without saying so, which is an easy way to hit this.
