---
title: "DNS TXT verification"
group: "Site health"
order: 6
summary: Set up TXT DNS records to verify domain ownership in Google Search Console, Bing Webmaster Tools, and other SEO platforms.
status: imported
---

DNS TXT records are the most reliable method for verifying domain ownership with search engines and SEO tools. Unlike HTML file uploads or meta tag methods, TXT records verify ownership at the DNS level, which persists through site redesigns, CMS migrations, and server changes.

## Why DNS Verification Matters for SEO

Every major search engine console requires domain verification before providing data:

- **Google Search Console**: Performance data, indexation reports, Core Web Vitals
- **Bing Webmaster Tools**: Search analytics, crawl diagnostics
- **Yandex Webmaster**: Russian search engine data
- **Ahrefs Webmaster Tools**: Free backlink and site audit data

Without verification, you have no access to the diagnostic data that drives technical SEO decisions.

## Adding TXT Records

### Google Search Console Verification

Google provides a verification string in the format `google-site-verification=XXXXX`:

```
# DNS TXT Record
Type:  TXT
Host:  @
Value: google-site-verification=dGhpcyBpcyBhbiBleGFtcGxlIHZlcmlmaWNhdGlvbg
TTL:   3600
```

### Bing Webmaster Tools

Bing uses a similar format with an XML-style value:

```
# DNS TXT Record
Type:  TXT
Host:  @
Value: msvalidate.01=0123456789ABCDEF0123456789ABCDEF
TTL:   3600
```

### Multiple TXT Records

A single domain can have multiple TXT records. This is required because you will typically need verification for several services simultaneously:

```
# All of these can coexist on the same domain
@ TXT "google-site-verification=abc123"
@ TXT "msvalidate.01=def456"
@ TXT "v=spf1 include:_spf.google.com ~all"
@ TXT "yandex-verification: ghi789"
```

## SPF, DKIM, and DMARC for Email Deliverability

Email authentication DNS records are critical for SEO operations because outreach emails, notifications, and reports must reach inboxes:

### SPF Record

Specifies which servers can send email for your domain:

```
# SPF record
@ TXT "v=spf1 include:_spf.google.com include:sendgrid.net include:mailgun.org -all"
```

- `include:` authorizes a third-party sender
- `-all` hard-fails unauthorized senders (recommended)
- `~all` soft-fails (less strict, use during testing)

### DKIM Record

Cryptographic signature that proves emails are unmodified:

```
# DKIM record (provided by your email service)
google._domainkey TXT "v=DKIM1; k=rsa; p=MIIBIjANBgkqhki..."
```

### DMARC Record

Tells receiving servers what to do with emails that fail SPF/DKIM:

```
# DMARC record
_dmarc TXT "v=DMARC1; p=reject; rua=mailto:dmarc@example.com; pct=100"
```

| DMARC Policy | Behavior |
|-------------|----------|
| `p=none` | Monitor only, no enforcement |
| `p=quarantine` | Send failing emails to spam |
| `p=reject` | Block failing emails entirely |

Start with `p=none` to monitor, then escalate to `p=reject` once you confirm all legitimate senders are authenticated.

## DNS Configuration for SEO

### Canonical Domain Setup

Configure DNS to enforce a single canonical domain:

```
# Redirect www to non-www (or vice versa)
# Option 1: CNAME for www
www  CNAME  example.com.

# Option 2: A records for both, with server-side redirect
@    A      93.184.216.34
www  A      93.184.216.34
# Then configure your web server to 301 redirect www -> non-www
```

### CDN and Performance DNS

```
# Cloudflare proxy (orange cloud) provides CDN + DDoS protection
@    A      104.16.132.229   # Cloudflare IP (proxied)
www  CNAME  example.com.     # Cloudflare CNAME (proxied)
```

## Troubleshooting DNS Verification

### Check Record Propagation

```bash
# Verify TXT records are live
dig TXT example.com +short
# Should show your verification strings

# Check from Google's DNS specifically
dig @8.8.8.8 TXT example.com +short

# Check propagation globally
dig @1.1.1.1 TXT example.com +short   # Cloudflare
dig @208.67.222.222 TXT example.com +short  # OpenDNS
```

### Common Issues

| Problem | Cause | Fix |
|---------|-------|-----|
| Verification fails immediately | DNS not propagated | Wait 15-60 minutes, check with `dig` |
| Verification worked, then failed | TXT record removed or TTL expired | Re-add record, set TTL to 3600+ |
| Multiple domains, one fails | Wrong DNS zone edited | Verify you are editing the correct domain's DNS |
| Record present but not recognized | Extra whitespace or quotes | Remove surrounding quotes if your DNS provider adds them automatically |

### Propagation Time

DNS changes propagate based on TTL values:

- **Low TTL (300s)**: Changes visible in ~5 minutes
- **Default TTL (3600s)**: Changes visible in ~1 hour
- **High TTL (86400s)**: Changes may take up to 24 hours

Set TTL to 300 before making changes, wait for the old TTL to expire, then make the change for fastest propagation.

## Audit Checklist

- Google Search Console verified via DNS TXT record
- Bing Webmaster Tools verified via DNS TXT record
- SPF record includes all legitimate email senders
- DKIM configured for all email sending services
- DMARC policy set to at least `p=quarantine`
- Canonical domain enforced via DNS + server-side redirects
- No stale or orphaned TXT records from old services
