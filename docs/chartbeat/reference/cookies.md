---
title: Cookies
summary: Chartbeat sets only first-party cookies on your domain; _cb and _chartbeat2 identify returning visitors for 395 days, the rest last an hour or less, and most are copied to local storage.
status: proven
checked: 2026-12-22
sources:
  - url: https://static.chartbeat.com/js/chartbeat.js
    quotes:
      - 'this.k.create("_cb",c,34128E3,h);this.k.create("_chartbeat2",a.join("."),34128E3,h)'
      - 'this.k.create("_cb_svref",tc(this),1800,h)'
      - 'this.k.create("_SUPERFLY_lockout","1",600)'
      - 'this.k.update("_chartbeat4",["t="+this.Xa,"E="+this.F.ca'
      - '"w="+wb("Height")].join("&"),60,g,g,1)'
      - 'a.k.create("_chartbeat5",c.join("::"),60)'
      - 'if(!M.q("cb_optout")&&!o.pSUPERFLY)'
      - 'd.setItem(a+"_expires",e.getTime())'
      - 'N.B()&&M.create(a,b,c,this.S,this.da)'
      - '?a+"_"+qa().split(".")[0]:a'
      - 'Invalid cookieDomain (must be set to current domain or root domain), defaulting to root domain.'
      - 'M.q=function(a,b){var c=o._sf_async_config;if(bc(c))return""'
      - 'f.setTime(q()+c*1E3)'
  - url: https://static.chartbeat.com/js/chartbeat_mab.js
    quotes:
      - 'a.J.create("tests",ga(da(b)),3600)'
      - 'this.J=new M("_t_"'
      - 'K.create("_chartbeat6",a.join("::"),60'
  - url: https://static.chartbeat.com/js/chartbeat_video.js
    quotes:
      - 'this.fd="_v_"'
      - 'this.B.create("_chartbeat3",this.Sa,34128E3)'
      - 'this.B.update("_cb_cp",this.Fa,60'
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/alternative-integrations-web
    quotes:
      - "Chartbeat does not set third-party cookies."
      - "we do not do browser fingerprinting or collect device IDs"
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/configuration-variables
    quotes:
      - "when you want visitor cookies to be assigned to the subdomain and not the root domain"
      - "it cannot be set to sub1.mysite.com"
  - url: https://static.chartbeat.com/opt-out.html
    quotes:
      - "You are opted out of Chartbeat tracking in this browser."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - "The value must be the domain of the server that sends the Set-Cookie response header, or a parent domain of that server's domain."
---

Names and lifetimes below were read from Chartbeat's live scripts on 22 December 2026. The purposes are our reading of the code. Chartbeat's own [cookie list](https://help.chartbeat.com/hc/en-us/articles/360044659014-Chartbeat-Cookies) blocks automated reading, so compare the two before you publish a cookie notice.

| Cookie | Lasts | Purpose |
|---|---|---|
| `_cb` | 395 days | Visitor ID[^1] |
| `_chartbeat2` | 395 days | Visit times and which of the last 16 days had a visit, for new, returning and loyal counts[^1] |
| `_cb_svref` | 30 minutes, renewed on each page | Where the visit came from[^1] |
| `_chartbeat4` | 1 minute | Engagement data from the page just left[^1] |
| `_chartbeat5` | 1 minute | Links just clicked[^1] |
| `_SUPERFLY_lockout` | 10 minutes | Stops pings after repeated failures[^1] |
| `_t_tests` | 1 hour | Keeps a reader on the same headline or image variant[^2] |
| `_chartbeat6` | 1 minute | Clicks on tested headlines and images[^2] |
| `_v__chartbeat3` | 395 days | Visitor ID for video[^3] |
| `_v__cb_cp` | 1 minute | Video session just ended[^3] |

The `_t_` cookies come from headline testing, `_chartbeat6` with them, and the `_v_` cookies from `chartbeat_video.js`. A site that uses neither does not get them. Chartbeat sets no third-party cookies and says it does no browser fingerprinting.[^4]

## Local storage

Where the browser allows it, the tracker writes these values to local storage as well as to cookies, each with a second entry ending in `_expires`.[^1] Clearing cookies alone therefore does not remove them, and a cookie notice should mention both. [Cookieless mode](doc:chartbeat/setup/consent) turns off both.

## Which domain they belong to

Cookies go on the root domain, so a reader is one visitor across your subdomains. Set `cookieDomain` to keep them on one subdomain,[^5] for example when subdomains are separate brands. The value must be the current host or the root domain; for anything else the script warns in the console and uses the root. With a subdomain set, the names change too: on `news.example.com`, `_cb` becomes `_cb_news`.[^1] Add those names to your consent tool. [Conversion tracking](doc:chartbeat/setup/track-events) does not work with this setting.

## The opt-out cookie

Before it starts, `chartbeat.js` looks for a cookie called `cb_optout` on your site and does not start tracking if it finds one.[^1] Chartbeat's public [opt-out page](https://static.chartbeat.com/opt-out.html) says "in this browser",[^6] but it lives on `static.chartbeat.com`, and a host can set cookies only for itself and its parent domains.[^7] It cannot put one on `example.com`.

To offer a working opt-out, set `cb_optout=1` on your own root domain, or do not load the script. Do not combine it with `noCookies`: in that mode the script skips reading cookies, so it does not see the opt-out. With `cookieDomain` set, the opt-out needs the same suffix as the other cookies, such as `cb_optout_news`.[^1] We read this in the code and have not tested it on a live site.
