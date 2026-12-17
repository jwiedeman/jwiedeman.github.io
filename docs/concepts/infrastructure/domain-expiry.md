---
title: "Domain expiry"
group: "Domains and certificates"
order: 3
summary: Monitor and prevent domain registration expiration affecting website availability
status: imported
---

## What This Means

Domain expiry occurs when your domain registration lapses, causing your website to become completely inaccessible. This is a preventable but catastrophic issue.

## Impact

- **Complete site inaccessibility** - All traffic lost
- **Email failure** - All domain email stops working
- **SEO damage** - Lost rankings and indexed pages
- **Brand risk** - Domain may be purchased by others
- **Recovery costs** - Redemption fees can be substantial

## Domain Lifecycle

| Phase | Duration | Status |
|-------|----------|--------|
| Active | Until expiry | Normal operation |
| Grace Period | 0-45 days | Renew at standard price |
| Redemption | 30 days | Renew at premium price ($100+) |
| Pending Delete | 5 days | Cannot renew |
| Available | After delete | Anyone can register |

## How to Monitor

### Check Expiry Date

```bash
# WHOIS lookup
whois example.com | grep -i expir

# Using dig
dig +short -t txt _dmarc.example.com
```

### Monitoring Services

- Domain registrar alerts
- WHOIS monitoring services
- Calendar reminders (90, 60, 30 days out)
- Automated monitoring tools

## Prevention

### 1. Enable Auto-Renewal

Most registrars offer auto-renewal:
1. Log into registrar account
2. Navigate to domain settings
3. Enable auto-renewal
4. Verify payment method is current

### 2. Use Long Registration Periods

Register for multiple years:
- Reduces renewal frequency
- Often includes discounts
- Provides longer protection

### 3. Keep Contact Info Updated

Ensure registrar has:
- Current email address
- Valid phone number
- Accurate billing address

### 4. Set Multiple Reminders

Create reminders at:
- 90 days before expiry
- 60 days before expiry
- 30 days before expiry
- 7 days before expiry

### 5. Domain Locking

Enable registrar lock:
- Prevents unauthorized transfers
- Requires explicit unlock to transfer
- Extra layer of protection

## Recovery Process

### Grace Period (0-45 days after expiry)

1. Log into registrar
2. Renew domain at standard price
3. DNS may take 24-48 hours to restore
4. Verify site accessibility

### Redemption Period (45-75 days)

1. Contact registrar immediately
2. Pay redemption fee ($100-300+)
3. Complete renewal
4. May take several days to restore

### Post-Delete

If domain is released:
1. Attempt to re-register immediately
2. May need to use backorder service
3. Consider alternative domains
4. Legal options if trademark involved

## Business Continuity

### Pre-Incident Preparation

- Document all domain holdings
- Centralize domain management
- Assign domain responsibility
- Create renewal procedures

### Incident Response

If domain expires unexpectedly:
1. Identify registrar immediately
2. Access account (may need password reset)
3. Initiate renewal process
4. Contact support if issues

## Multiple Domain Management

For organizations with many domains:

| Feature | Benefit |
|---------|---------|
| Consolidated registrar | Single dashboard |
| Bulk renewal | Efficiency |
| Unified expiry dates | Easier tracking |
| Domain portfolio monitoring | Automated alerts |
