---
title: "HTTP/3 and QUIC"
group: "Network"
order: 1
terms: ["HTTP/3"]
summary: "What HTTP/3 improves, how to turn it on, and how to check that visitors really use it."
status: proven
checked: 2026-12-22
sources:
  - url: https://almanac.httparchive.org/en/2025/cdn
    quotes:
      - "to 1 RTT through QUIC’s integrated cryptographic handshake"
      - "29% were served on HTTP/3, 69% on HTTP/2, and only 2% on HTTP/1.1. While on origin requests served 0% HTTP/3"
      - "When one HTTP/2 stream encounters packet loss, all multiplexed streams on that TCP connection stall."
      - "should not be interpreted as representative of overall internet traffic"
  - url: https://www.rfc-editor.org/rfc/rfc9114.html
    quotes:
      - "one stream that is blocked or suffers packet loss does not prevent progress on other streams"
      - "clients SHOULD attempt to use TCP-based versions of HTTP in this case"
      - "An HTTP origin can advertise the availability of an equivalent HTTP/3 endpoint via the Alt-Svc HTTP response header field"
  - url: https://www.rfc-editor.org/rfc/rfc9000.html
    quotes:
      - "The use of a connection ID allows connections to survive changes to endpoint addresses (IP address and port), such as those caused by an endpoint migrating to a new network."
  - url: https://www.rfc-editor.org/rfc/rfc9308.html
    quotes:
      - "Measurement studies have shown between 3% [Trammell16] and 5% [Swett16] of networks block all UDP traffic"
      - "the default port for HTTP/3 [QUIC-HTTP] is UDP port 443"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Alt-Svc
    quotes:
      - "The number of seconds for which the alternative service is considered fresh. If omitted, it defaults to 24 hours."
      - "Alt-Svc: clear"
  - url: https://www.rfc-editor.org/rfc/rfc9460.html
    quotes:
      - "Connecting directly to HTTP/3 (QUIC transport) alternative endpoints"
  - url: https://developers.cloudflare.com/speed/optimization/protocol/http3/
    quotes:
      - "HTTP/3 is available to all plans"
      - "HTTP/3 connection to the origin is not yet supported."
  - url: https://nginx.org/en/docs/http/ngx_http_v3_module.html
    quotes:
      - "The module is experimental, caveat emptor applies."
      - "This module is not built by default, it should be enabled with the --with-http_v3_module configuration parameter."
      - "listen 8443 quic reuseport;"
      - "used to advertise the availability of HTTP/3"
  - url: https://nginx.org/en/docs/quic.html
    quotes:
      - "is available since 1.25.0, it is included in Linux binary packages"
      - "QUIC requires TLSv1.3 protocol version"
  - url: https://curl.se/docs/http3.html
    quotes:
      - "curl --http3-only https://example.org:4433/"
  - url: https://developer.chrome.com/docs/devtools/network/reference
    quotes:
      - "Protocol. The protocol of the request (for example, h2 for HTTP/2, h3 for HTTP/3, etc)."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/PerformanceResourceTiming/nextHopProtocol
    quotes:
      - "is a string representing the network protocol used to fetch the resource"
  - url: https://www.rfc-editor.org/rfc/rfc8470.html
    quotes:
      - "The primary risk of using early data is that an attacker might capture and replay the request(s) it contains."
  - url: https://nginx.org/en/docs/http/ngx_http_v2_module.html
    quotes:
      - "listen 443 ssl; http2 on; ssl_certificate server.crt;"
      - "Default: http2 off;"
---

HTTP/3 carries the same requests as HTTP/2 over a new transport, QUIC, which runs on UDP and not TCP. It helps most on mobile and other unreliable connections. If you use a CDN it is probably one switch, and you should turn it on. On your own server it is more work for a gain that many sites will not notice.

## What gets better

- **Connecting.** QUIC sets up the connection and the encryption together, in one round trip.[^1] The farther the visitor, the more this saves.
- **Lost packets.** Over HTTP/2, one lost packet stalls every file on the connection.[^1] Over HTTP/3, only the file it belonged to waits.[^2]
- **Changing networks.** A QUIC connection can survive a new IP address, as when a phone leaves Wi-Fi.[^3]

It does nothing for a slow server, large images or heavy scripts. On a fast, stable line the difference is small. Check [time to first byte](doc:concepts/web-performance/ttfb) first.

## The first request often uses HTTP/2

A browser does not know in advance that a site speaks HTTP/3. It connects as before, and the response carries a header that offers the alternative:[^2]

```http
Alt-Svc: h3=":443"; ma=86400
```

The browser may then use HTTP/3 and remember the offer for `ma` seconds; 24 hours is the default.[^5] A test that loads a page once in a clean browser can therefore show `h2` on a site where HTTP/3 works. An HTTPS record in DNS solves this by telling the browser before it connects.[^6]

If UDP is blocked, browsers are meant to fall back to TCP.[^2] Studies quoted in RFC 9308 found that 3% to 5% of networks block UDP altogether.[^4] So keep HTTP/2 running and never expect 100%.

## Turn it on

**On a CDN.** Look for an HTTP/3 or QUIC setting. Cloudflare offers it on all plans. It covers the visitor's side only; Cloudflare does not use HTTP/3 to reach your server.[^7] The visitor's own connection is where the gain is.

Adoption follows the CDNs. In HTTP Archive's 2025 crawl, 29% of mobile HTML requests served by a CDN used HTTP/3, against 0% of those served directly. The authors warn that the crawl does not represent all internet traffic.[^1]

**On nginx.** Support arrived in version 1.25.0 and needs TLS 1.3.[^9] nginx still calls the module experimental.[^8] The Linux packages from nginx.org include it;[^9] if you compile nginx yourself, add `--with-http_v3_module`.[^8] The configuration below follows the documentation, moved to port 443, with HTTP/2 switched on for the fallback because it is off by default.[^14] We have not run it.

```nginx
server {
    listen 443 quic reuseport;
    listen 443 ssl;
    http2 on;

    ssl_certificate     certs/example.com.crt;
    ssl_certificate_key certs/example.com.key;

    location / {
        add_header Alt-Svc 'h3=":443"; ma=86400';
    }
}
```

Open **UDP** port 443 in the firewall, and in the cloud provider's own firewall too. This is the step people miss, since the site keeps working over TCP and nothing looks wrong.

## Check that it works

1. See whether it is offered: `curl -sI https://www.example.com | grep -i alt-svc`.
2. See whether it connects: `curl --http3-only -sI https://www.example.com`.[^10] This needs a curl built with HTTP/3. If step 1 passes and this fails, UDP is probably blocked on the way.
3. In Chrome DevTools, open **Network**, right-click the column headers, turn on **Protocol** and reload twice. `h3` is HTTP/3.[^11]
4. Measure real visitors with `nextHopProtocol`:[^12]

```javascript
const [nav] = performance.getEntriesByType('navigation');
console.log(nav.nextHopProtocol); // "h3", "h2" or "http/1.1"
```

## Two cautions

**Early data can be replayed.** Returning visitors can send a request before the handshake is complete, called 0-RTT. An attacker who captures it may be able to send it again.[^13] Allow it only for requests that change nothing, or leave it off.

**Turning HTTP/3 off takes time.** Browsers remember the offer until it expires. Send `Alt-Svc: clear` for a while,[^5] and use a short `ma` while you are testing.
