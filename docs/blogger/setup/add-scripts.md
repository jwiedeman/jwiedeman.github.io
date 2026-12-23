---
title: Add scripts and tags
summary: "Edit the theme HTML for code in the head, or add an HTML/JavaScript gadget for code in the body."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.cookieyes.com/documentation/cookie-banner-blogger.md
    quotes:
      - "Head to your Blogger Dashboard and select **Theme**"
      - "click on the **Customise** dropdown and select **Edit HTML**"
      - "click on the **Save** icon in the upper right corner"
      - "after other custom scripts, the auto-blocking function may not work as intended"
  - url: https://www.w3.org/TR/xml/
    quotes:
      - "The ampersand character (&) and the left angle bracket (<) MUST NOT appear in their literal form"
      - "Within a CDATA section, only the CDEnd string is recognized as markup"
      - "The Name in an element's end-tag MUST match the element type in the start-tag."
      - "Name Eq AttValue"
  - url: https://too-clever-by-half.blogspot.com/2025/07/rocking-new-backup.html
    quotes:
      - "backing up your theme from the Theme page still backs up a single theme xml file"
  - url: https://too-clever-by-half.blogspot.com/2025/04/clone-test-blog-on-blogger.html
    quotes:
      - "If you've made any changes to the code of your current blog theme that you want to include in the new theme, now is a good time to paste them into the new theme."
  - url: https://too-clever-by-half.blogspot.com/2024/02/making-sense-of-pagelist-widget.html
    quotes:
      - "Add the widget from the Layout page of your dashboard"
      - "from the list of widgets that appears when you click \"Add a Gadget\""
  - url: https://blogger.googleblog.com/
    quotes:
      - "You will still be able to add custom HTML or Javascript via the \"HTML/Javascript\" gadget."
  - url: https://blogger-developers.googleblog.com/2011/11/
    quotes:
      - "The widgets that display on mobile by default are the following:"
      - "make a widget available only in mobile view by setting it to 'only'"
  - url: https://template-data.blogspot.com/p/bif.html
    quotes:
      - "cond - Boolean expression for whether the b:if tag's descendants should be rendered."
  - url: https://template-data.blogspot.com/2017/03/ispost_36.html
    quotes:
      - "True if the current view is for a single post."
  - url: https://template-data.blogspot.com/2016/04/title_58.html
    quotes:
      - "jsEscaped: Provides the JS escaped equivalent of the string."
  - url: https://thingoftheday.blogspot.com/search/label/Cookies%20notification
    quotes:
      - "To help meet these regulations, we've inserted a notice within each blog on Blogger"
      - "As a courtesy, we have added a notice on your blog to explain Google's use of certain Blogger and Google cookies"
      - "If you employ other cookies, for example by adding third party features, this notice may not work for you."
      - "By visiting your blog, the readers agree that your blog uses cookies from Google"
order: 1
---

## In the head, on every page

1. Save a copy of the theme first. The backup on the **Theme** page saves it as one XML file.[^3]
2. Click **Theme**, open the menu on the **Customize** button and choose **Edit HTML**.[^1]
3. Paste the script before `</head>` and click the save icon.[^1]

```xml
<script async='async' src='https://example.com/tag.js?id=1&amp;v=2'></script>
```

The theme is XML, which is stricter than HTML:[^2]

- Every attribute needs a value, so write `async='async'`.
- Every tag must be closed. Write `<meta ... />`, not `<meta ...>`.
- Write `&` as `&amp;` in addresses.
- Wrap inline JavaScript in `//<![CDATA[` and `//]]>`, or `<` and `&&` make the file invalid.

If the editor refuses to save, see [the theme will not save](doc:blogger/troubleshoot/common-problems#the-theme-will-not-save).

Your edits belong to that theme. When you change themes, copy them into the new one yourself.[^4]

## Use a theme value in a script

Nothing inside a CDATA block is read as a tag,[^2] so a `data:` tag there is not replaced. Set the value in a separate script, outside CDATA, with the escaped form:[^10]

```xml
<script>
  var pageTitle = "<data:view.title.jsEscaped/>";
</script>
```

This sample was not run on a live blog. The available names are under [theme data tags](doc:blogger#theme-data-tags).

## In the body

Open **Layout**, click **Add a Gadget**[^5] and choose **HTML/JavaScript**.[^6] The code runs where the gadget sits. Use this for widgets, or if you do not want to touch the theme.

Do not use a gadget for analytics or ad tags on a theme with a separate mobile version. The gadget types shown on phones by default are Header, Blog, Profile, PageList, AdSense and Attribution. HTML/JavaScript is not on that list, which dates from 2011, so the tag can miss phone visits until you add `mobile='yes'` to that widget in the theme.[^7]

## Some pages only

Wrap the code in a `b:if` tag.[^8] This one runs on single posts:[^9]

```xml
<b:if cond='data:view.isPost'>
  <script async='async' src='https://example.com/tag.js'></script>
</b:if>
```

## Consent

Google puts a cookie notice in every blog to help meet European Union rules. Its explanation, which we read in a copy republished in January 2016, says the notice covers Google's own cookies, including Analytics and AdSense, and may not be enough if you add other tools. It also treats visiting the blog as agreement.[^11] So treat it as a notice, not as a tool that holds back the scripts you add. If you need [consent](doc:concepts/consent-and-privacy/cookie-consent) first, add a consent tool, and put its script above every other script in the head. Below them, it may not be able to hold them back.[^1]

## Check that it is live

Open the blog in a private window and search the page source for the script's address. Do it on a post as well as on the home page, and once from a phone.

Google Analytics has its own setting and needs no code: see [Google Analytics on Blogger](doc:blogger/with/google-analytics).
