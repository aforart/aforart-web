# Operational Monitoring & Observability

## 1. Observability Architecture

The observability stack delivers full visibility across metrics, logs, and distributed tracing.

```text
       [ Next.js Web App ]             [ FastAPI App ]          [ Celery Workers ]
                │                              │                        │
       OpenTelemetry Traces           Structured JSON Logs      Task Execution Metrics
                │                              │                        │
                ▼                              ▼                        ▼
      [ Jaeger / Datadog ]             [ Vector / Promtail ]       [ Prometheus ]
                │                              │                        │
                ▼                              ▼                        ▼
       Distributed Tracing                [ Loki / ES ]             [ Grafana ]
```

---

## 2. Key Metrics & SLIs / SLOs

### 2.1 Service Level Objectives (SLOs)
- **API Availability**: `>= 99.9%` uptime during calendar month.
- **P95 Latency (Catalog API)**: `< 200ms`.
- **P95 Latency (Homography Composite)**: `< 1500ms`.
- **Checkout Error Rate**: `< 0.05%` of total transactions.

### 2.2 Golden Signals Monitored via Prometheus
1. **Latency**:
   - `http_request_duration_seconds{handler="/api/v1/artworks"}`
   - `cv_homography_processing_duration_seconds`
2. **Traffic**:
   - `http_requests_total{status=~"2.."}`
3. **Errors**:
   - `http_requests_total{status=~"5.."}`
   - `celery_task_failed_total`
4. **Saturation**:
   - `pg_stat_activity_count / max_connections`
   - `redis_memory_used_bytes / redis_memory_max_bytes`
   - `system_cpu_utilization_ratio`

---

## 3. Structured Logging Standard

All API requests and worker jobs emit structured JSON logs with correlation IDs (`X-Correlation-ID`):

```json
{
  "timestamp": "2026-11-12T12:00:00.123Z",
  "level": "INFO",
  "service": "api",
  "correlation_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "user_id": "usr_99824",
  "action": "composite_render",
  "artwork_id": "art_1001",
  "duration_ms": 342,
  "client_ip": "203.0.113.195",
  "status_code": 200
}
```

PII masking is enforced: passwords, payment card details, and private room photos are sanitized and never written to logs.

---

## 4. Distributed Tracing

OpenTelemetry instrumentation tracks end-to-end request flows:
- Browser click -> Next.js Edge proxy -> FastAPI request handler -> SQLAlchemy database query -> Celery task enqueue -> Redis ACK.
- Enables rapid localization of bottlenecks in room perspective transformations and database index misses.

---

## 5. Alerting Matrix & On-Call Playbook

| Severity | Alert Condition | Notification Channel | Response Time Target |
| :--- | :--- | :--- | :--- |
| **P1 - Critical** | Overall API 5xx rate > 2% for 3 mins OR database connection pool exhausted | PagerDuty (Phone Call + SMS), Slack #incident-critical | `< 15 minutes` |
| **P2 - High** | Celery queue lag > 150 items OR Payment Gateway failure rate > 5% | PagerDuty (Push), Slack #alerts-eng | `< 30 minutes` |
| **P3 - Medium** | Disk utilization > 80% on database volume OR Redis memory > 85% | Slack #alerts-eng, Email | `< 2 hours` |
| **P4 - Low** | Daily backup completed with warnings OR certificate expiry in < 21 days | Slack #devops-notices | Next business day |

