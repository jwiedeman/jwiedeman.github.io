---
title: Add scripts and tags
summary: "You cannot add code to a Google Sites page itself. The only option is an embed, which runs in frames that cannot see the page around them."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.steegle.com/google-sites/how-to/insert-custom-code
    quotes:
      - "On the Insert panel use the Embed option"
      - "Choose the EMBED CODE tab"
      - "Use the NEXT button to preview how your code will look"
      - "Use the INSERT button to add the code to the page"
      - "Embedded code does not get indexed in the site search"
      - "if the code tries to get the URL of the page it will get the iframe URL, not the site's page URL"
  - url: https://workspaceupdates.googleblog.com/2017/12/embed-html-and-javascript-in-new-google-sites.html
    quotes:
      - "you can now embed HTML and JavaScript code directly into your sites"
      - "select Embed from the Insert menu and choose Embed Code"
  - url: https://help.smartsupp.com/en_US/google-sites
    quotes:
      - "If you try to paste the chat code into a Google Sites embed block, you'll see the following error"
      - "Smartsupp cannot be installed on Google Sites because Google blocks custom JavaScript."
  - url: https://newsitesguide.pjrprojects.co.uk/embedding-content
    quotes:
      - "Not all embed codes will work due to Google's code restrictions"
  - url: https://www.steegle.com/google-sites/how-to/full-page-embed
    quotes:
      - "Open the right-hand Pages panel and hover over to the + button"
      - "Use the Full page embed to create a new section to the navigation menu that's not a page"
      - "Additionally, you have the option to write custom code."
  - url: https://workspaceupdates.googleblog.com/2017/09/embed-websites-as-iframes-in-new-google-sites.html
    quotes:
      - "Note that this will only work if the webpage you’re trying to add allows embedding."
  - url: https://newsitesguide.pjrprojects.co.uk/embedding-content/embed-code-experiments
    quotes:
      - "Note that in order to make it work it was necessary to change http:// to https://"
  - url: https://knowledge.workspace.google.com/admin/sites/google-sites-requirements
    quotes:
      - "Embedded websites will not render unless the embedded URLs are added to the lists of hosts using HTTPS."
  - url: https://discuss.dev.twitch.tv/t/embedding-issue-in-google-sites/27600
    quotes:
      - "I managed to get these working on my side"
      - "www.gurujisangatboston.org\",\"sites.google.com\",document.domain"
      - "every time you save your site the parent tree changes"
  - url: https://newsitesguide.pjrprojects.co.uk/home
    quotes:
      - "The content of this site is owned and maintained by Google Product Expert 'Perjury' and is not owned, created, maintained or endorsed by Google."
  - url: https://workspaceupdates.googleblog.com/2025/07/search-for-embedded-content-in-google-sites.html
    quotes:
      - "the results will also include content from within embedded files, such as Google Docs, Sheets, Slides, and PDFs"
order: 1
---

There is no field for head or body code. HTML, CSS and JavaScript go into an embed, which is a frame on one page.

1. In the editor, open the page and choose **Insert → Embed**.[^2]
2. Choose the **Embed code** tab and paste the code.[^1]
3. Click **Next** to preview it, then **Insert**.[^1]
4. Publish the site.

To give the code a whole page, open the **Pages** panel, hover over **+** and choose **Full page embed**.[^5] To show another website, paste its address in the same **Embed** dialog. That works only if the other site allows it.[^6]

## What works and what does not

A calculator, a signup form or a small widget works, because it needs only its own box.

Tags that watch the visitor do not work. The code gets the address of the frame, not of your page.[^1] We looked inside code embeds on three public sites in December 2026:

| The script asks for | It gets |
|---|---|
| `location.href` | An address on `…-atari-embeds.googleusercontent.com` |
| `document.referrer` | The same frame address, not the site the visitor came from |
| The page around it | Nothing. The browser blocks access to `sites.google.com` |

So an advertising pixel in an embed reports a visit to the wrong address, from the wrong source, with no [click ID](doc:google-ads/reference/click-ids), and it cannot see clicks on the rest of the page. It would also have to be added to every page by hand. The same goes for a tag manager or a cookie banner: it controls its own frame and nothing else.

Some code is refused outright. The chat vendor Smartsupp says its snippet produces an error when pasted into an embed,[^3] and a guide by a Google Product Expert, who does not speak for Google,[^10] warns that not every embed code works.[^4] Google publishes no list of what is blocked that we could find. Try the exact snippet before you promise it to anyone.

## If the embed stays empty

- **The other site refuses to be framed.** Only its owner can change that. Link to it instead.
- **The code loads something over `http://`.** Change it to `https://`.[^7]
- **It works at home but not at the office.** On a filtered network, embedded sites appear only if their addresses are allowed too.[^8]
- **The widget wants a list of allowed domains.** The address of the frame is not stable. On Twitch's developer forum in 2020, a helper found that the frames changed each time the site was saved. Another user got the player working by having the script add `document.domain`, the current address of the frame, to its list of allowed domains.[^9] We have not tested that.

The site's own search does not find text inside a code embed.[^1] Since July 2025 it does search embedded Drive files, such as Docs and PDFs.[^11] Put anything else people should find in a normal text box. Never put a password or an API key in an embed, because every visitor can read it.

If a tag is a requirement, use a page on a platform that allows it. Google Analytics is the one exception, because it has [its own setting](doc:google-sites/with/google-analytics).
