---
title: Subdomains and other domains
summary: Hotjar's session cookies cover every subdomain of a domain, so one tracking code follows a visitor across them; they do not reach a different domain, where a new session starts.
status: proven
checked: 2026-12-22
sources:
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - 'HJ_SESSION_USER:new u({key:"_hjSessionUser_".concat(v()),supportSubdomains:!0'
      - 'HJ_SESSION:new u({key:"_hjSession_".concat(v()),supportSubdomains:!0'
      - "t.domain=(0,i.getMidLevelDomain)(n)"
      - 'SURVEY_INVITES_CLOSED:new h({key:"_hjClosedSurveyInvites"})'
      - 'POLL_DONE:new h({key:"_hjDonePolls",supportSubdomains:!0})'
      - 'localStorage:{USER_ATTRIBUTES:new l({key:"_hjUserAttributes"})}'
      - "v=function(){return window.hjSiteSettings.site_id}"
  - url: https://planet4.greenpeace.org/manage/data-analytics/hotjar/implement-hotjar/
    quotes:
      - "Each office’s siteID can be implemented in different domains."
  - url: https://documentation.consenter.eu/tools-configuration/hotjar
    quotes:
      - "it does not perform cross-website tracking"
order: 8
---

## Subdomains

Install the same site's tracking code on `www.example.com` and `shop.example.com`, and a visit that moves between them stays one session. Hotjar writes its user and session cookies to the parent domain, `.example.com`.[^1] Both subdomains then draw on the same session allowance, which may push you into [sampling](doc:hotjar/reference/limits#sampling).

The cookie names contain the site ID.[^1] If each subdomain has its own Hotjar site, sessions split at the boundary.

Two things do not cross, even with one tracking code:[^1]

- **User attributes** sit in local storage, which belongs to a single host. Call [`identify`](doc:hotjar/setup/user-attributes) on every subdomain.
- **Closed link-survey invitations** are remembered per host, so someone who dismissed one on `www` can see it again on `shop`. Completed and minimized surveys are remembered across subdomains.

## Separate domains

Hotjar does not track across websites.[^3] A visitor going from `example.com` to `example.co.uk`, or out to a hosted checkout, leaves the cookies behind. You can put the same code on both domains,[^2] but you get two unconnected sessions with different Hotjar users. If you send the same user ID on both, you can at least look for the two sessions by that ID.
