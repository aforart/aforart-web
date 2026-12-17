# Reliability & Resilience Engineering

## 1. High Availability Architecture

The A FOR ART platform enforces high availability (HA) across all tiers to guarantee continuous discovery, room visualization, and acquisition workflows.

```text
                  [ Cloudflare / Edge CDN ]
                             │
          ┌──────────────────┴──────────────────┐
          ▼                                     ▼
 [ Next.js App 1 ]                      [ Next.js App 2 ]
          │                                     │
          └──────────────────┬──────────────────┘
                             ▼
              [ Traefik / ALB (Round-Robin) ]
                             │
          ┌──────────────────┴──────────────────┐
          ▼                                     ▼
 [ FastAPI Instance 1 ]                [ FastAPI Instance 2 ]
          │                                     │
          ├──────────────────┬──────────────────┤
          ▼                  ▼                  ▼
[ PostgreSQL Primary ] [ Redis Cluster ] [ Object Storage (S3/GCS) ]
          │
          ▼
[ PostgreSQL Read-Replica ]
```

---

## 2. Health Checks & Probes

### 2.1 Endpoint Specification

FastAPI exposes `/api/v1/health` with comprehensive subsystem checks:

```python
GET /api/v1/health
Response:
{
  "status": "healthy",
  "version": "1.0.0",
  "database": "connected",
  "redis": "connected",
  "storage": "writable"
}
```

### 2.2 Container Probes

Configured in Kubernetes manifests and Docker healthchecks:

- **Liveness Probe**: `GET /api/v1/health` every 15s. Timeout: 3s. Failure threshold: 3.
- **Readiness Probe**: `GET /api/v1/health` every 5s. Verifies DB and Redis connectivity before accepting traffic from load balancer.
- **Startup Probe**: Initial delay 5s, period 2s, failure threshold 30 (allows up to 60s for Alembic migrations and connection pool warm-up).

---

## 3. Circuit Breaker & Fallback Patterns

### 3.1 External Services & Payment Gateways
- **Payment Gateway (Stripe/Razorpay)**: Wrapped in a circuit breaker (failure threshold: 5 consecutive 5xx errors; reset timeout: 30s).
- **Fallback**: When payment provider is down, customer cart state is safely preserved, and user is offered an asynchronous quote/invoice option with notification hook.

### 3.2 Visualization & Computer Vision Fallback
- When OpenCV homography worker or Celery queue is under heavy load (>100 queued tasks):
  - Next.js Canvas client-side perspective transform fallback renders preview immediately in the browser.
  - Asynchronous high-resolution server composite job is queued with standard priority.

---

## 4. Graceful Degradation Strategies

| Failure Scenario | Impact | System Fallback Behavior |
| :--- | :--- | :--- |
| **Redis Cache Down** | Session store fallback to DB; cache miss penalty | Direct PostgreSQL queries; session tokens decoded via JWT without revocation blacklist check (short 15m TTL). |
| **Object Storage Transient Outage** | Direct uploads fail | Uploads queued locally in temporary volume with auto-retry worker; read-only CDN serves cached artwork images. |
| **Worker Queue Down** | Homography & composite rendering delays | Canvas-rendered client previews used; composite download deferred with user email notification. |
| **Database Read-Replica Failure** | Read load shifts to primary | Automatically fail over all read queries to primary node. |

---

## 5. Rate Limiting & Abuse Prevention

1. **Global API Limit**: 120 requests/minute per client IP (Redis sliding window counter).
2. **Authentication Limit**: 5 login attempts per minute per IP to prevent brute force; account lockout after 10 failed attempts for 15 minutes.
3. **Room Image Upload Limit**: 10 uploads per hour per user account to prevent storage resource exhaustion.
4. **Checkout Initiation**: 5 checkout attempts per 10 minutes to prevent inventory locking exploits.

---

## 6. Worker Timeouts & Dead-Letter Queues (DLQ)

- Celery image processing tasks have a soft timeout of 45 seconds and hard timeout of 60 seconds.
- Tasks that exceed retry limits (3 retries with exponential backoff: 2s, 8s, 32s) are automatically routed to `dead_letter_queue`.
- Alerts are dispatched to PagerDuty/Slack for any message landing in the DLQ.

