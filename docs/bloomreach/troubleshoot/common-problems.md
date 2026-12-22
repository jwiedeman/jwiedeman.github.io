---
title: Common problems
summary: "Fixes for faults particular to brXM: templates that break after an upgrade, blank channels in the Experience manager, missing components, and changes that do not show."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.content.bloomreach.com/about/upgrade-guides/minor-version-upgrades/v14/upgrade-14.5-to-14.6
    quotes:
      - 'In version 14.6.3, the deprecated method HstRequestContext#isCmsRequest was removed.'
  - url: https://docs.content.bloomreach.com/build/experience-pages-channels/channel-manager-troubleshooting
    quotes:
      - 'Bloomreach Content requires X-Frame-Options: SAMEORIGIN.'
      - 'This issue can occur if HTTP HEAD requests are blocked by your network infrastructure'
      - 'A 409 (conflict) error in a clustered environment usually indicates an incorrect load balancer configuration.'
      - 'Update your server configuration to allow PUT and DELETE requests.'
      - 'your web application or server may be configured to strip HTML comments'
      - 'The CMS host you use to access the CMS is not configured under /hst:platform.'
      - 'The current CMS user does not have permission to view any channel.'
      - 'Another user has modified the channel settings but has not published the changes.'
  - url: https://docs.content.bloomreach.com/about/for-architects/additional-architecture-reference/brxm-load-balancing-requirements
    quotes:
      - 'Use a separate affinity cookie. Do not reuse application session cookies.'
      - 'If the cookie path is set to a subpath (for example, /cms), the Experience manager app will not function correctly.'
      - 'server affinity is required only for preview mode'
      - 'The load balancer must consider both the SERVERID cookie and the Server-Id header when routing requests.'
  - url: https://docs.content.bloomreach.com/build/component-development/asynchronous-hst-components-and-containers
    quotes:
      - 'If the AsyncPage.load(); script appears in the <head>, asynchronous Ajax calls will not work.'
      - 'ensure that the base page template uses categoryExcludes="scripts" in the <head> and categoryIncludes="scripts" at the bottom of the page'
  - url: https://docs.content.bloomreach.com/build/web-files-links-urls/web-files-troubleshooting
    quotes:
      - 'The default maximum Web File size is 256 KB.'
      - 'By default, only specific file patterns are included.'
      - 'Update the anti-caching alias at /webfiles/site/webfiles:anticache with a new timestamp value'
  - url: https://docs.content.bloomreach.com/build/web-files-links-urls/web-files-configuration
    quotes:
      - 'To include additional file types, add patterns using a YAML source'
      - '/hippo:configuration/hippo:modules/webfiles/hippo:moduleconfig/includedFiles'
  - url: https://docs.content.bloomreach.com/getting-started/build-a-website-tutorial/troubleshooting
    quotes:
      - 'Unpublished changes will not appear on the live site.'
      - 'ensure that you published the channel'
  - url: https://docs.content.bloomreach.com/about/for-architects/delivery-framework/hst-page-caching
    quotes:
      - 'set a lower timeToLiveSeconds (for example, 300 seconds) and set clearOnContentChange=false'
      - 'this can result in different cluster nodes serving different versions of a page for a short time'
  - url: https://docs.content.bloomreach.com/frontend/spa-integration/troubleshooting
    quotes:
      - 'If the SPA omits the server-id parameter, the SDK does not include the Server-id header, and requests are distributed round-robin.'
      - 'Always include the full requested path, including all parameters, in the request.path property'
      - 'Use only the cmsBaseUrl parameter in SPA configuration (required as of brXM 14.2).'
      - 'these options are mutually exclusive'
      - 'If the SPA loads components asynchronously, call the .sync() function after the page loads.'
      - 'configuring allowed hosts in the hst:allowedorigins property'
  - url: https://docs.content.bloomreach.com/frontend/page-model-api/configuration
    quotes:
      - 'If you define the Access-Control-Allow-Origin response header in the @hst:responseheaders property, the @hst:allowedorigins property is ignored.'
  - url: https://docs.content.bloomreach.com/about/upgrade-guides/v15-v16/adjust-for-removed-deprecations
    quotes:
      - 'The GoogleAnalytics module, deprecated since brXM 15.3, has been removed in brXM 16.'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/services-webfiles/src/main/resources/hcm-config/webfiles-service-module.yaml
    quotes:
      - '''*.jpg'', ''*.js'', ''*.json'', ''*.map'', ''*.otf'', ''*.png'', ''*.svg'', ''*.ttf'', ''*.woff'', ''*.xml'', ''*.properties'', ''*.txt'', ''*.woff2'']'
order: 1
---

Speed and movement have their own pages: [slow loading](doc:bloomreach/troubleshoot/slow-loading) and [layout shift](doc:bloomreach/troubleshoot/layout-shift). For missing rights, see [how access works](doc:bloomreach/admin/access-overview#when-somebody-lacks-a-right-they-should-have).

## Pages fail after an upgrade

If the site log complains about `cmsRequest`, a template uses a check that was removed in version 14.6.3.[^1] It is common in analytics snippets. [Replace the old check](doc:bloomreach/setup/add-scripts#replace-the-old-cmsrequest-check).

If it complains about `ga` tags after moving to 16, the [Google Analytics module](doc:bloomreach/with/google-analytics) is gone.[^11]

## The Experience manager misbehaves

| What you see | Likely cause and fix[^2] |
|---|---|
| A channel opens blank | A security header. The site must send `X-Frame-Options: SAMEORIGIN`, and Spring Security sends `DENY` unless told otherwise. Blocked `HEAD` requests do the same |
| Error 409 in the Network panel | The load balancer sends one person to different servers |
| No borders around components | Something strips HTML comments, which the editor reads to find components. Keep them for CMS requests |
| Edits or deletions do not stick | A firewall or proxy blocks `PUT` and `DELETE` |
| No channels listed | The host you use is not set up under `/hst:platform`, or your account may not see any channel |
| Channel settings are read-only | A colleague changed them and has not published yet |

For the 409 error, give the load balancer a cookie of its own to keep each person on one server, not the application's session cookie. Its path must not be limited to `/cms`.[^3]

## An asynchronous component does not appear

View the page source and look for `AsyncPage.load()`. If it is in the `<head>`, it runs too early and nothing loads.[^4] The base template must hold scripts back until the end of the body:[^4]

```html
<head>
  <@hst.headContributions categoryExcludes="htmlBodyEnd, scripts" xhtml=true/>
</head>
<body>
  ...
  <@hst.headContributions categoryIncludes="htmlBodyEnd, scripts" xhtml=true/>
</body>
```

If the script is missing altogether, the second line probably is too.

## A change does not show on the live site

- **Text or a picture.** The document has to be published. A change to the page's layout is separate: publish the channel as well.[^7]
- **It shows for some visitors only.** The page cache may be set to keep old pages for a few minutes (`pageCache.clearOnContentChange = false`). Servers in a cluster then disagree for a while.[^8]
- **A stylesheet or script you uploaded in the Console.** Its address has not changed, so browsers keep the old copy. Put a new timestamp in `webfiles:anticache` on `/webfiles/site`.[^5]
- **A new file in the web files folder never arrives.** By default, files over 256 KB and unlisted types are left out.[^5] In version 16.1.1 the list has `*.png`, `*.jpg` and `*.woff2`, but not `*.webp` or `*.avif`.[^12] A developer can add types to `includedFiles`.[^6]

## A separate front end works, but its preview does not

- **It works only some of the time, with a CORS error, 401 or 500.** On several servers, preview must stay on the one that holds the editor's session. The CMS adds `server-id` to the preview address for this. Pass the full path with all its parameters to the SDK as `request.path`, or it is lost.[^9] The load balancer must also route on the `Server-Id` header that the SDK sends. The live site does not need this.[^3]
- **CORS errors every time.** Add the front end's address to `hst:allowedorigins`.[^9] That setting is ignored if `hst:responseheaders` already contains `Access-Control-Allow-Origin`.[^10]
- **The toolbar is missing.** From version 14.2, give the SDK `cmsBaseUrl` and remove the old `options` block; the two exclude each other. If components load late, call `.sync()` afterwards.[^9]
