---
title: "Server-side tagging"
summary: "What a server container does, when it is worth running one, what it costs, and how to set it up on Cloud Run or elsewhere."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/intro
    quotes:
      - "a server container doesn't run in the user's browser or on their phone. Instead, it runs on a server that you control"
      - "You have full control over how that data is shaped, and where it is routed from the server."
      - "create a Google Analytics tag and its configuration will be pulled automatically from the events coming out of the client"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/consent-mode
    quotes:
      - "Because of this architecture, you only need to set up consent mode in the web container."
  - url: https://www.simoahava.com/analytics/server-side-tagging-google-tag-manager/
    quotes:
      - "so tightly coupled with client-side interactions that it is unlikely you can ever run HotJar without having to download their JavaScript"
      - "The custom domain should be mapped using A/AAAA DNS records rather than a CNAME alias."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/cloud-run-setup-guide?provisioning=automatic
    quotes:
      - "In Container Settings, name your new container and select Server."
      - "Click Automatically provision tagging server."
      - "deploys a tagging server onto Cloud Run with a testing configuration"
      - "the Google Cloud region is always us-central1"
      - "You can run the automatic provisioning workflow only once."
      - "each server costs approximately $45 /month (USD)"
      - "We recommend running a minimum of 2 instances to reduce the risk of data loss in case of a server outage."
      - "We expect that autoscaling 2-10 servers will handle 35-350 requests per second"
      - "those log messages may incur significant logging charges"
      - "Click Add URL and paste your server URL."
      - "you should see the text ok on the page"
      - "We recommend at least updating your tagging server for each major version release"
      - "To update your tagging server, deploy a new revision"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/app-engine-setup
    quotes:
      - "The recommended deployment option is Cloud Run."
      - "each server costs approximately $40 / month (USD)"
      - "We recommend running a minimum of 3 servers"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/manual-setup-guide
    quotes:
      - "You must deploy exactly 1 preview server."
      - "RUN_AS_PREVIEW_SERVER - Set this to true to provision the server as a preview server."
      - "Click on Manually provision tagging server to find the Container Config value."
      - "PREVIEW_SERVER_URL - The HTTPS URL for the preview server."
      - "Your load balancer or CDN must have a timeout longer than 20 seconds"
      - "any published updates to your server container will still be applied without a restart"
      - "at most 1 vCPU"
      - "Make sure to restart the servers periodically to ensure your servers have the latest code updates for SST."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/custom-domain
    quotes:
      - "Same origin (best practice)"
      - "Configure a CDN or load balancer to forward requests."
      - "None. Can only set Javascript cookies."
      - "Full access to security and durability benefits."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/custom-domain?option=same-origin
    quotes:
      - "The path must not contain /gtm."
      - "Failure to route /_/* will break core functionality."
      - "all server container URLs must share the same path"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP detects third-party CNAME cloaking and third-party IP address cloaking requests and caps the expiry of any cookies set in the HTTP response to 7 days."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/send-data?option=GTM
    quotes:
      - "Name: server_container_url"
      - "add your server container URL"
      - "The Google Analytics client is pre-installed on your server-side container by default."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/release-notes
    quotes:
      - "4.10.0 (December 14, 2026)"
      - "4.9.0 (December 9, 2026)"
      - "4.2.0 (February 2, 2026)"
      - "Updated base image version for security updates."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events
    quotes:
      - "is an identifier that can uniquely distinguish between similar events"
      - "We determine if events are identical based on their **ID** and **name**."
order: 10
---

Normally each tag in the browser sends data straight to its vendor. With server-side tagging the browser sends one stream to a server you run, and a **server container** there decides what goes to whom.[^1] You still need a web container or Google tag on the site to collect the data.

## Is it worth it?

| Reason | What you really get |
|---|---|
| Control what vendors see | Yes. You can remove IP addresses, emails and URLs before anything leaves your server.[^1] It does not happen by itself: see [what tags see](doc:google-tag-manager/use/server-containers#transformations) |
| Keep secrets out of the browser | API keys and profit margins can be added on the server |
| Less script on the page | Only if you then *remove* the vendors' browser tags. If they stay, the browser does the same work plus one more request |
| Longer-lived cookies | Yes for cookies set by your server on your own domain, with the Safari limit below |
| Get past ad blockers | Unconfirmed. Google's guides do not promise it |
| Avoid asking for consent | No. The visitor's choice is collected in the web container and passed on to the server[^2] |

Skip it if you run only GA4 and one or two ad pixels, or if nobody can look after a server. It adds a bill, an update duty and a second place where tracking can break. Server tags have no access to the page, so tools that record what visitors do on it, such as Hotjar, still need a browser script.[^3]

If you only want Google's scripts to load from your own domain, the [Google tag gateway](doc:google-tag-manager/setup/google-tag-gateway) is simpler.

## Cost

What you pay for is the hosting.

| Hosting | Google's figure |
|---|---|
| Cloud Run (recommended) | About $45 a month per server; at least 2 recommended, so about $90[^4] |
| App Engine | About $40 a month per server; at least 3 recommended, so about $120[^5] |
| Any host that runs Docker | The host's price |

These are US dollar figures for small servers that are always on. Google expects 2 to 10 Cloud Run servers to handle 35 to 350 requests per second. Logs are extra: above about a million requests a month, Google recommends turning off request logging, because the log charges can be significant.[^4] Set a billing alert on the first day.

## Set it up on Cloud Run

1. In GTM, create a container of type **Server**.
2. Click **Automatically provision tagging server** and choose a Google Cloud billing account.[^4]
3. Give the server your own address. See below.
4. Add that address under [[fact:google-tag-manager#container_settings_path]] → **Add URL**.[^4] All addresses listed there must use the same path.[^8]
5. Open `https://your-address/healthy`. It should say `ok`.[^4]
6. For production, set at least 2 instances and keep CPU always allocated: Cloud Run → your service → **Edit & Deploy New Revision**.[^4]

Automatic provisioning gives you a testing configuration, always in the `us-central1` region in the United States, and can be run only once.[^4] If your visitors are elsewhere, or your data must stay in another region, choose manual provisioning and set the region yourself.

## Set it up on another host

Run the Docker image `gcr.io/cloud-tagging-10302018/gtm-cloud-image:stable` twice:[^6]

| Server | How many | Settings |
|---|---|---|
| Preview | Exactly one | `CONTAINER_CONFIG`, `RUN_AS_PREVIEW_SERVER=true` |
| Tagging | One or more | `CONTAINER_CONFIG`, `PREVIEW_SERVER_URL` with the HTTPS address of the first |

To find the value for `CONTAINER_CONFIG`, click the container ID in GTM, then **Manually provision tagging server**. Give each server one CPU; more are not used. A load balancer in front needs a timeout above 20 seconds, or preview fails.[^6]

## Use your own address

Google compares three kinds of address:[^7]

| Address | Cookies set by the server |
|---|---|
| `www.example.com/metrics` (same origin, recommended) | Full benefit. Needs a CDN or load balancer to forward the path |
| `sgtm.example.com` (subdomain) | Full benefit in most browsers. Needs DNS only |
| The host's own domain, such as `run.app` | None. Testing only |

If you use a path, it must not contain `/gtm`, and everything below it, including `/_/*`, must reach the server.[^8]

**Safari** limits cookies to 7 days when the subdomain points to someone else through a CNAME record, or sits on an IP address it judges to be a third party's.[^9] Using A and AAAA records instead of a CNAME[^3] avoids the first case. WebKit's page does not say how it judges the address, so a subdomain on a cloud host may still be affected. Test the cookie lifetime in Safari, or serve from the same origin as the site.

## Send data to it

In the Google tag or Google Analytics destination tag, add the configuration parameter `server_container_url` with your address.[^10] That tag's GA4 events now go to your server.

The GA4 client in the server container receives them,[^10] but **nothing goes on to Google Analytics until you add a GA4 tag** there with a trigger.[^1] Publish the server side first, or events sent in between go nowhere.

### Verify the route before moving traffic

Use one test event with a recognizable value and run the [web and server previews together](doc:google-tag-manager/use/server-containers#preview).

1. In the browser, check that the event goes to your configured server address.[^10]
2. In the server preview, find the same event and confirm that the GA4 client claimed it. Check that the outgoing GA4 tag ran.[^1][^10]
3. Match the test value to the event received by the destination. If the value changes on the way, [compare the original event with the transformed one](doc:google-tag-manager/use/server-containers#find-where-a-purchase-lost-its-currency).

During a migration, also search for a second copy sent straight from the browser to the same destination. A successful server request does not rule out an old browser tag still running.

## Keep it running

- Deploy a new revision to update the server image. Google asks you to do it at least for each major version.[^4] There were nine releases in 2026 up to December 14, all of them security updates.[^11] Google also asks you to restart servers you host yourself from time to time, so that they load its latest code.[^6]
- Publishing the container takes effect without a restart.[^6]
- Watch request counts and errors in your cloud console. Google warns of data loss if a server has an outage[^4] and describes no fallback to its own servers.
- If you send the same conversion from browser and server, give both the same event ID where the vendor supports it. Meta, for example, drops the second copy when both the event ID and the event name match.[^12]
