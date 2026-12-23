---
title: Add scripts and tags
summary: Add scripts in the template code that prints the page head, publish the change, and keep them out of the editing view.
applies_to: WebCenter Sites 12c and 14c
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/coding-elements-templates-and-cselements.html
    quotes:
      - 'its output is cached according to the cache criteria set for the calling page'
      - "the compositional dependency between the CSElement asset and the page it is being rendered on is not automatically logged for you"
      - 'Oracle WebCenter Sites Explorer does not automatically update the cache.'
      - 'WebCenter Sites automatically includes an appropriate render:logdep statement in the stub code'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/creating-templates-and-wrappers.html
    quotes:
      - 'A layout template typically renders an entire web page'
      - '<!--inserts the standard avisports head -->'
      - 'A wrapper usually does not render any markup'
      - 'WebCenter Sites is unaware of any code which falls outside of these tags.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/website-development-mvc-framework-and-apis.html
    quotes:
      - 'Each Template and SiteEntry asset can be linked to a Controller instance.'
      - 'leaving the Template asset responsible for presentation aspects only'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/12.2.1.4/wcseb/JSP/render-callelement.html
    quotes:
      - 'No variables from the caller will be visible to the called element.'
      - 'The default value is local.'
      - '<render:callelement elementname="avisports/navbar" args="variable1,variable2"/>'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/coding-templates-context-and-presentation-editing.html
    quotes:
      - 'the web page has JavaScript which conflicts with the JavaScript injected in the page in the editing view'
      - 'allows to execute JSP code only when the JSP template is ran in editing mode'
      - 'Caching is not disabled when you are working in Web Mode / Edit View.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/introduction-developing-webcenter-sites.html
    quotes:
      - 'you publish your work (templates, elements, asset types, the site navigation, and so on) from the development system to the management system'
      - 'It renders your approved assets into static HTML files'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/understanding-page-design-and-caching.html
    quotes:
      - 'If the parameters differ from one invocation to another, a different page is cached even if the content being generated is the same.'
order: 1
---

We found no field for tracking code in Oracle's documentation. The HTML comes from template code written for your organization, so a developer adds the script there, and file names differ in every project. If you use more than one or two tags, have [Google Tag Manager](doc:google-tag-manager/setup/install) added once and manage the rest in it.

## Find the page head

Open the **layout template** of a page. A layout template normally prints the whole page, and in Oracle's sample site it calls a separate template for the `<head>`.[^2] In a project that uses the newer MVC framework, look in the Template as well. The controller linked to it holds the logic, and the Template holds the HTML.[^3]

Do not put the script in a wrapper. Wrappers run before the layout and usually print nothing.[^2]

There may be several layout templates, each with its own `<head>`. Put the script in one CSElement and call it from each, so the next change happens in one place.

## Add the script

Create the CSElement in the interface with the JSP option. The stub it generates already contains the `render:logdep` line shown here.[^1] We have not run these samples on a live installation.

```jsp
<%@ taglib prefix="cs" uri="futuretense_cs/ftcs1_0.tld" %>
<%@ taglib prefix="render" uri="futuretense_cs/render.tld" %>
<cs:ftcs>
<render:logdep cid='<%=ics.GetVar("eid")%>' c="CSElement"/>
<script async src="https://example.com/tag.js"></script>
</cs:ftcs>
```

Then call it inside `<head>` in each layout, using the element's full name:

```jsp
<render:callelement elementname="MySite/Common/TrackingScripts" />
```

Two details matter here:

- **Keep `render:logdep`.** It ties the page to the element. The system does not record that link by itself when an element is called by name,[^1] and without it a cached page does not know that your script has changed.
- **Pass variables explicitly.** The called element cannot see the caller's variables by default. List the ones it needs, for example `args="c,cid"`.[^4]

To send the page type or ID to a [data layer](doc:concepts/tracking/data-layers), print them from the layout's asset type (`c`) and asset ID (`cid`). Never print anything about the visitor into a cached page, because [the next visitor gets the same copy](doc:oracle-webcenter-sites/troubleshoot/common-problems#a-visitor-sees-someone-elses-details).

## Publish it

Make the change on the development system and publish it to management, then to delivery.[^6] If the delivery site consists of static HTML files,[^6] every page that contains the script has to be exported again.

A CSElement called this way is stored as part of the page or pagelet that calls it.[^1] If the script is missing on some pages after publishing, [the cache still holds old copies](doc:oracle-webcenter-sites/troubleshoot/common-problems#a-published-change-does-not-show). Code edited with the Sites Explorer tool is one cause: Explorer does not update the cache, so open the asset in the normal interface and save it there.[^1]

## Keep staff out of the reports

The same templates run on the management system, where editors preview pages. Set the tag manager to fire only on your public hostnames. This is safer than a check in the template, because a cached copy can carry the result of the check to a place where it is wrong.

A script can also break the in-page editor, which adds its own JavaScript to the page. Oracle's advice is to switch off the page's conflicting behavior in the editing view.[^5] The `insite:ifedit` tag runs code only in that view,[^5] so you can use it to set a flag that your script checks. Put the first line with the other tag library lines at the top of the layout. Put the second inside `<cs:ftcs>`, before the call that loads your script. We have not run this on a live installation either.

```jsp
<%@ taglib prefix="insite" uri="futuretense_cs/insite.tld" %>
<insite:ifedit><script>window.isEditing = true;</script></insite:ifedit>
```

## Check that it works

Open the public site while signed out and view the page source. Look at one page of each layout, and at both an old page and one that was just published. If only the new page has the script, the cache is the problem. If one page type never has it, that layout has its own `<head>` and still needs the call.

Adding a test parameter to the address is not a reliable way around the cache. A different parameter can mean a separate cached copy,[^7] so you may see a fresh page while visitors still get the old one. What happens depends on [how that page's parameters are configured](doc:oracle-webcenter-sites/troubleshoot/common-problems#a-page-ignores-a-parameter).
