# ADR 0003: Direct Bcrypt Implementation and Fine-Grained RBAC

## Status
Accepted

## Context
User authentication and access control requires secure password hashing, protection against rainbow tables, and fine-grained authorization separating Public Collectors, Artists, Curators, and Administrators. Legacy `passlib` wrappers frequently encounter internal deprecation and attribute conflicts with modern `bcrypt >= 4.0.0` releases.

## Decision
We implemented password hashing directly via Python's native `bcrypt` package (`bcrypt.hashpw` and `bcrypt.checkpw`) with an explicit salt work factor of 12 and strict 72-byte input truncation boundary enforcement. Access control is enforced via a declarative FastAPI dependency `require_role(allowed_roles)`.

## Rationale
- Direct `bcrypt` calls eliminate third-party wrapper abstraction leaks and guarantee ongoing compatibility with Python 3.10+.
- Work factor 12 provides robust defense against brute-force attacks while maintaining sub-250ms hashing latency.
- Declarative RBAC ensures routes such as inventory management, commission approvals, and administrative KPIs reject non-admin tokens with HTTP 403 Forbidden.

## Consequences
- Passwords longer than 72 bytes are deterministically truncated before hashing as per bcrypt specification.
- Clean, minimal dependency footprint in `apps/api/app/core/security.py`.

