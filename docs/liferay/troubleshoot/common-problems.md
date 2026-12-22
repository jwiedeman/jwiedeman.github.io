---
title: Common problems
summary: Page views that multiply or stop after the first page, tags that ignore the cookie banner, scripts blocked by a security policy, and old free versions with known holes.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/client-extension/client-extension-service/src/main/java/com/liferay/client/extension/internal/service/taglib/BaseDynamicInclude.java
    quotes:
      - 'if (!jsonObject.has("data-senna-track")) { stringBuilder.append("data-senna-track=\"temporary\" ");'
      - "ContentSecurityPolicyNonceProviderUtil.getNonceAttribute("
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-js/frontend-js-spa-web/src/main/resources/META-INF/resources/screen/HtmlScreen.js
    quotes:
      - "scripts: 'script[data-senna-track]'"
      - "// Do not load permanent resources if already in document."
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/cookies/cookies-api/src/main/java/com/liferay/cookies/configuration/CookiesPreferenceHandlingConfiguration.java
    quotes:
      - 'deflt = "false", description = "cookie-enabled-help", name = "enabled"'
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/cookies/cookies-banner-web/src/main/resources/META-INF/resources/js/toggleThirdPartyCookies.js
    quotes:
      - "data-third-party-cookie"
      - "// Don't increase the interval past 10s"
      - "newScript.type = 'text/javascript';"
      - "const typeConsent = getCookie(type) === 'true';"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/portal-security/portal-security-content-security-policy/src/main/java/com/liferay/portal/security/content/security/policy/internal/configuration/ContentSecurityPolicyConfiguration.java
    quotes:
      - 'deflt = "false", name = "enabled"'
      - 'deflt = "true", name = "report-only"'
      - 'descriptionArguments = "[$NONCE$]"'
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-web/docroot/html/common/themes/top_js.jspf
    quotes:
      - "<%= analyticsScript %>"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-js/frontend-js-spa-web/src/main/resources/META-INF/resources/screen/EventScreen.js
    quotes:
      - "if (this.isContentSecurityPolicyMismatch()) { window.location.href = redirectPath;"
      - "when navigating between a CSP protected page and a page whose"
  - url: https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json
    quotes:
      - "Liferay Portal and Liferay DXP contain a reflected cross-site scripting vulnerability in the blogs component"
      - '"vulnerabilityName": "Liferay Portal and DXP Cross-Site Scripting Vulnerability", "dateAdded": "2026-12-16"'
      - "allows remote attackers to execute code via JSON web services"
  - url: https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2025-4576
    quotes:
      - "Liferay Portal 7.4.0 through 7.4.3.133, and Liferay DXP 2025.Q1.0 through 2025.Q1.4"
  - url: https://releases.liferay.com/releases.json
    quotes:
      - '"productVersion": "Portal 7.4.3.132 GA132"'
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-js/frontend-js-spa-web/src/main/resources/META-INF/resources/screen/Screen.js
    quotes:
      - "runScriptsInElement(surfaces[sId].activeChild);"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-js/frontend-js-spa-web/src/main/resources/META-INF/resources/app/LiferayApp.js
    quotes:
      - "this.addSurfaces(new LiferaySurface(body.id));"
  - url: https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2020-7961
    quotes:
      - "Liferay Portal prior to 7.2.1 CE GA2 allows remote attackers to execute arbitrary code"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-js/frontend-js-web/src/main/resources/META-INF/resources/liferay/util/cookie/cookie.js
    quotes:
      - "PERFORMANCE: 'CONSENT_TYPE_PERFORMANCE'"
order: 1
---

Speed and movement have their own pages: [slow loading](doc:liferay/troubleshoot/slow-loading) and [layout shift](doc:liferay/troubleshoot/layout-shift). The menu names and defaults here are those of 2026.Q3, taken from Liferay's source code.

## Page views grow with every click

The first page sends one view, the second sends two, the third three. A script is adding its listener again on each page.

Liferay runs JavaScript client extensions again after every page change, unless the extension says otherwise.[^1] Place it in the page head and add `data-senna-track: permanent` to its `scriptElementAttributes`. [Add scripts and tags](doc:liferay/setup/add-scripts#pages-change-without-a-reload) has the full example. Scripts in the page body run again on every page whatever you set,[^11][^12] so move those to the head too.

If every page after the first sends exactly two, the cause is different: two things report the same change. The built-in GA4 field [can do this](doc:liferay/with/google-analytics#page-views-can-be-counted-twice). See [duplicate events](doc:concepts/tracking/duplicate-events).

## Only the first page is counted

Liferay changes pages without a reload, and it runs a script in the page head again only if the tag has a `data-senna-track` attribute that is not `permanent`.[^2] A snippet in the theme's head or the analytics box usually has none. Make the tool listen for `endNavigate`. For a GA4 snippet, check first that [page changes based on browser history](doc:google-analytics/setup/single-page-apps) are switched on in GA4.

## Tags load before the visitor accepts cookies

Liferay's own cookie banner is off by default.[^3] Turning it on does not hold back your tags either. It releases only the elements that are marked with `data-third-party-cookie`.[^4] A normal script tag, or the Google Analytics field, runs whatever the visitor chose.[^6]

To mark a script, give it `type="text/plain"`, so the browser leaves it alone, and `data-third-party-cookie` with a consent type such as `CONSENT_TYPE_PERFORMANCE`.[^14] Liferay turns it into a normal script once the visitor accepts that type.[^4] The alternative is a consent tool that controls the tags itself. Liferay has [a slot for one](doc:liferay/setup/add-scripts#consent-tools). Marked tags do not start at once after consent: the banner checks on a timer, at intervals of up to ten seconds.[^4]

## The browser blocks a script

If the console mentions a [content security policy](doc:concepts/security/csp-violations), look for the Content Security Policy settings of the instance or site. Liferay's policy is off by default, and when you enable it, it starts in report-only mode, which logs and blocks nothing.[^5] Trouble starts when somebody clears that option.

Liferay's policy can use a nonce, a one-time code written as `[$NONCE$]`.[^5] Liferay adds it to client extensions,[^1] but prints a snippet from the analytics box exactly as pasted.[^6] Move such a snippet into a client extension.

## Some clicks reload the whole page

This can be the same policy at work. When the nonce of the new page does not match, Liferay gives up the quick page change and loads the page in full.[^7] That happens, for example, on the way between a page the policy covers and one it excludes.

## A site still runs Liferay Portal CE

The newest free CE release is 7.4 GA132.[^10] CVE-2025-4576, a flaw that lets an attacker run script in a visitor's browser, affects Portal up to 7.4.3.133,[^9] so every 7.4 CE release has it. In December 2026 the US cybersecurity agency CISA listed it as used in real attacks. Its list also holds an older and worse one, CVE-2020-7961, which runs code on the server.[^8] It affects versions before 7.2.1 GA2.[^13]

In December 2026 there is no later CE release to update to. Plan the move to [the single current product](doc:liferay#one-product-since-2026). DXP customers should compare their version with the ranges in the CVE record.
