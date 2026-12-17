---
title: "Server-side tagging"
summary: "What a server container does, when it is worth running one, what it costs, and how to set it up on Cloud Run or elsewhere."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events
  - https://developers.google.com/tag-platform/tag-manager/server-side/consent-mode
  - https://developers.google.com/tag-platform/tag-manager/server-side/intro
  - https://developers.google.com/tag-platform/tag-manager/server-side/cloud-run-setup-guide
  - https://developers.google.com/tag-platform/tag-manager/server-side/manual-setup-guide
  - https://developers.google.com/tag-platform/tag-manager/server-side/app-engine-setup
  - https://developers.google.com/tag-platform/tag-manager/server-side/custom-domain
  - https://developers.google.com/tag-platform/tag-manager/server-side/send-data
  - https://developers.google.com/tag-platform/tag-manager/server-side/dependency-serving
  - https://developers.google.com/tag-platform/tag-manager/server-side/release-notes
  - https://support.google.com/tagmanager/answer/13387731
  - https://webkit.org/tracking-prevention/
order: 10
---

Normally each tag in the browser sends data straight to its vendor. With server-side tagging the browser sends one stream to a server you run, and a **server container** there decides what goes to whom. You still need a web container or Google tag on the site to collect the data.

## Is it worth it?

| Reason | What you really get |
|---|---|
| Control what vendors see | Yes. You can remove IP addresses, emails and URLs before anything leaves your server |
| Keep secrets out of the browser | API keys and profit margins can be added on the server |
| Less script on the page | Only if you then *remove* the vendors' browser tags. If they stay, the browser does the same work plus one more request |
| Longer-lived cookies | Yes for cookies set by your server on your own domain, with the Safari limit below |
| Get past ad blockers | Unconfirmed. Google's guides do not promise it |
| Avoid asking for consent | No. Google requires consent mode to be set up in the web container and passed on |

Skip it if you run only GA4 and one or two ad pixels, or if nobody can look after a server. It adds a bill, an update duty and a second place where tracking can break. Server tags have no access to the page, so session recording, chat and heatmaps still need a browser script.

If you only want Google's scripts to load from your own domain, the [Google tag gateway](doc:google-tag-manager/setup/google-tag-gateway) is simpler.

## Cost

The container is free. You pay for hosting.

| Hosting | Google's figure |
|---|---|
| Cloud Run (recommended) | About $45 a month per server; at least 2 recommended, so about $90 |
| App Engine | About $40 a month per server; at least 3 recommended, so about $120 |
| Any host that runs Docker | The host's price |

These are US dollar figures from Google's guides, for small servers that are always on. Google expects 2 to 10 Cloud Run servers to handle 35 to 350 requests per second. Logs are extra: above about a million requests a month, Google recommends turning off request logging, because the log charges can be significant. Set a billing alert on the first day.

## Set it up on Cloud Run

1. In GTM, create a container of type **Server**.
2. Choose automatic provisioning. You need a Google Cloud billing account.
3. Give it your own address. See below.
4. Add that address under [[fact:google-tag-manager#container_settings_path]] → **Add URL**.
5. Open `https://your-address/healthy`. It should say `ok`.
6. For production, set at least 2 instances and keep CPU always allocated (Cloud Run → your service → **Edit & Deploy New Revision**).

On another host, run the Docker image `gcr.io/cloud-tagging-10302018/gtm-cloud-image:stable` twice: exactly one preview server with `RUN_AS_PREVIEW_SERVER=true`, and one or more tagging servers with `PREVIEW_SERVER_URL`. Both need `CONTAINER_CONFIG`, which GTM shows when you choose manual provisioning.

## Use your own address

| Address | Cookies set by the server |
|---|---|
| `www.example.com/metrics` (same origin, recommended) | Full benefit. Needs a CDN or load balancer to forward the path |
| `sgtm.example.com` (subdomain) | Full benefit in most browsers. Needs DNS only |
| The host's own domain, such as `run.app` | None. Testing only |

**Safari** limits cookies to 7 days when the subdomain points to someone else through a CNAME record, or sits on an IP address it judges to be a third party's. WebKit does not say exactly how it judges the address, so a subdomain on a cloud host may be affected. Test the cookie lifetime in Safari, or serve from the same origin as the site.

## Send data to it

In the Google tag or Google Analytics destination tag, add the configuration parameter `server_container_url` with your address. All GA4 events now go to the server.

The GA4 client in the server container receives them, but **nothing goes on to Google Analytics until you add a GA4 tag** there with a trigger. Publish the server side first, or events sent in between go nowhere.

Then read [server containers](doc:google-tag-manager/use/server-containers) for clients, triggers, transformations and preview.

## Keep it running

- Deploy a new revision to update the server image. Google releases one about monthly with security fixes, and asks you to update at least for each major version. Publishing the container does not update the server.
- Watch request counts and errors in your cloud console. Google warns of data loss if the server has an outage and describes no fallback to its own servers.
- If you send the same conversion from browser and server, give both the same event ID where the vendor supports it. Meta, for example, uses `event_id` to drop the second copy.
