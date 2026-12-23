---
title: Events not firing
summary: Causes that come from Storyblok when tags stay silent, fire twice or send empty values, and which story field to track.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.storyblok.com/docs/concepts/technical-requirements
    quotes:
      - "It doesn’t render or host your website."
  - url: https://www.storyblok.com/docs/concepts/visual-editor
    quotes:
      - "It also appends several parameters to the URL"
      - "Once activated, the bridge reloads the page each time the editor records a save or publish event."
  - url: https://www.storyblok.com/docs/libraries/js/preview-bridge
    quotes:
      - "The user updated a field value or selected a version from visual history"
      - "The visual history payload is minimal, and only contains the id and content fields"
  - url: https://www.storyblok.com/docs/quickstarts/nextjs/visual-preview
    quotes:
      - "To view the home story in the Visual Editor, replace its slug from /home to /."
      - "It subscribes to Visual Editor events and calls renderContent again with the updated story on every change."
  - url: https://www.storyblok.com/docs/api/content-delivery/v2/stories/the-story-object
    quotes:
      - "The content version to retrieve: draft or published. Default is published."
      - "Also includes a component property with the content type’s technical name."
      - "The story’s full slug, including parent folder and language paths."
      - "The UUID of the story."
      - "first_published_at string | null"
      - "lang string The story’s language code."
      - "Real path defined in the story’s entry configuration."
      - "tag_list array<string>"
      - "To exclude specific fields of a content type, provide the field names as a comma-separated string."
      - "To return only specific fields of a content type, provide the field names as a comma-separated string."
  - url: https://www.storyblok.com/docs/concepts/blocks
    quotes:
      - "The API returns the Technical name as the value of the component (block) key."
      - "Changes to the Technical name may take a few minutes to propagate."
  - url: https://www.storyblok.com/docs/concepts/caching
    quotes:
      - "previous responses remain cached under the old cv"
  - url: https://www.storyblok.com/docs/manuals/visual-editor
    quotes:
      - "To open a standalone preview in a new tab, select Open preview in the top toolbar."
      - "Until you republish, the changes appear only in the preview versions of the website."
order: 2
---

Storyblok does not render your site,[^1] so it cannot stop a tag on a live page. If the tag is missing from the production page, the fault is in your front end. Work through the general causes in [Events not firing](doc:concepts/tracking/events-not-firing), and in [Single-page apps](doc:concepts/tracking/spa-tracking) if only the first page of a visit is counted. The causes below are the ones Storyblok adds.

## You are testing in the preview

A site that [keeps tags out of the Visual Editor](doc:storyblok/setup/add-scripts#keep-scripts-out-of-the-visual-editor) sends nothing there by design. The editor marks its addresses with parameters that start with `_storyblok`.[^2] Copying one of those addresses into a normal tab silences the tags as well. **Open preview**[^8] shows the preview environment too, not the live site. Test on the production address, without parameters.

## Events fire twice or more while someone edits

The bridge reloads the page on every save and publish,[^2] and it also sends an event on every field change.[^3] Storyblok's Next.js setup renders the story again each time.[^4] A component that tracks itself when it appears can therefore report a view for each change. Leave tags out of the preview instead of trying to remove the duplicates later.

If you replay old versions with visual history, note that the story arrives with only its `id` and `content`.[^3] Code that reads `story.full_slug` gets nothing.

## The tag ID comes from a story

If the front end reads its tag ID from a settings story, two things can leave it empty or out of date:

- The change was saved but not published. It then shows only in preview versions of the site,[^8] because the API returns published content by default.[^5]
- The site still uses an old [cache version](doc:storyblok/troubleshoot/common-problems#published-changes-do-not-appear) and gets the old answer.[^7]

## Values arrive empty or wrong

Pass story fields to the data layer from the page component, once per story. This sample is React and was not run against a live space:

```jsx
'use client';
import { useEffect } from 'react';

export function StoryDataLayer({ uuid, type, lang }) {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'story_view',
      story_uuid: uuid,
      content_type: type,
      content_language: lang,
    });
  }, [uuid, type, lang]);
  return null;
}
```

Give it `story.uuid`, `story.content.component` and `story.lang`. Depending on those values, not on the whole `story` object, stops a re-render from sending the event again.

Choose fields by how they behave:[^5]

| Field | Watch out for |
|---|---|
| `uuid` | The steady choice for joining reports to content |
| `full_slug` | Includes folders and language, and changes when a story moves. It is not always the address: `home` may be served at `/`, with the real one in `path`[^4] |
| `content.component` | The block's technical name. Changing that name in the block's settings[^6] changes the value and breaks triggers that match it |
| `first_published_at` | Can be null, so guard any date formatting |
| `tag_list` | A list, not text. Join it before sending it to a tool that expects a string |

If a field from `content` is missing, look at the API request. `including_fields` and `excluding_fields` trim the response,[^5] and a request tuned for speed may have dropped it.
