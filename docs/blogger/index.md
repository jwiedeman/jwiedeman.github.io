---
title: Blogger
summary: "Google's free hosted blogging service, customized through a single XML theme file."
status: proven
checked: 2026-12-22
sources:
  - url: https://blogger.googleblog.com/
    quotes:
      - "Since 1999, millions of people have expressed themselves on Blogger"
      - "May 20, 2020"
      - "Third Party Gadgets: You will still be able to add custom HTML or Javascript"
      - "the following features will soon be retired from Blogger"
  - url: https://www.deseret.com/2003/2/19/19705226/google-buys-blogger-com/
    quotes:
      - "struck a deal late last week to acquire San Francisco-based Pyra Labs and its Web site, Blogger.com"
  - url: https://too-clever-by-half.blogspot.com/2025/10/tricky-blogger-stumbling-blocks.html
    quotes:
      - "free web address that comes with your blog"
      - "can't be reused if you delete the blog"
      - "By design, \"pages\" have no dates"
      - "they won't show up on your blog unless you link to them"
  - url: https://blogger-developers.googleblog.com/
    quotes:
      - "Inside the b:widget are a series of b:includable blocks"
  - url: https://too-clever-by-half.blogspot.com/2020/12/a-brief-history-of-blogger-time.html
    quotes:
      - "Themes used to be called templates"
      - "Designer (2010), Dynamic (2011), and Responsive (2017), are each still widely in use"
      - "Some of these views are substantially responsive"
      - "Essential theme to this family in 2020"
      - "There is no separate \"mobile\" theme, just a single theme for every view"
      - "they are not available to private blogs"
      - "Though not responsive, they are good general-purpose themes"
  - url: https://too-clever-by-half.blogspot.com/2025/12/blogger-highlights-of-2025.html
    quotes:
      - "Google introduced three new features to Blogger this year."
      - "the absence of direct communication or explanation from Google about the new features"
  - url: https://too-clever-by-half.blogspot.com/2025/06/blogger-hints-and-tips.html
    quotes:
      - "Google doesn't provide support, these are volunteers!"
  - url: https://too-clever-by-half.blogspot.com/2025/07/rocking-new-backup.html
    quotes:
      - "All the blogs in your account, at once."
      - "backing up your theme from the Theme page still backs up a single theme xml file"
  - url: https://template-data.blogspot.com/p/data.html
    quotes:
      - "The data tag is a tag for emitting a value of a dictionary."
  - url: https://template-data.blogspot.com/2016/04/url_0.html
    quotes:
      - "The url of the current view."
  - url: https://template-data.blogspot.com/2016/04/title_58.html
    quotes:
      - "For item pages, it will be the post's title. For feed pages, it will be the blog's title."
      - "jsEscaped: Provides the JS escaped equivalent of the string."
  - url: https://template-data.blogspot.com/2016/04/type_65.html
    quotes:
      - "Type of the current view, either \"item\" or \"feed\"."
  - url: https://template-data.blogspot.com/2016/04/postid_56.html
    quotes:
      - "this field is only present if the current view is a post"
  - url: https://template-data.blogspot.com/2017/03/ispost_36.html
    quotes:
      - "True if the current view is for a single post."
  - url: https://template-data.blogspot.com/2017/03/ispage_35.html
    quotes:
      - "True if the current view is for a single page item."
  - url: https://template-data.blogspot.com/2017/03/ishomepage_41.html
    quotes:
      - "True if the current view is the homepage of the blog."
  - url: https://template-data.blogspot.com/2016/04/issearch_32.html
    quotes:
      - "True if the current view is for a query or label filter search."
  - url: https://template-data.blogspot.com/2017/03/ismultipleitems_10.html
    quotes:
      - "True if the current view has multiple posts, e.g. the homepage or a search page."
  - url: https://template-data.blogspot.com/2017/03/iserror_96.html
    quotes:
      - "True if the current view is an error page."
  - url: https://template-data.blogspot.com/2017/03/title_54.html
    quotes:
      - "Title of the Blog."
  - url: https://blogger.googleblog.com/2015/05/
    quotes:
      - "<b:if cond='data:blog.pageType in {\"index\", \"archive\"}'>"
---

Blogger is a hosted blogging service that dates from 1999.[^1] Google agreed to buy it, with its maker Pyra Labs, in February 2003.[^2] Each blog comes with a free `blogspot.com` address, and you can put a [custom domain](doc:blogger/troubleshoot/common-problems#the-custom-domain-does-not-verify) on top.[^3]

It suits a simple blog that should cost nothing and need little upkeep. Choose something else if you need plugins, an editorial workflow or a store.

## How it is built

- **Posts and pages.** Posts run by date. Pages have no date and appear nowhere until you link to them.[^3]
- **Gadgets.** The blocks on the page, called widgets in the theme code. In 2018 Google announced the end of third-party gadgets, which left the HTML/JavaScript gadget as the way to add outside code to the layout.[^1]
- **The theme.** One XML file, also called a template. Each widget in it is a set of `b:includable` blocks that work like functions.[^4]

There are three families of theme in wide use, and the family decides how phones are treated.[^5]

| Family | Since | On phones |
|---|---|---|
| Designer (Simple, Watermark, Awesome, Picture Window, Travel) | 2010 | Needs a separate mobile theme |
| Dynamic | 2011 | Some of its views adapt. Not available to private blogs |
| Responsive (Contempo, Soho, Emporio, Notable, and Essential from 2020) | 2017 | One theme for every screen |

Pick a responsive theme for a new blog. A separate mobile theme can [leave out your gadgets and tags](doc:blogger/troubleshoot/common-problems#a-gadget-or-tag-is-missing-on-phones).

## Is it still maintained?

It runs, and it changes slowly. The newest post on Google's official Blogger blog is from May 2020.[^1] A volunteer who holds Google's Product Expert title counted three new features in 2025, none of them announced or explained to users.[^6] Help comes from volunteers in the community forum, not from Google staff.[^7]

Keep your own copies. The backup in settings goes through Google Takeout and covers every blog in the account. The Theme page saves the theme alone, as one XML file.[^8] A deleted blog's `blogspot.com` address cannot be given to another blog.[^3]

## Theme data tags

A `data:` tag in the theme prints a value.[^9] These cover most tracking and layout work. Google's own examples from 2015 use older names such as `data:blog.pageType`,[^21] so expect both in themes. The names here come from a [reference for theme authors](https://template-data.blogspot.com/) hosted on Blogger, which does not say who maintains it.

| Tag | Value |
|---|---|
| `data:view.url` | Address of the current page[^10] |
| `data:view.title` | Post title on a post, blog title on a list[^11] |
| `data:view.type` | `item` for a post or page, `feed` for a list of posts[^12] |
| `data:view.postId` | Post ID. Present only on posts[^13] |
| `data:view.isPost` | True on a single post[^14] |
| `data:view.isPage` | True on a static page[^15] |
| `data:view.isHomepage` | True on the home page[^16] |
| `data:view.isSearch` | True on search results and on label pages[^17] |
| `data:view.isMultipleItems` | True wherever several posts are listed[^18] |
| `data:view.isError` | True on the error page[^19] |
| `data:blog.title` | Name of the blog[^20] |

To put text into JavaScript, add `.jsEscaped`, as in `data:view.title.jsEscaped`.[^11] Without it, a quotation mark in a title can break the script.
