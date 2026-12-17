---
title: "DNS health"
group: "Site health"
order: 5
summary: Audit DNS configuration to prevent downtime, slow resolution, and crawling failures.
status: imported
---

DNS is the foundation of website availability. If DNS resolution fails or is slow, search engines cannot crawl your site, users cannot reach your pages, and every other SEO optimization becomes irrelevant. A misconfigured DNS setup can cause intermittent crawl failures that are difficult to diagnose because the site appears fine from some locations but not others.

## DNS Resolution and SEO Impact

Every page load begins with a DNS lookup. Googlebot resolves your domain's DNS before every crawl request. Problems at the DNS layer cause:

- **Crawl failures** -- if DNS resolution fails, Googlebot logs a "DNS resolution error" and retries later, wasting crawl budget
- **Increased TTFB** -- slow DNS resolution adds directly to Time to First Byte (typical DNS lookup: 20-120ms, slow DNS: 500ms+)
- **Complete site outage** -- if your DNS provider goes down and you have no redundancy, your site is unreachable globally

## Essential DNS Records for SEO

### A and AAAA Records

Point your domain to your server's IP addresses. Always configure both IPv4 (A) and IPv6 (AAAA) records. Googlebot crawls over IPv6 when available:

```
example.com.    A      93.184.216.34
example.com.    AAAA   2606:2800:220:1:248:1893:25c8:1946
```

### CNAME Records

Alias one hostname to another. Use for subdomains pointing to CDNs or hosting providers. Never set a CNAME on the root domain (zone apex) -- use ALIAS or ANAME if your DNS provider supports it, otherwise use A/AAAA records.

### MX Records

Required for email delivery. Misconfigured MX records affect email-based SEO tools (Search Console verification, outreach) and can flag your domain as suspicious.

### TXT Records

Used for domain verification (Google Search Console, SPF, DKIM, DMARC). Ensure your SPF record is valid and DKIM is configured to prevent your transactional emails from landing in spam.

## TTL Configuration

Time to Live (TTL) determines how long DNS resolvers cache your records. Optimize TTL based on your needs:

| Scenario | Recommended TTL |
|----------|----------------|
| Stable production site | 3600-86400 (1-24 hours) |
| Before a migration | 300-600 (5-10 minutes) |
| During active changes | 60-300 (1-5 minutes) |
| CDN-managed domains | CDN's default (usually 300) |

Lower TTL means DNS changes propagate faster but increases the volume of DNS queries your nameservers handle.

## DNS Redundancy

Use at least two nameservers from different providers or networks. If one nameserver goes down, the other continues resolving your domain:

```
example.com.    NS    ns1.primary-provider.com.
example.com.    NS    ns2.primary-provider.com.
example.com.    NS    ns1.secondary-provider.com.
```

Major DNS providers like Cloudflare, Route 53, and Google Cloud DNS provide built-in redundancy across multiple geographic locations.

## DNSSEC

DNS Security Extensions (DNSSEC) cryptographically signs DNS responses, preventing DNS spoofing and cache poisoning attacks. While not a direct ranking factor, DNSSEC prevents attackers from redirecting your traffic to malicious servers, which could result in Google indexing phishing content under your domain.

Check DNSSEC status:

```bash
dig +dnssec example.com
# Look for RRSIG records in the response
```

## Diagnosing DNS Issues

### Command-Line Tools

```bash
# Check DNS resolution time
dig example.com +stats | grep "Query time"
# Target: under 50ms from major resolvers

# Check all record types
dig example.com ANY

# Test from Google's public resolver
dig @8.8.8.8 example.com

# Check nameserver delegation
dig example.com NS

# Verify DNSSEC chain
dig example.com +sigchase +trusted-key=./root.keys
```

### Online Tools

- **Google Admin Toolbox Dig** -- test DNS resolution from Google's infrastructure
- **DNSChecker.org** -- verify global DNS propagation across 20+ locations
- **MXToolbox** -- comprehensive DNS, MX, and blacklist checking
- **Zonemaster** -- DNSSEC and delegation validation

## DNS Monitoring

Set up automated monitoring that checks DNS resolution every 1-5 minutes from multiple geographic locations. Alert on:

- Resolution failures (SERVFAIL, NXDOMAIN for valid domains)
- Resolution time exceeding 200ms
- Nameserver unavailability
- Record changes (unauthorized modifications)
- DNSSEC validation failures

Tools like Pingdom, Uptime Robot, and ThousandEyes provide DNS-specific monitoring alongside HTTP uptime checks. Correlate DNS resolution times with your TTFB metrics to identify when DNS is the bottleneck.
