---
title: "Video captions"
group: "Media and forms"
order: 1
summary: "What captions must contain, when you also need a transcript or audio description, and how to add a caption file."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "Captions are provided for all prerecorded audio content in synchronized media, except when the media is a media alternative for text and is clearly labeled as such"
      - "Captions are provided for all live audio content in synchronized media."
      - "An alternative for time-based media or audio description of the prerecorded video content is provided for synchronized media"
      - "Audio description is provided for all prerecorded video content in synchronized media."
      - "An alternative for time-based media is provided that presents equivalent information for prerecorded audio-only content."
      - "Either an alternative for time-based media or an audio track is provided that presents equivalent information for prerecorded video-only content."
  - url: https://www.w3.org/WAI/media/av/captions/
    quotes:
      - "Automatically-generated captions do not meet user needs or accessibility requirements, unless they are confirmed to be fully accurate."
      - "Broil on high for 4 to 5 minutes. You should not preheat the oven."
      - "Broil on high for 45 minutes. You should know to preheat the oven."
      - "<v Rajwinder Kaur>Welcome to the podcast."
  - url: https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html
    quotes:
      - "Captions not only include dialogue, but identify who is speaking and include non-speech information conveyed through sound, including meaningful sound effects."
  - url: https://www.w3.org/WAI/media/av/description/
    quotes:
      - "If no (for example, it is only a person talking): Description is not needed."
      - "Description or a descriptive transcript is required in WCAG at Level A."
      - "Description is required in WCAG at Level AA."
      - "Integrated: Training video with the description integrated in what the trainer is saying"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H95
    quotes:
      - "Subtitles contain only the dialogue."
      - "<track kind=captions label=English src=myvideo_en.vtt srclang=en>"
  - url: https://html.spec.whatwg.org/multipage/media.html
    quotes:
      - "The attribute's missing value default is the subtitles state"
      - "indicates that the track is to be enabled if the user's preferences do not indicate that another track would be more appropriate"
  - url: https://www.w3.org/TR/webvtt1/
    quotes:
      - "A WebVTT file must consist of a WebVTT file body encoded as UTF-8 and labeled with the MIME type text/vtt."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track
    quotes:
      - "its URL value must have the same origin as the document"
      - "parent element of the track element has a crossorigin attribute"
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure &lt;video&gt; elements have captions"
---

Every recorded video with sound needs accurate captions. This is WCAG 1.2.2, Level A, and it exempts only a video that repeats text already on the page and is labeled that way. Live video needs captions at Level AA (1.2.4).[^1]

Captions carry more than the words. They say who is speaking and note sounds that matter, such as a door slamming or an alarm.[^3] Subtitles hold only the dialogue,[^5] for people who can hear but do not know the language.

## Automatic captions are a draft

The W3C says that automatic captions do not meet the requirement unless they are confirmed to be fully accurate. Its example is a cooking video:[^2]

| Version | Text |
|---|---|
| Spoken | "Broil on high for 4 to 5 minutes. You should not preheat the oven." |
| Automatic | "Broil on high for 45 minutes. You should know to preheat the oven." |

Start from the automatic file and correct it. Check names, numbers, technical terms and every "not" first, then add speakers and sounds.

## What else each kind of media needs

These are the requirements up to Level AA for recorded media:[^1]

| Media | Level A | Level AA adds |
|---|---|---|
| Video with sound | Captions, and either audio description or a full text version | Audio description |
| Audio only, such as a podcast | Transcript | |
| Video without sound | Text version or an audio track | |

Audio description is a narration of what can only be seen. A video of one person talking does not need it.[^4] The cheapest way to handle the rest is in the script: have the speaker say "sales rose to 40 percent" and not "as you can see here". The W3C calls this integrated description.[^4]

A transcript is not required for a captioned video at AA, but it can be searched and skimmed, and you already have the text.

## Add the file

Captions for HTML video go in a WebVTT file. It must be saved as UTF-8 and served as `text/vtt`.[^7]

```text
WEBVTT

00:00:01.000 --> 00:00:04.000
<v Maria>The new filter takes two minutes to fit.

00:00:04.500 --> 00:00:06.000
[water running]
```

```html
<video controls>
  <source src="/filter.mp4" type="video/mp4">
  <track kind="captions" src="/filter.en.vtt" srclang="en" label="English" default>
</video>
```

Details that go wrong:

- Without `kind`, the browser treats the file as subtitles.[^6] Write `kind="captions"`.
- `default` turns the track on, unless the viewer's own settings prefer another one.[^6]
- A caption file on another domain, such as a CDN, does not load unless the `<video>` has a `crossorigin` attribute[^8] and the other server allows it with CORS headers.

For an embedded player, upload the corrected file to the video host, then check that the embed on your own page shows it.

## Test it

Turn off the sound and watch the video with captions. You should be able to follow it, know who is speaking and miss nothing. Then close your eyes and listen, to find what needs describing.

axe has a rule for missing captions, but it returns "needs review" and not a failure,[^9] so an automated report cannot settle this. For US television programs shown online, see [the CVAA](doc:concepts/compliance/cvaa).
