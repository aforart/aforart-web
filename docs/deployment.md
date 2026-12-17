# Deployment Guide

## 1. Overview & Deployment Topologies

The A FOR ART platform supports two primary deployment topologies:
1. **Local & Staging Environment**: Unified orchestration via Docker Compose (`docker-compose.yml`).
2. **Production Cloud Environment**: Containerized micro-services orchestrated on Kubernetes / AWS ECS / Google Cloud Run, with managed PostgreSQL, Redis, and S3 object storage.

---

## 2. Environment Variables & Configuration

Refer to [`.env.example`](../.env.example) for the complete reference. Critical variables:

```bash
# Application
ENVIRONMENT=production
DEBUG=false
SECRET_KEY=generate_with_openssl_rand_hex_32

# Database
DATABASE_URL=postgresql+asyncpg://a_art_user:strong_password@postgres:5432/a_for_art_db

# Redis
REDIS_URL=redis://redis:6379/0

# Object Storage
S3_ENDPOINT_URL=https://s3.amazonaws.com
S3_BUCKET_NAME=a-for-art-media
S3_ACCESS_KEY_ID=AKIA...
S3_SECRET_ACCESS_KEY=...
S3_REGION=us-east-1

# Payments
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
RAZORPAY_KEY_ID=rzp_live_...
RAZORPAY_KEY_SECRET=...

# Frontend Public Config
NEXT_PUBLIC_API_URL=https://api.aforart.com
NEXT_PUBLIC_APP_URL=https://aforart.com
```

---

## 3. Local Development Deployment

### Prerequisites
- Docker Engine >= 24.0.0
- Docker Compose >= 2.20.0
- Node.js >= 20.0.0, Python >= 3.10

### Quick Start
```bash
# 1. Clone repository
git clone https://github.com/a-for-art/platform.git
cd platform

# 2. Copy environment file
cp .env.example .env

# 3. Spin up full stack (Postgres, Redis, FastAPI, Next.js, Celery Worker)
docker compose up -d --build

# 4. Run database migrations & seed authentic Gallery Veda data
docker compose exec api python scripts/seed_db.py

# 5. Access services
# Frontend:  http://localhost:3000
# Backend API: http://localhost:8000/api/v1
# Swagger Docs: http://localhost:8000/docs
```

---

## 4. Production CI/CD Pipeline

The automated deployment pipeline runs via GitHub Actions (`.github/workflows/deploy.yml`):

```text
[ Git Push to main ]
        │
        ├──► 1. Run Linting (ESLint, Flake8, Black)
        ├──► 2. Run Backend Tests (pytest apps/api/tests -v)
        ├──► 3. Run Frontend Build (npm --prefix apps/web run build)
        │
        ▼ (All Checks Pass)
 4. Build Docker Images (multi-stage, scratch/alpine base)
        │
        ▼
 5. Push to Container Registry (ECR / Artifact Registry)
        │
        ▼
 6. Apply Database Migrations (alembic upgrade head)
        │
        ▼
 7. Blue/Green Rolling Pod Update (Zero Downtime)
        │
        ▼
 8. Run Smoke Tests & Post-Deployment Health Verification
```

---

## 5. Zero-Downtime Deployment & Database Migration Strategy

To avoid downtime during database migrations:
1. **Expand-Contract Pattern**:
   - First release adds new columns or tables as nullable or with defaults without removing legacy columns.
   - Deploy backend code that reads both and writes to new schema.
   - Run background data backfill script.
   - Second release cleans up deprecated columns.
2. **Kubernetes Rolling Update**:
   - `maxSurge: 25%`, `maxUnavailable: 0`.
   - Readiness probes ensure new pods only receive live traffic once warmed up and verified healthy.

---

## 6. Rollback Procedures

If critical errors occur immediately post-deployment:
1. **Frontend / API Rollback**:
   ```bash
   # Kubernetes deployment rollback
   kubectl rollout undo deployment/web-deployment -n aforart
   kubectl rollout undo deployment/api-deployment -n aforart
   ```
2. **Database Migration Downgrade**:
   ```bash
   alembic downgrade -1
   ```
3. **Cache Purge**:
   Flush relevant Redis keys to prevent stale schema deserialization:
   ```bash
   redis-cli -u $REDIS_URL FLUSHDB
   ```

