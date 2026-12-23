---
title: "TLS certificates"
group: "Domains and certificates"
order: 4
summary: "How long certificates now last, how to keep renewal automatic, and what the common certificate failures mean."
status: proven
checked: 2026-12-22
recheck: 2027-02-10
sources:
  - url: https://raw.githubusercontent.com/cabforum/servercert/main/docs/BR.md
    quotes:
      - "Subscriber Certificates issued before 2026-03-15 SHOULD NOT have a Validity Period greater than 397 days and MUST NOT have a Validity Period greater than 398 days."
      - "Subscriber Certificates issued on or after 2026-03-15 and before 2027-03-15 SHOULD NOT have a Validity Period greater than 199 days and MUST NOT have a Validity Period greater than 200 days."
      - "Subscriber Certificates issued on or after 2027-03-15 and before 2029-03-15 SHOULD NOT have a Validity Period greater than 99 days and MUST NOT have a Validity Period greater than 100 days."
      - "Subscriber Certificates issued on or after 2029-03-15 SHOULD NOT have a Validity Period greater than 46 days and MUST NOT have a Validity Period greater than 47 days."
      - "|            | 2026-03-15 | 398 days |"
      - "| 2026-03-15 | 2027-03-15 | 200 days |"
      - "| 2027-03-15 | 2029-03-15 | 100 days |"
      - "| 2029-03-15 |            | 10 days  |"
  - url: https://letsencrypt.org/2025/12/02/from-90-to-45
    quotes:
      - "We currently issue certificates valid for 90 days"
      - "February 10, 2027: Let’s Encrypt will switch our default classic ACME profile to issuing 64-day certificates with a 10-day authorization reuse period."
      - "February 16, 2028: We will further update the classic profile to issue 45-day certificates with a 7 hour authorization reuse period."
      - "renewing at a hardcoded interval of 60 days will no longer be sufficient"
      - "renewing certificates at approximately two thirds of the way through the current certificate’s lifetime"
      - "we recommend using ACME Renewal Information (ARI)"
  - url: https://letsencrypt.org/2025/01/22/ending-expiration-emails
    quotes:
      - "We will be ending this service on June 4, 2025."
  - url: https://eff-certbot.readthedocs.io/en/stable/using.html
    quotes:
      - "If you want your hook to run only after a successful renewal, use --deploy-hook in a command like this."
      - "certbot renew exit status will be 0 if no certificate needs to be updated"
      - "test its validity with the certbot renew --dry-run command"
  - url: https://letsencrypt.org/docs/challenge-types/
    quotes:
      - "The HTTP-01 challenge can only be done on port 80."
      - "This challenge cannot be used to issue wildcard certificates."
      - "It also allows you to issue wildcard certificates."
  - url: https://www.rfc-editor.org/rfc/rfc8659.html
    quotes:
      - "The search for a CAA RRset climbs the DNS name tree from the specified label up to, but not including, the DNS root \".\" until a CAA RRset is found"
      - "Because the presence of an issue Property Tag in the Relevant RRset for an FQDN restricts issuance"
  - url: https://nginx.org/en/docs/http/configuring_https_servers.html
    quotes:
      - "Browsers usually store intermediate certificates which they receive and which are signed by trusted authorities"
      - "may not complain about a certificate sent without a chained bundle"
      - "The server certificate must appear before the chained certificates in the combined file"
      - "This certificate matches www.example.org, but does not match example.org and www.sub.example.org."
  - url: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-526/
    quotes:
      - "Cloudflare cannot validate the SSL certificate at your origin web server."
      - "Full SSL (Strict) SSL is set in the Overview tab of your Cloudflare SSL/TLS app."
      - "This error indicates that Cloudflare is unable to verify the SSL certificate on your origin server, preventing a secure connection from being established."
  - url: https://www.rfc-editor.org/rfc/rfc8996.html
    quotes:
      - "Implementations MUST NOT negotiate TLS version 1.0"
      - "Implementations MUST NOT negotiate TLS version 1.1"
---

A certificate bought today lasts at most 200 days, and the limit keeps falling to 47 days in 2029. Renewing by hand once a year is no longer possible, so the job is to automate renewal and to have something outside the server tell you when it fails.

## The maximum lifetime is shrinking

The CA/Browser Forum sets the limits for every publicly trusted certificate. The last column is how long a certificate authority may rely on an earlier check that you control the domain (Baseline Requirements, sections 6.3.2 and 4.2.1).[^1]

| Issued on or after | Longest certificate | Domain check reusable for |
|---|---|---|
| Before 15 March 2026 | 398 days | 398 days |
| 15 March 2026 | 200 days | 200 days |
| 15 March 2027 | 100 days | 100 days |
| 15 March 2029 | 47 days | 10 days |

The date of issue decides, so a certificate issued before a deadline keeps its longer life. A multi-year purchase still means installing a new certificate each time one runs out.

Let's Encrypt is moving ahead of the schedule. Its default certificates go from 90 days to 64 on 10 February 2027 and to 45 on 16 February 2028.[^2]

## Make renewal survive shorter lifetimes

1. Find out what renews each certificate: the host, the CDN, or a program on your own server. Include mail servers, staging sites and the origin behind a CDN.
2. Look for a fixed schedule. A job that renews every 60 days will be too slow for 45-day certificates. Let's Encrypt recommends a client that supports ACME Renewal Information, or renewing about two thirds of the way through the lifetime.[^2]
3. Make the web server load the new file. A renewed certificate on disk does nothing until the server reads it. In Certbot, put the reload command in `--deploy-hook`, which runs only after a successful renewal.[^4]
4. Run `certbot renew --dry-run`. A normal `certbot renew` also exits with 0 when nothing was due, so a clean exit does not prove that renewal works.[^4]
5. Monitor the expiry date from outside. Let's Encrypt stopped sending expiry emails on 4 June 2025.[^3] Some [uptime monitors](doc:concepts/infrastructure/downtime-detection) ignore a bad certificate unless told otherwise.

This prints the dates and names on the certificate that visitors receive:

```bash
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null \
  | openssl x509 -noout -dates -ext subjectAltName
```

## Why a renewal that used to work stops

- **Port 80 was closed.** The common HTTP-01 check only runs on port 80, so keep it open for that path even if everything else redirects to HTTPS.[^5]
- **The domain moved to other DNS or another server.** The check now reaches a machine that knows nothing about it.
- **A wildcard is involved.** HTTP-01 cannot issue one; the DNS-01 check can,[^5] and it needs a working login to your DNS provider.
- **A CAA record forbids the issuer.** A CAA record in DNS lists which authorities may issue. The search climbs from the subdomain to the parent domain, so one record on `example.com` also restricts `shop.example.com`, unless that name has a CAA record of its own.[^6] Check it when you change host or CDN, because the new one may use a different authority.

## What the common errors mean

**Expired.** Compare the date from the command above with the file on the server. If the file is newer, the server was not reloaded.

**Works in your browser, fails for others.** The server is probably not sending the intermediate certificate. Browsers store intermediates they have seen elsewhere, so a busy browser may not complain. In nginx, the server's own certificate comes first in the combined file, followed by the chain.[^7]

**Name mismatch.** A wildcard covers one level only. `*.example.org` matches `www.example.org`, but not `example.org` or `www.sub.example.org`.[^7] List every name that visitors use, including ones that only redirect.

**Error 526 on Cloudflare.** The visitor's side is fine; Cloudflare could not validate the certificate on your origin server. It appears only when the SSL mode is Full (strict).[^8] Switching to the weaker Full mode hides the error without fixing the certificate. With a CDN there are two certificates, and the hidden one is easy to forget.

**Old protocol versions.** TLS 1.0 and 1.1 must not be used at all.[^9] Allow 1.2 and 1.3.

Once the certificate is sound, [mixed content](doc:concepts/security/mixed-content) and [HSTS](doc:concepts/security/hsts-configuration) are the next two things to check.
