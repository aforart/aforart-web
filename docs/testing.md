# Testing Strategy & Quality Assurance

## 1. Testing Philosophy & Test Pyramid

The A FOR ART platform employs a rigorous multi-tier testing strategy ensuring data consistency, mathematical accuracy in room perspective projections, secure financial transactions, and responsive visual fidelity.

```text
               /\
              /  \     End-to-End Tests (Playwright)
             /    \    - Critical purchase flows, Room upload & share
            /──────\
           /        \   Integration & Contract Tests (Pytest, Supertest)
          /          \  - API endpoints, RBAC, DB transactions, Homography
         /────────────\
        /              \ Unit Tests (Pytest, Vitest)
       /                \ - Geometry algorithms, Tax calculations, Schemas
      /──────────────────\
```

---

## 2. Backend Automated Testing (Pytest)

### 2.1 Scope & Coverage
Located in `apps/api/tests/test_api.py`. Covers:
- System health probes (`/api/v1/health`).
- User registration, authentication, and JWT verification.
- RBAC permissions (Collector, Artist, Admin roles).
- Artwork catalog listing, filtering, and single-item retrieval.
- Perspective homography mathematical matrix transformations and room composite rendering.
- Server-side price calculation, tax computation, and order placement transactions.
- Mural commission submission pipeline.
- Administrative back-office reporting and KPI aggregation.

### 2.2 Execution
```bash
# Run test suite with verbose output
pytest apps/api/tests/test_api.py -v

# Run with test coverage report
pytest --cov=apps/api/app --cov-report=term-missing apps/api/tests/
```

---

## 3. Frontend Testing (Vitest & Component Verification)

### 3.1 Scope
Located in `apps/web/tests/`:
- UI Component rendering with Tailwind token classes.
- Navigation link integrity and route resolution.
- Canvas perspective homography drag-point calculations.
- Shopping cart state persistence and recalculation logic.
- Responsive breakpoints and layout stability across desktop, tablet, and mobile.

### 3.2 Execution
```bash
npm --prefix apps/web test
```

---

## 4. End-to-End & Acceptance Testing (Playwright)

### 4.1 Critical User Journeys Tested
1. **Art Discovery to Cart**:
   - User searches for artwork -> views detail page -> selects "Walnut" frame -> adds to cart -> views cart with dynamic tax breakdown.
2. **Your Gallery Experience**:
   - User navigates to `/your-gallery` -> uploads mock room photo -> selects artwork -> drags quadrilateral corner handles -> adjusts shadow intensity -> renders high-res preview -> generates revocable share token -> opens share link in incognito mode.
3. **Mural & Commission Inquiry**:
   - User navigates to `/commissions/new` -> fills space dimensions and timeline -> submits inquiry -> verifies confirmation message -> admin logs in to `/admin` and sees commission in review queue.

---

## 5. Security & Vulnerability Auditing

- **Static Analysis (SAST)**:
  - `bandit -r apps/api/app` (Python security vulnerabilities).
  - `npm audit --audit-level=high` (JavaScript package CVE scan).
- **Dependency Vulnerability Scanning**: Automated GitHub Dependabot scanning.
- **Secret Scanning**: Pre-commit hooks (`gitleaks`) preventing API keys or private certificates from entering git history.

---

## 6. Performance & Load Testing

- **Load Testing Tool**: Locust / k6.
- **Scenarios**:
  - 100 concurrent virtual users browsing artwork catalog (target: 99% requests `< 150ms`).
  - 20 concurrent homography composite image renderings (target: median completion `< 1200ms`).
  - 50 concurrent checkout transitions with zero race conditions on inventory reservation.

