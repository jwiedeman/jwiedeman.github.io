---
title: Install
summary: Create a project, then add its tracking code to the head of every page by hand, through Google Tag Manager, a platform integration or the npm package, and check for requests to clarity.ms/collect.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/getting-started
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-setup
  - https://learn.microsoft.com/en-us/clarity/third-party-integrations/google-tag-manager
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-csp
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-installation
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-settings
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/ip-exclusion
  - https://www.npmjs.com/package/@microsoft/clarity
order: 1
---

## 1. Create a project

1. Sign up at [clarity.microsoft.com](https://clarity.microsoft.com). Remember which sign-in provider you used: signing in later with a different one, even with the same email address, does not show your projects.
2. Select **New project**, enter a name and the website address, and select **Add new project**.
3. You are the project's Admin. The project ID is in **Settings → Overview** and in the project's URL.

Create one project per website. Projects are free and unlimited.

## 2. Add the tag

Use one method. Two copies of the tag on a page record twice.

| Method | How |
|---|---|
| By hand | **Settings → Setup → Install manually → Get tracking code**. Paste it into `<head>` on every page, ideally in a shared template |
| Google Tag Manager, linked | **Settings → Setup → Google Tag Manager → Finish setup**. Clarity asks for permission, then creates and publishes the tag in the container you choose |
| Google Tag Manager, template | In GTM, add a new tag from the Community Template Gallery called **Microsoft Clarity - Official**, enter the project ID, and fire it on **All Pages** |
| Site builder | Many builders have a Clarity field or app. The picker on this page shows the steps for each |
| npm | `npm install @microsoft/clarity`, then `Clarity.init('PROJECT_ID')` once when the app starts |

The loader looks like this. It is simplified from the one in Microsoft's npm package, `PROJECT_ID` is a placeholder, and we have not run this copy; paste the code from your project instead:

```html
<script>
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", "PROJECT_ID");
</script>
```

The first line creates a queue, so `clarity(...)` calls made before the tag loads are kept and sent later.

In the EEA, the UK and Switzerland, installing the tag is not enough to get multi-page sessions. Set up [consent](doc:microsoft-clarity/setup/consent) at the same time.

## 3. Content Security Policy

If your site sends a CSP header, allow Clarity or the browser blocks it. Microsoft's suggested rule is:

```text
default-src 'self' https://*.clarity.ms https://c.bing.com 'unsafe-inline';
```

If you list hosts one by one, Clarity spreads traffic across `www.clarity.ms`, `c.bing.com` and `a.clarity.ms` to `z.clarity.ms`.

## 4. Check it

1. Open your site, then **Recordings** or the live-users count in Clarity. Live data appears within minutes; the dashboard can take a few hours.
2. In the browser's developer tools, **Network** tab, look for POST requests to `https://www.clarity.ms/collect` as you click and scroll.
3. If your IP address is blocked in the project, the console says data from this session is not being collected. That is expected for blocked IPs.

## Settings worth checking now

- **Masking**: the default, Balanced, hides numbers, email addresses and all input. [Change it](doc:microsoft-clarity/setup/masking) before you record sensitive pages.
- **Cookies** (**Settings → Setup → Advanced settings**): on by default. Turning it off puts every visitor into the no-cookie mode described in [Cookies and consent](doc:microsoft-clarity/setup/consent).
- **Bot detection**: on by default. Bot sessions are left out of counts.
- **IP blocking**: add your office's IPv4 addresses so staff visits are not recorded. Changes take about 15 minutes.
