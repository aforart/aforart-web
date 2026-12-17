# Scalability & Performance Engineering

## 1. Workload Profiling & Traffic Patterns

The platform experiences distinct workload categories:

1. **Read-Heavy Catalog Browsing**: High concurrent requests, low computational intensity, highly cacheable at CDN edge.
2. **Compute-Intensive Room Visualization**: Heavy matrix operations (quadrilateral homography, affine warping, Gaussian shadow blur) via OpenCV/Pillow.
3. **Transaction-Critical Commerce**: Low frequency, high consistency, atomic database transactions for inventory locking and payment reconciliation.

---

## 2. Stateless Backend Architecture

FastAPI services are completely stateless:
- **Session State**: Signed JWT access tokens stored client-side in secure HTTP-only cookies or authorization headers.
- **Temporary State**: Stored in Redis (cart caches, rate-limit counters, visualization tokens).
- **Horizontal Pod Autoscaling (HPA)**:
  - Metric: CPU > 70% or Request Latency P95 > 250ms.
  - Scale range: 2 min instances to 10 max instances per availability zone.

---

## 3. Database Scaling & Optimization

### 3.1 Connection Pooling
- Handled by SQLAlchemy 2.x async engine:
  ```python
  engine = create_async_engine(
      DATABASE_URL,
      pool_size=20,
      max_overflow=10,
      pool_timeout=30,
      pool_recycle=1800,
      pool_pre_ping=True
  )
  ```
- Combined with PgBouncer connection multiplexer in front of PostgreSQL.

### 3.2 Read/Write Splitting
- Primary instance receives all `INSERT`, `UPDATE`, `DELETE`, and financial `SELECT ... FOR UPDATE` transactions.
- Read-replicas receive public artwork catalog queries, artist directory listings, and collection queries.

### 3.3 Query Optimization & Indexing Strategy
- Multi-column composite indexes on `artworks(category, status, created_at DESC)`.
- Full-text search gin indexes on `to_tsvector('english', title || ' ' || description)`.
- Unique indexes on natural slugs and foreign keys.
- Cursor-based and keyset pagination for infinite-scroll gallery browsing to prevent costly `OFFSET` scan degradation.

---

## 4. Multi-Tier Caching Architecture

```text
Browser Cache (Cache-Control: public, max-age=31536000, immutable for static assets)
       │
       ▼
Cloudflare CDN Edge Cache (HTML SSR pages, optimized WebP/AVIF images)
       │
       ▼
Next.js Data Cache / ISR (Catalog listings revalidated every 60s)
       │
       ▼
Redis In-Memory Cache (Serialized Artwork & Artist JSON models, 300s TTL)
       │
       ▼
PostgreSQL Primary & Read-Replicas
```

### Cache Invalidation Hooks
- When an artwork status changes (e.g. from `AVAILABLE` to `SOLD`), an event emitter invalidates:
  1. Redis key `artwork:{id}` and `artwork:slug:{slug}`.
  2. Next.js cache tag `artworks` via `revalidateTag('artworks')`.
  3. Edge CDN cache for the specific artwork slug.

---

## 5. Asynchronous Background Task Scaling

- Image processing and perspective composite rendering are offloaded from HTTP request threads to Celery workers backed by Redis.
- Worker concurrency configured with `prefork` pool scaled according to physical CPU cores.
- S3 upload pipeline leverages multipart parallel uploads for high-resolution 50MB+ artwork TIFF/RAW files.

---

## 6. Frontend Performance & Core Web Vitals

- **LCP (Largest Contentful Paint)**: Artwork hero images loaded using `next/image` with `priority`, responsive `sizes`, and WebP/AVIF compression. Target: `< 1.2s`.
- **FID / INP (Interaction to Next Paint)**: Heavy 3D Three.js canvas initialized dynamically using `next/dynamic({ ssr: false })` to avoid blocking main thread hydration. Target: `< 50ms`.
- **CLS (Cumulative Layout Shift)**: Aspect-ratio bounding boxes reserved on all product cards and room frames. Target: `0.00`.

