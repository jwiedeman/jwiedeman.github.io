---
title: Install
summary: Create a project, then add its tracking code to the head of every page by hand, through Google Tag Manager, a platform integration or the npm package, and check for collect requests to clarity.ms.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/getting-started
    quotes:
      - "Go to https://clarity.microsoft.com/ and select Sign up."
      - "Enter the Name and Website details. Select Add new project once done."
      - "you'll be the Admin with permissions to manage the project settings"
      - "You can also find the Project ID here."
      - "You can add an unlimited number of projects for each domain or website."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-settings
    quotes:
      - "Even with the right email, using a different authenticator doesn't allow you to sign in successfully."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-setup
    quotes:
      - "To manually install, select Get tracking code."
      - "Copy the code and paste it into the <head> section of your website or web app."
      - "You can install Clarity tracking code on third-party platforms like Shopify, SquareSpace, Wix, WordPress, and more."
      - "See POST requests to https://www.clarity.ms/collect while interacting with your site."
      - "you can view real time data with the number of current live users"
      - "By default, Clarity masks all sensitive content on your site."
      - "If this setting is turned off, you need to pass the consent."
      - "By default, Clarity detects bot traffic and excludes it from total session count and analytics."
  - url: https://learn.microsoft.com/en-us/clarity/third-party-integrations/google-tag-manager
    quotes:
      - "select Setup -> Google Tag Manager -> Finish setup"
      - "Select Create and publish."
      - "search for Clarity, and choose the option for Microsoft Clarity - Official"
      - "On the Choose a trigger panel, select All pages."
      - "You can find the ID in the project URL in your browser's address bar."
      - "Go to Settings -> Setup -> Installation methods -> Install manually -> Get tracking code."
  - url: https://unpkg.com/@microsoft/clarity@1.0.2/README.md
    quotes:
      - "npm install @microsoft/clarity"
      - "import Clarity from '@microsoft/clarity';"
      - "Clarity.init(projectId);"
  - url: https://unpkg.com/@microsoft/clarity@1.0.2/src/utils.js
    quotes:
      - "(c[a].q = c[a].q || []).push(arguments);"
      - 't.src = "https://www.clarity.ms/tag/" + i + "?ref=npm";'
  - url: https://www.clarity.ms/tag/3t0wlogvdz
    quotes:
      - 'if(a[c].v||a[c].t)return a[c]("event",c,"dup."+i.projectId)'
      - 't.src="https://scripts.clarity.ms/'
      - '.clarity.ms/collect"'
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-csp
    quotes:
      - "default-src 'self' https://*.clarity.ms https://c.bing.com 'unsafe-inline';"
      - "you can add https://www.clarity.ms, https://c.bing.com, and https:/[a-z].clarity.ms"
      - "Otherwise, browsers will block Clarity resources"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/default-src
    quotes:
      - "serves as a fallback for the other CSP fetch directives"
      - "For each of the following directives that are absent, the user agent looks for the default-src directive"
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "It takes a few hours to view data in the dashboard."
      - "It's recommended to use one Clarity project per website domain."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/ip-exclusion
    quotes:
      - "Data from this session isn't being collected by Microsoft Clarity due to your configured project settings."
      - "Go to Settings > IP blocking, and select Block IP address."
      - "Clarity only supports IPv4 addresses."
      - "we couldn't block IP addresses if the user has both IPv4 and IPv6"
      - "Wait about 15 minutes for the changes to come into effect."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-without-cookie-consent
    quotes:
      - "Each pageview creates a new session."
order: 1
---

## 1. Create a project

1. Sign up at [clarity.microsoft.com](https://clarity.microsoft.com).[^1] Remember which sign-in provider you used: a different one does not get you back in, even with the same email address.[^2]
2. Select **New project**, enter a name and the website address, and select **Add new project**.[^1]
3. You are the project's Admin. The project ID is in **Settings → Overview**[^1] and in the project's URL.[^4]

Create one project per website.[^10] Projects are unlimited.[^1]

## 2. Add the tag

Use one of these methods:

| Method | How |
|---|---|
| By hand[^4] | **Settings → Setup → Installation methods → Install manually → Get tracking code**. Paste it into `<head>` on every page, ideally in a shared template |
| Google Tag Manager, linked[^4] | **Settings → Setup → Google Tag Manager → Finish setup**. Allow Clarity to publish, choose the account and container, and select **Create and publish** |
| Google Tag Manager, template[^4] | In GTM, add a new tag from the Community Template Gallery called **Microsoft Clarity - Official**, enter the project ID, and fire it on **All Pages** |
| Site builder[^3] | Shopify, Squarespace, Wix, WordPress and others are supported. The picker on this page shows the steps |
| npm[^5] | `npm install @microsoft/clarity`, then `import Clarity from '@microsoft/clarity'` and call `Clarity.init('PROJECT_ID')` once when the app starts |

The loader looks like this. It is simplified from the one in Microsoft's npm package,[^6] `PROJECT_ID` is a placeholder, and we have not run this copy. Paste the code from your project instead:

```html
<script>
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", "PROJECT_ID");
</script>
```

The first line creates a queue, so `clarity(...)` calls made before the library loads are kept.

**Two tags on one page do not record twice.** The script Clarity serves checks whether it is already running. If it is, the second copy logs a `dup.` event with its project ID and stops.[^7] So if a plugin and a pasted snippet carry different project IDs, whichever loads first gets the data and the other project stays empty.

In the EEA, the UK and Switzerland, the tag alone gives you one session per page view.[^12] Set up [consent](doc:microsoft-clarity/setup/consent) at the same time.

## 3. Content Security Policy

If your site sends a CSP header, allow Clarity or the browser blocks it. Microsoft's suggested rule is:[^8]

```text
default-src 'self' https://*.clarity.ms https://c.bing.com 'unsafe-inline';
```

Two things can still go wrong:

- `default-src` is only a fallback.[^9] If your policy already has `script-src`, `connect-src` or `img-src`, add the hosts to those too.
- Microsoft also gives a host-by-host list: `www.clarity.ms`, `c.bing.com`, and `a.clarity.ms` to `z.clarity.ms`.[^8] When we checked in December 2026, the tag loaded its main script from `scripts.clarity.ms`,[^7] which that list leaves out. Use the wildcard.

[CSP violations](doc:concepts/security/csp-violations) explains how to read the errors.

## 4. Check it

1. Open your site, then look for the live-users count in Clarity, which appears as soon as the tag works.[^3] The dashboard takes a few hours.[^10]
2. In the browser's developer tools, **Network** tab, look for POST requests ending in `/collect` as you click and scroll. Microsoft's guide shows them going to `www.clarity.ms`;[^3] the current tag uses lettered hosts such as `o.clarity.ms`.[^7]
3. If your IP address is blocked in the project, the console says data from this session is not being collected.[^11]

## Settings worth checking now

- **Masking.** On by default for content Clarity considers sensitive.[^3] [Check what it hides](doc:microsoft-clarity/setup/masking) before you record account or checkout pages.
- **Cookies** (**Settings → Setup**, advanced settings). If you turn this off, sessions span several pages only when you [pass consent](doc:microsoft-clarity/setup/consent).[^3]
- **Bot detection.** On by default. Bot sessions are left out of the counts.[^3]
- **IP blocking** (**Settings → IP blocking**). Add your office's addresses so staff visits are not recorded. Only IPv4 works, Microsoft says it cannot reliably block a visitor who has both IPv4 and IPv6, and changes take about 15 minutes.[^11]
