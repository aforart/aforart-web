# Operational Runbook & Incident Response

## 1. Routine Operational Procedures

### 1.1 Service Start, Stop & Restart

#### Docker Compose
```bash
# Start all services
docker compose up -d

# Check live container status
docker compose ps

# View real-time logs
docker compose logs -f api
docker compose logs -f web
docker compose logs -f worker

# Restart a specific service
docker compose restart api
```

#### Production (Kubernetes)
```bash
# Restart API deployment (rolling)
kubectl rollout restart deployment/api-deployment -n aforart

# Scale Celery workers during traffic spike
kubectl scale deployment/worker-deployment --replicas=8 -n aforart
```

---

### 1.2 Database Maintenance & Migrations

#### Running Alembic Migrations
```bash
# Apply pending migrations
docker compose exec api alembic upgrade head

# Rollback one migration step
docker compose exec api alembic downgrade -1

# Generate a new migration script
docker compose exec api alembic revision --autogenerate -m "add_indexes_to_artwork"
```

#### Database Vacuum & Index Reindex
Run weekly during low-traffic maintenance window (Sunday 03:00 UTC):
```bash
docker compose exec postgres psql -U a_art_user -d a_for_art_db -c "VACUUM ANALYZE;"
docker compose exec postgres psql -U a_art_user -d a_for_art_db -c "REINDEX DATABASE a_for_art_db;"
```

---

## 2. Incident Response Playbooks

### Playbook A: API Responding with 500 Internal Server Errors

1. **Verify Severity & Scope**: Check Grafana dashboard for error distribution across routes.
2. **Inspect API Logs**:
   ```bash
   docker compose logs --tail=200 api | grep -E "ERROR|CRITICAL"
   ```
3. **Common Root Causes**:
   - *Database connection pool exhausted*: Check active connections in Postgres.
     ```sql
     SELECT count(*), state FROM pg_stat_activity GROUP BY state;
     ```
     Remedy: Restart PgBouncer or scale max connections.
   - *Corrupt Redis key deserialization*: Purge cache keys for the affected endpoint.
     ```bash
     redis-cli KEYS "artwork:*" | xargs redis-cli DEL
     ```
4. **Escalate**: If unrecovered in 10 minutes, page Lead Backend Engineer.

---

### Playbook B: Celery Queue Backlog & Visualizer Degradation

1. **Symptom**: User complains that high-res room visualization composites are not generating.
2. **Check Queue Depth**:
   ```bash
   docker compose exec redis redis-cli LLEN celery
   ```
3. **Inspect Worker Status**:
   ```bash
   docker compose exec api celery -A app.workers.celery_app inspect active
   ```
4. **Remedy**:
   - If workers are hanging on a poison pill image: inspect dead letter tasks and restart worker containers.
   - If workers are CPU-saturated: scale worker replica count.

---

### Playbook C: Unauthorized Access / Security Incident

1. **Symptom**: Suspicious rate of authentication failures or token spoofing alerts.
2. **Immediate Action**:
   - Block malicious source IPs at Cloudflare WAF.
   - Rotate JWT signing `SECRET_KEY` in environment variables:
     - Will invalidate all existing active sessions and force re-login.
   - Trigger audit log extraction:
     ```bash
     docker compose exec postgres psql -U a_art_user -d a_for_art_db -c "SELECT * FROM audit_logs WHERE created_at > NOW() - INTERVAL '6 hours' ORDER BY created_at DESC;" > incident_audit.csv
     ```
3. **File Security Incident Report**: Post to incident channel within 1 hour.

