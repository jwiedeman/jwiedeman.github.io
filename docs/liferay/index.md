---
title: Liferay DXP
summary: Liferay DXP is a Java platform for customer portals, intranets and websites.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/liferay/liferay-portal/blob/08e0d1d23a0489d892c30b451742fc8c3b2ccea4/README.md
    quotes:
      - "Liferay's Java-based digital experience platform"
      - "Liferay Portal and Liferay DXP are now a single product."
      - "Recommended for evaluation and most nonproduction use. Includes clustering up to three nodes."
      - "Adds enterprise features (multifactor authentication, SAML, advanced analytics, production-scale clustering), certified releases, and Liferay Support."
      - "If you previously ran Liferay Portal CE, the recommended upgrade path is"
  - url: https://releases.liferay.com/releases.json
    quotes:
      - '"productVersion": "DXP 2026.Q4.4"'
      - '"productVersion": "DXP 2026.Q1.16 LTS"'
      - '"productVersion": "Portal 7.4.3.132 GA132"'
  - url: https://endoflife.ai/liferay-dxp
    quotes:
      - "every Q1 release is a Long Term Support release with a three year Premium Support Phase followed by a two year Limited Support Phase"
      - "the other quarterly releases get one year of Premium Support and no Limited phase"
      - "Since 2023 Liferay ships a quarterly release"
      - "Limited Support covers critical security vulnerabilities and essential updates."
  - url: https://www.xtivia.com/blog/liferay-2026-q1-lts/
    quotes:
      - "Maintenance mode means a feature will continue to work for now, but won't receive further development"
      - "Liferay Web Content is moving to maintenance mode, with the new Liferay CMS as the recommended replacement."
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-web/docroot/html/common/themes/top_js.jspf
    quotes:
      - "function gtag(){dataLayer.push(arguments);}"
      - "<%= analyticsScript %>"
  - url: https://www.liferay.com/
    quotes:
      - "Build Portals & Intranets"
      - "Enterprise Websites"
---

Liferay is a Java platform[^1] for portals, intranets and websites.[^6] Its strength is sites where people log in and see different things according to their role: customers, partners, employees. It suits organizations with Java developers. For an ordinary marketing site it is more than you need.

## One product since 2026

Older guides describe two products: a free Liferay Portal CE and a paid Liferay DXP. They are now one. You run it in one of three ways:[^1]

| Option | What it is for |
|---|---|
| Free Tier license | Evaluation and most nonproduction use, with up to three clustered servers |
| Enterprise subscription | Production, with support, multifactor authentication and SAML sign-in |
| Building from the source code | Unreleased fixes and changes of your own |

Liferay tells former CE users to move to the Free Tier.[^1] The newest CE release is still 7.4 GA132.[^2] A site that still runs it has [known holes that attackers use](doc:liferay/troubleshoot/common-problems#a-site-still-runs-liferay-portal-ce).

## Which version do you have?

Versions are named by year and quarter, such as 2026.Q1. In December 2026 the newest is 2026.Q4, and 2026.Q1 is the current long-term one.[^2] According to endoflife.ai, a third-party tracker, a Q1 release gets three years of Premium Support and two of Limited Support, which covers critical security holes and essential updates. The other quarters get one year of Premium Support.[^3]

The version decides which menus you see, so find it before you follow a guide.

XTIVIA, a Liferay partner, reports that 2026.Q1 put Web Content into maintenance mode: it keeps working but gets no new features, and a new Liferay CMS is meant to replace it.[^4] Ask about this before you plan a large content project.

## Tracking on Liferay

Liferay has a field for a Google Analytics 4 ID and can print other tags for you.[^5] What catches people out is that it changes pages without a full reload. Start with [Add scripts and tags](doc:liferay/setup/add-scripts), then [Google Analytics](doc:liferay/with/google-analytics).
