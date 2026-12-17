# A FOR ART — Versioned REST API Reference

**Base API Path:** `/api/v1`  
**Authentication:** Bearer JWT Token (`Authorization: Bearer <token>`)  
**Specification Standard:** OpenAPI 3.1.0  
**Interactive Swagger UI:** `/docs`  
**ReDoc Reference:** `/redoc`  

---

## 1. System Endpoints

### `GET /api/v1/health`
- **Summary:** Readiness probe and health check.
- **Auth:** Public
- **Response `200`:**
  ```json
  {
    "status": "healthy",
    "timestamp": 1731475200.0,
    "uptime_seconds": 1240.5,
    "database": "connected",
    "version": "1.0.0",
    "environment": "production-ready"
  }
  ```

---

## 2. Authentication Endpoints

### `POST /api/v1/auth/register`
- **Body:** `{ "email": "user@example.com", "password": "...", "full_name": "...", "phone": "..." }`
- **Response `200`:** `{ "access_token": "...", "token_type": "bearer", "role": "customer", "user_id": "...", "full_name": "..." }`

### `POST /api/v1/auth/login`
- **Body:** `{ "email": "user@example.com", "password": "..." }`
- **Response `200`:** Access token payload.

### `GET /api/v1/auth/me`
- **Auth:** Required (Bearer token)
- **Response `200`:** Current authenticated user profile object.

---

## 3. Artworks & Catalog Endpoints

### `GET /api/v1/artworks`
- **Query Parameters:**
  - `category`: Filter by category slug or name (e.g., `Painting`, `Sculpture`, `Archival Print`)
  - `artist_id`: Filter by artist UUID
  - `orientation`: `vertical`, `horizontal`, `square`
  - `min_price`, `max_price`: Float numeric bounds
  - `search`: Full-text substring query across title, concept, medium, and description
  - `skip`: Pagination offset (default 0)
  - `limit`: Pagination limit (default 24, max 100)
- **Response `200`:** Array of Artwork objects.

### `GET /api/v1/artworks/{slug_or_id}`
- **Response `200`:** Single Artwork detail record including provenance and certificate info.

### `GET /api/v1/artworks/{slug_or_id}/related`
- **Response `200`:** Array of adjacent/curated works.

---

## 4. Artists Endpoints

### `GET /api/v1/artists`
- **Response `200`:** List of published cultural authors.

### `GET /api/v1/artists/{slug_or_id}`
- **Response `200`:** Complete artist profile, biography, statement, manifesto, and credentials.

### `GET /api/v1/artists/{slug_or_id}/artworks`
- **Response `200`:** Artworks authored by the specified artist.

---

## 5. Your Gallery (Room Visualization) Endpoints

### `GET /api/v1/gallery/presets`
- **Response `200`:** Curated architectural room presets with pre-calibrated wall polygons.

### `POST /api/v1/gallery/upload`
- **Content-Type:** `multipart/form-data`
- **Field:** `file` (JPEG, PNG, WebP image up to 15MB)
- **Response `200`:**
  ```json
  {
    "room_image_url": "/uploads/room_uuid.jpg",
    "width": 1920,
    "height": 1080,
    "suggested_wall_polygon": [[288, 162], [1632, 162], [1632, 756], [288, 756]]
  }
  ```

### `POST /api/v1/gallery/projects`
- **Body:** `{ "title": "...", "room_image_url": "...", "room_width_px": 1920, "room_height_px": 1080, "wall_polygon": [...], "placements": [...] }`
- **Response `200`:** Saved project record.

### `POST /api/v1/gallery/render`
- **Content-Type:** `application/x-www-form-urlencoded`
- **Field:** `project_id`
- **Response `200`:** `{ "project_id": "...", "rendered_preview_url": "/uploads/render_uuid.jpg" }`

### `POST /api/v1/gallery/share`
- **Body:** `{ "project_id": "...", "expires_in_days": 30 }`
- **Response `200`:** `{ "token": "...", "share_url": "/your-gallery/shared/...", "expires_at": "..." }`

### `GET /api/v1/gallery/shared/{token}`
- **Response `200`:** Read-only shared room project.

---

## 6. Murals & Custom Commissions Endpoints

### `POST /api/v1/commissions`
- **Body:** `{ "client_name": "...", "client_email": "...", "project_type": "Mural", "space_type": "...", "location": "...", "wall_dimensions": "...", "budget_range": "...", "timeline_expectation": "...", "description": "...", "gallery_project_id": "..." }`
- **Response `200`:** Created commission record with status `NEW`.

### `POST /api/v1/commissions/enquiries`
- **Body:** General press or curatorial inquiry payload.

---

## 7. Commerce & Acquisition Endpoints

### `GET /api/v1/cart`
- **Header:** `X-Session-ID` or `Authorization: Bearer <token>`
- **Response `200`:** Cart with live recalculated subtotal, framing total, taxes, and grand total.

### `POST /api/v1/cart/items`
- **Body:** `{ "artwork_id": "...", "frame_selection": "black_matte", "quantity": 1 }`
- **Response `200`:** Updated cart object.

### `DELETE /api/v1/cart/items/{item_id}`
- **Response `200`:** Updated cart object.

### `POST /api/v1/checkout`
- **Body:** `{ "shipping_address": {...}, "billing_address": {...}, "payment_provider": "mock_gateway" }`
- **Response `200`:** Settled order record with order number (`AFA-XXXXXXXX`).

### `GET /api/v1/orders/{order_id_or_number}`
- **Response `200`:** Confirmed order receipt.

---

## 8. Administrative Back-Office Endpoints

- `GET /api/v1/admin/dashboard` (KPI metrics)
- `POST /api/v1/admin/artworks` (Create artwork)
- `PUT /api/v1/admin/artworks/{id}` (Update price or availability)
- `GET /api/v1/admin/commissions` (Pipeline kanban list)
- `PATCH /api/v1/admin/commissions/{id}` (Update status / quotation)
- `GET /api/v1/admin/orders` (List all customer orders)
- `GET /api/v1/admin/audit-logs` (Cryptographic action log)

