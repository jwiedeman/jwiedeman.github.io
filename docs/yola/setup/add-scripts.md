---
title: Add scripts and tags
summary: Use Custom Code for site-wide scripts in Sitebuilder+. In Classic, add an HTML widget to each page that needs the script.
status: proven
checked: 2026-12-30
sources:
  - url: https://helpcenter.yola.com/hc/en-us/articles/21532055568028-Adding-custom-code-to-your-site
    quotes:
      - "we cannot guarantee long-term compatibility"
      - "In the Website settings for the whole website"
      - "Click Settings in the sidebar."
      - "Open the Custom Code tab."
      - "Click Add code in the desired section"
      - "Inside <head> After <body> Before </body>"
      - "Enter a Name to identify the snippet."
      - "Paste your HTML, CSS, or JavaScript code."
      - "Website & Editor – runs on the live site and inside the editor."
      - "Website only – runs only on the published site."
      - "Click Submit to save."
      - "On the Topbar, click Pages"
      - "Select the page and click its Settings icon."
      - "click Publish for it to run on the live page"
      - "an Html embed block or an HTML widget in the Custom block"
  - url: https://helpcenter-classic.yola.com/hc/en-us/articles/21581659227548-Adding-HTML
    quotes:
      - "Go to Widgets."
      - "Select Popular from the drop-down menu."
      - "Drag and drop an HTML widget onto the page."
      - "write or paste your code"
      - "When you are done, click Save."
  - url: https://helpcenter.yola.com/hc/en-us/articles/23537003551260-Rendering-custom-HTML-in-the-editor
    quotes:
      - "Rendering custom code banner appears at the bottom of the editor"
      - "click Pause. The editor will switch back to showing code instead of running it"
  - url: https://www.yola.com/pricing
    quotes:
      - "Remove Yola Ads Custom code editing 1.2 million Premium icons"
      - "Remove Yola Ads 3500 premium icons"
      - "JavaScript and CSS customization"
order: 1
---

## Sitebuilder+

Yola lists custom code editing for Business and Business Elite, not for Personal or Free.[^4] If you only need analytics, [connect GA4 without custom code](doc:yola/with/google-analytics).

For a tag that should run on every published page, use the website settings.[^1]

1. Open the main menu and choose [[fact:yola#custom_code_path]].
2. Select **Add code** in the position the vendor specifies. The choices are **Inside `<head>`**, **After `<body>`** and **Before `</body>`**.
3. Give the snippet a name and paste the vendor's code.
4. Set **Rendering** to **Website only**. The **Website & Editor** option also runs the script while you edit, which can send test activity to your analytics.
5. Click **Submit** and publish.

### One page

Open **Pages**, select the page's **Settings** icon and open **Custom Code**.[^1] Check for a site-wide copy before adding a second instance.

### Inside the page

For a visible element, place an **HTML embed** block or an **HTML widget** in a Custom block.[^1] If the running code interferes with editing, select **Pause** in the **Rendering custom code** banner at the bottom to see the code again.[^3]

## Sitebuilder Classic

Open **Widgets → Popular**, drag an **HTML** widget onto the page, paste the code and click **Save**.[^2] Repeat for each page that needs the script. If you use the separate mobile site, [check the widget's mobile setting](doc:yola/troubleshoot/common-problems#a-snippet-works-on-desktop-but-not-on-phones).

## Check that it works

Open the live site in a private window. In the browser's Network panel, filter by the vendor's hostname and reload. For a page-specific tag, compare the target page with a second page where the tag should be absent. Yola does not guarantee that third-party code will keep working after platform updates,[^1] so repeat the check from time to time.
