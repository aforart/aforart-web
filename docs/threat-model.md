# A FOR ART — Threat Model (STRIDE Methodology)

**Model Date:** November 2026  
**Scope:** Client Web Application, REST API, Image Workers, Database, Storage  

---

## 1. Threat Identification Matrix

| Threat Category | Target Asset | Attack Vector | Severity | Implemented Mitigation | Verification Mechanism |
|---|---|---|---|---|---|
| **Spoofing** | API Endpoints | Stolen or forged JWT token. | High | Strong secret, HMAC verification, short lifetimes, revocation check. | `test_auth_login` automated tests. |
| **Spoofing** | Payment Webhooks | Attacker sends fake `payment.succeeded` event. | Critical | HMAC-SHA256 signature verification and idempotency ledger check. | Webhook signature rejection tests. |
| **Tampering** | Commerce Order | Client intercepts request and modifies price to ₹1. | Critical | Unit prices and order totals are calculated exclusively on the server from database truth. | Server-calculated total tests in `test_api.py`. |
| **Tampering** | Uploaded Photos | Malicious payload disguised as image. | High | Pillow image verification, re-encoding to JPEG, file rename. | Upload validation suite. |
| **Repudiation** | Administrative Updates | Staff member alters artwork availability or price without record. | Medium | Mandatory `audit_logs` entry storing actor, timestamp, before/after JSON diff. | `AuditLog` table and admin test. |
| **Information Disclosure** | Room Photos | Public access to private living rooms. | High | Projects set `is_private=True` by default; share tokens use 40-byte unguessable UUIDs with revocable flags. | Revocation test in `test_api.py`. |
| **Denial of Service** | Image Rendering Worker | Decompression bomb or repetitive warping calls. | High | Upload size capped at 15MB, dimension cap 8000x8000, Celery task timeout 300s. | Worker timeout configuration. |
| **Elevation of Privilege** | Admin Dashboard | Customer registers account and requests `/api/v1/admin/dashboard`. | High | Role checking dependency (`require_role(["admin", "curator"])`) returns 403 Forbidden. | Role check tests in pytest. |

---

## 2. Attack Surface Analysis

```mermaid
flowchart LR
    Attacker[External Threat Actor]
    Attacker -->|1. Manipulated Upload| UploadEP[POST /gallery/upload]
    Attacker -->|2. Price Tampering| CheckoutEP[POST /checkout]
    Attacker -->|3. IDOR Token Guessing| ShareEP[GET /gallery/shared/{token}]
    Attacker -->|4. Role Escalation| AdminEP[GET /admin/dashboard]

    UploadEP --> MagicCheck[Pillow Magic Byte & Dimension Guard]
    CheckoutEP --> DBPrice[Server-Side Price Recalculation]
    ShareEP --> TokenLedger[Cryptographic 40-Char Token & Expiry Check]
    AdminEP --> RBAC[FastAPI JWT Role Dependency]
```

