# A FOR ART — Security Engineering Specification

**Document Version:** 1.0.0  
**Standard Compliance:** OWASP ASVS Level 2 / NIST SP 800-53  

---

## 1. Authentication & Password Security

- **Hashing Algorithm:** Modern `bcrypt` with work factor 12 (`rounds=12`), enforcing a 72-byte truncation boundary to eliminate legacy buffer overflows.
- **Session Tokens:** Stateless JWT with `HS256` HMAC signing using high-entropy 256-bit secrets. Token expiry defaults to 7 days, with revocation controls via user active flags.
- **Account Enumeration Protection:** Generic error responses (`Incorrect email or password`) for all authentication failure modes to prevent username harvesting.

---

## 2. API & Authorization Controls

- **Role-Based Access Control (RBAC):** Hierarchical permissions: `guest` → `customer` → `artist` → `curator` → `admin` → `superadmin`. Protected admin endpoints enforce role checks at the FastAPI dependency level (`require_role(...)`).
- **Object-Level Authorization (BOLA/IDOR Prevention):**
  - Users can only query orders matching their authenticated `user_id` or an exact cryptographic order number.
  - Room visualization projects are flagged `is_private = True` by default; access is granted only to the owner or through revocable unguessable tokens.
- **Input Validation:** Strict type checking and string length bounds enforced via Pydantic v2 models before ORM ingestion.

---

## 3. File Upload Security

- **Magic Byte Verification:** Uploaded room photographs are parsed using Pillow byte inspection to verify real JPEG, PNG, or WebP headers, rejecting disguised executables.
- **Memory Protection:** Maximum upload size hard-capped at 15MB. Image dimensions restricted to 8000x8000 to prevent decompression bomb attacks.
- **Sanitized Filenames:** Files are renamed to UUID-based hashes (`room_{uuid4}.jpg`), eliminating path traversal (`../`) attacks.
- **Metadata Stripping:** Exif orientation is applied and raw metadata is stripped to protect user privacy (GPS coordinates, camera serial numbers).

---

## 4. Commerce & Payment Integrity

- **Server-Side Price Authority:** The client never submits order totals or unit prices. The backend queries database records with row-level locks (`with_for_update()`) during checkout to revalidate prices and prevent concurrent over-selling of unique originals.
- **Payment Webhook Idempotency:** Webhook events record unique `idempotency_key` strings in PostgreSQL to block double-crediting on network retries.
- **Cardholder Data Protection:** No raw credit card numbers or CVVs touch the application server; payments route exclusively through tokenized gateway adapters.

---

## 5. Web Security Headers & CSP

Production configurations enforce:
- `Content-Security-Policy: default-src 'self'; img-src 'self' data: /uploads; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' fonts.googleapis.com; font-src fonts.gstatic.com;`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `Referrer-Policy: strict-origin-when-cross-origin`

