# Disaster Recovery & Business Continuity Plan

## 1. Objectives & Metrics

- **RPO (Recovery Point Objective)**: `< 1 hour` (maximum acceptable data loss in catastrophic event).
- **RTO (Recovery Time Objective)**: `< 4 hours` (maximum acceptable downtime to full service restoration).

---

## 2. Backup Architecture & Policies

```text
[ PostgreSQL Primary ] ────────── WAL Archiving (Every 5 mins) ──────────► [ S3 Glacier Vault ]
         │
    Nightly Full Dump (02:00 UTC)
         │
         ▼
[ S3 Standard (Cross-Region Replicated) ] ── (30 Days Retention)
```

### 2.1 Database Backups
- **Continuous Archiving**: Write-Ahead Logging (WAL) shipped every 5 minutes to cross-region S3 storage with versioning enabled.
- **Nightly Full Snapshots**: `pg_dump` compressed format executed automatically at 02:00 UTC, validated with checksums, and encrypted with AES-256-GCM.
- **Retention Schedule**:
  - Hourly WAL segments: 7 days.
  - Daily backups: 30 days.
  - Monthly archives: 12 months.

### 2.2 Object Storage Backups
- Customer room photographs and high-resolution artwork originals stored in S3 with **Cross-Region Replication (CRR)** enabled to a secondary geographic region (e.g., primary `us-east-1`, replica `eu-west-1`).
- S3 Object Lock and bucket versioning protect against accidental deletion or ransomware modification.

---

## 3. Disaster Scenarios & Recovery Procedures

### Scenario A: Accidental Data Corruption or Deletion
1. Isolate the affected database instance.
2. Provision a standby staging database instance.
3. Perform Point-In-Time Recovery (PITR) to timestamp `T - 5 minutes` before corruption occurred:
   ```bash
   pg_restore -d a_for_art_recovery /backups/daily_snapshot.dump
   # Replay WAL logs up to target timestamp
   ```
4. Verify table integrity (`users`, `artworks`, `orders`, `transactions`).
5. Re-point application connection string and resume traffic.

### Scenario B: Cloud Availability Zone (AZ) Outage
- Infrastructure deployed across multi-AZ topology.
- Kubernetes / ECS automatically reschedules frontend and API pods into healthy AZs.
- PostgreSQL managed instance triggers automated synchronous failover to standby replica in healthy AZ within 60 seconds.

### Scenario C: Complete Regional Outage
1. Activate Secondary Region Infrastructure via Terraform:
   ```bash
   cd infrastructure/deployment/terraform/eu-west-1
   terraform apply -var="primary_outage=true"
   ```
2. Promote cross-region read-replica to primary PostgreSQL instance.
3. Update Route53 / Cloudflare DNS records to direct apex domain traffic to secondary region ALB.
4. Verify end-to-end functionality using synthetic health checks.
5. Notify stakeholders via status page update.

---

## 4. Disaster Recovery Testing & Drills

- **Schedule**: Bi-annual simulated disaster drill (every 6 months).
- **Verification Checklist**:
  - [ ] Restore database snapshot into isolated sandbox.
  - [ ] Execute automated API test suite (`pytest apps/api/tests/test_api.py`) against restored database.
  - [ ] Verify image asset retrieval from replicated S3 bucket.
  - [ ] Validate order sequence numbering and transaction consistency.
  - [ ] Measure exact elapsed recovery time against RTO target.

