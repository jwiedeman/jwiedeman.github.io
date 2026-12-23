---
title: "Video markup"
group: "Structured data"
order: 7
summary: "How a video on your site qualifies for Google's video results, what VideoObject needs, and what changes when YouTube hosts the file."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/structured-data/video
    quotes:
      - "Don't link to the page where the video lives; this must be the URL of the video file's actual content bytes itself."
      - "If contentUrl isn't available, provide embedUrl as an alternative."
      - "The title of the video."
      - "The date and time the video was first published"
      - "A URL pointing to the video's unique thumbnail image file."
      - "we will default to the timezone used by Googlebot"
      - "The total video duration must be a minimum of 30 seconds."
      - "Make sure that no two clips on the same video defined on the same page share a start time."
      - "Place each timestamp on a new line in the video description."
      - "List the timestamps in chronological order."
      - "is supported for the following languages: English, Spanish, Portuguese, Italian, Chinese, French, Japanese, German, Turkish, Korean, Dutch, and Russian"
      - "This is the most effective way for Google to fetch your video content files."
      - "Google Search may automatically enable key moments for your video based on the video description on YouTube"
  - url: https://developers.google.com/search/docs/appearance/video
    quotes:
      - "These pages aren't watch pages because the video is complementary to the rest of the content on"
      - "The indexed watch page must be performing well in Search before its video can be considered for indexing."
      - "may index the video both on your web page and on the third-party platform's equivalent page"
      - "check with your video host to ensure they allow Google to fetch your video file"
      - "Don't rely on user actions (such as swiping, clicking, or typing) to load the video."
      - "a non-watch page can still be eligible to appear as a text result and Google Image result with a video badge"
      - "appears in the rendered HTML in the URL inspection tool"
      - "Make sure each watch page has a page title and description that are unique to that video."
      - "use a single unique and stable thumbnail URL for each video"
      - "Minimum 60x30 pixels, larger preferred."
      - "The video can't be hidden behind other elements."
      - "will prioritize key moments set by you, either through structured data or the YouTube description"
  - url: https://developers.google.com/youtube/player_parameters
    quotes:
      - "This parameter causes the player to begin playing the video at the given number of seconds from the start of the video."
---

Markup alone does not get a video into Google's video results. The page has to be a watch page, meaning one whose main purpose is to show a single video. A blog post with an embedded video, a product page with a clip and a gallery of equal videos are not watch pages.[^2]

Those pages can still appear as text results, and in Google Images with a video badge.[^2] If you want the video itself found, give it a page of its own with a unique title and description.[^2]

## Your page and the YouTube page can both appear

When you embed a YouTube video, Google may index both your page and the YouTube page, and one or both can appear.[^2] Before you build watch pages, decide which one you want people to land on. If a view on YouTube is as good for you, spend the effort on the title and description there.

Being indexed is not enough either. Google says the watch page must already be performing well in Search before its video is considered.[^2]

## Write VideoObject for a YouTube embed

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": "How to true a bicycle wheel",
  "description": "Fix a wobbling rim with a spoke key and a zip tie.",
  "thumbnailUrl": "https://www.example.com/images/true-a-wheel.jpg",
  "uploadDate": "2026-03-15T08:00:00-07:00",
  "duration": "PT12M30S",
  "embedUrl": "https://www.youtube.com/embed/VIDEO_ID"
}
</script>
```

`name`, `thumbnailUrl` and `uploadDate` are required. Give the date a time zone, or Google uses Googlebot's.[^1]

The usual mistake is `contentUrl`. It must be the address of the video file itself, such as an `.mp4`, not a page where the video plays.[^1] A `youtube.com/watch` address is therefore wrong. For a YouTube embed, leave it out and use `embedUrl`, which Google accepts as the alternative.[^1] If you host the file, supply `contentUrl`; Google calls it the most effective way to fetch the video.[^1]

## Mark key moments

Key moments are the chapter links under a video result. Google tries to find them itself but gives priority to yours.[^2] Where you set them depends on the host:

- **On YouTube:** write timestamps in the video's description, each on its own line with a label, in order.[^1]
- **On your own page, moments you choose:** add `Clip` items with a name, a start time in seconds and a URL that opens at that point. The video must run at least 30 seconds, and no two clips may start at the same time.[^1]
- **On your own page, moments Google chooses:** `SeekToAction` tells Google how your URLs express a time. Google must be able to fetch the video file, and it works in 12 languages only, English among them.[^1]

For `Clip` and `SeekToAction` your page needs a URL that jumps into the video, such as `?t=120`.[^1] A YouTube embed takes its start time from the player's own address,[^3] so your page needs a script to pass the time on. For most sites, timestamps on YouTube are the better use of time.

## Why a video is not indexed

- **It loads on a click.** Google does not swipe, click or type to load a video.[^2] A click-to-play thumbnail that replaces the player, often added for speed, can hide the video. Check that the player is in the rendered HTML in the URL Inspection tool.[^2]
- **It sits behind something else.** The video must not be hidden by other elements.[^2]
- **The thumbnail address changes.** Some delivery networks issue links that expire. Use one stable URL for each video, for an image of at least 60 by 30 pixels.[^2]
- **The host blocks the file.** Previews and other extras need Google to fetch the video, so ask your video host whether it allows that.[^2]
