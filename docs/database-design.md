# A FOR ART — Relational Database Design

**Database Engine:** PostgreSQL 16+ (Local dev / testing compatible with SQLite via SQLAlchemy dialect abstraction)  
**ORM:** SQLAlchemy 2.x  
**Identifier Strategy:** UUIDv4 String (36 chars)  

---

## 1. Entity Relationship Model

```mermaid
erDiagram
    users ||--o| user_profiles : "has"
    users ||--o{ gallery_projects : "owns"
    users ||--o{ commissions : "submits"
    users ||--o{ orders : "places"
    users ||--o| carts : "maintains"

    artists ||--o{ artworks : "creates"
    artists ||--o{ commissions : "assigned_to"

    artwork_categories ||--o{ artworks : "classifies"

    collections ||--o{ collection_items : "contains"
    artworks ||--o{ collection_items : "included_in"

    gallery_projects ||--o{ gallery_artwork_placements : "contains"
    artworks ||--o{ gallery_artwork_placements : "placed_in"
    gallery_projects ||--o{ share_tokens : "generates"

    carts ||--o{ cart_items : "holds"
    artworks ||--o{ cart_items : "references"

    orders ||--o{ order_items : "contains"
    artworks ||--o{ order_items : "historical_reference"
    orders ||--o{ payments : "settles"
```

---

## 2. Table Specifications

### 2.1 Identity & Access
- `users`: `id`, `email` (UNIQUE), `hashed_password`, `full_name`, `role` (customer, artist, curator, admin, superadmin), `is_active`, `is_verified`, `created_at`, `updated_at`.
- `user_profiles`: `id`, `user_id` (FK -> users.id, UNIQUE, CASCADE), `phone`, `bio`, `avatar_url`, `preferred_currency`, `marketing_consent`.

### 2.2 Art Catalog
- `artists`: `id`, `name`, `slug` (UNIQUE, INDEX), `discipline`, `credentials`, `bio`, `statement`, `manifesto`, `portrait_url`, `followers_count`, `exhibitions` (JSON), `is_published`, `is_featured`, `sort_order`.
- `artwork_categories`: `id`, `name` (UNIQUE), `slug` (UNIQUE, INDEX), `description`.
- `artworks`: `id`, `title`, `slug` (UNIQUE, INDEX), `artist_id` (FK -> artists.id), `category_id`, `category`, `medium`, `dimensions`, `width_cm`, `height_cm`, `orientation`, `concept`, `description`, `creation_process`, `ai_involvement`, `year`, `primary_image_url`, `price`, `currency`, `edition`, `availability` (available, reserved, sold, inquire_only), `publication_status`, `is_featured`, `certificate_reference`, `provenance_notes`.
- `collections`: `id`, `title`, `slug` (UNIQUE, INDEX), `tagline`, `curatorial_essay`, `cover_image_url`, `is_published`, `sort_order`.
- `collection_items`: `id`, `collection_id` (FK -> collections.id, CASCADE), `artwork_id` (FK -> artworks.id, CASCADE), `sort_order`.

### 2.3 Room Visualizer (Your Gallery)
- `gallery_projects`: `id`, `user_id` (FK -> users.id, NULLABLE), `session_id` (INDEX), `title`, `room_image_url`, `room_width_px`, `room_height_px`, `wall_polygon` (JSON), `rendered_preview_url`, `is_private` (DEFAULT TRUE).
- `gallery_artwork_placements`: `id`, `project_id` (FK -> gallery_projects.id, CASCADE), `artwork_id` (FK -> artworks.id), `x_norm`, `y_norm`, `scale`, `rotation_deg`, `frame_type`, `shadow_intensity`.
- `share_tokens`: `id`, `token` (UNIQUE, INDEX), `project_id` (FK -> gallery_projects.id, CASCADE), `expires_at`, `is_revoked`, `view_count`.

### 2.4 Murals & Custom Commissions
- `commissions`: `id`, `user_id` (FK -> users.id, NULLABLE), `assigned_artist_id` (FK -> artists.id, NULLABLE), `gallery_project_id` (FK -> gallery_projects.id, NULLABLE), `client_name`, `client_email`, `client_phone`, `organization`, `project_type`, `space_type`, `location`, `wall_dimensions`, `reference_photos` (JSON), `artistic_preferences`, `budget_range`, `timeline_expectation`, `description`, `status` (NEW, REVIEWING, DISCUSSION, QUOTED, APPROVED, IN PROGRESS, COMPLETED, REJECTED), `quoted_amount`, `currency`, `internal_notes`.
- `enquiries`: `id`, `name`, `email`, `phone`, `subject`, `category`, `artwork_id` (FK -> artworks.id, NULLABLE), `message`, `status`.

### 2.5 Commerce & Orders
- `carts`: `id`, `user_id` (FK -> users.id, UNIQUE, NULLABLE), `session_id` (UNIQUE, INDEX, NULLABLE).
- `cart_items`: `id`, `cart_id` (FK -> carts.id, CASCADE), `artwork_id` (FK -> artworks.id, CASCADE), `quantity`, `frame_selection`, `custom_notes`.
- `orders`: `id`, `order_number` (UNIQUE, INDEX), `user_id` (FK -> users.id, NULLABLE), `guest_email`, `guest_name`, `guest_phone`, `subtotal`, `framing_fee`, `shipping_fee`, `tax_amount`, `total_amount`, `currency`, `status` (PENDING, PAID, PROCESSING, SHIPPED, DELIVERED, CANCELLED, REFUNDED), `tracking_number`, `shipping_carrier`, `shipping_address` (JSON), `billing_address` (JSON).
- `order_items`: `id`, `order_id` (FK -> orders.id, CASCADE), `artwork_id`, `artwork_title`, `artist_name`, `unit_price`, `frame_selection`, `frame_price`, `quantity`.
- `payments`: `id`, `order_id` (FK -> orders.id, CASCADE), `provider`, `transaction_id` (UNIQUE, INDEX), `amount`, `currency`, `status`, `idempotency_key` (UNIQUE, INDEX).

### 2.6 Cryptographic Audit Trails
- `audit_logs`: `id`, `actor_id`, `actor_email`, `action` (INDEX), `resource_type` (INDEX), `resource_id` (INDEX), `ip_address`, `changes` (JSON), `notes`, `created_at`.

