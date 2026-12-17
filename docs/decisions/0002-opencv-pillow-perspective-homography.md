# ADR 0002: OpenCV and Pillow for Quadrilateral Wall Perspective Homography

## Status
Accepted

## Context
The "Your Gallery" signature feature allows prospective collectors and interior designers to upload a photograph of their physical room, define wall boundaries via a quadrilateral (4 arbitrary coplanar points), preview an artwork mapped into realistic perspective, apply physical frames (Oak, Walnut, Black Matte, White Lacquer), adjust realistic drop shadows, and generate high-resolution export composites.

## Decision
We implemented a dual-stage perspective projection pipeline:
1. **Interactive Client Stage**: Next.js Canvas 2D / CSS 3D perspective matrix transform for instantaneous 60fps user interaction and corner dragging.
2. **Authoritative Backend Stage**: OpenCV (`cv2.getPerspectiveTransform`, `cv2.warpPerspective`) paired with Pillow Gaussian blur shadow synthesis and boundary compositing.

## Rationale
- OpenCV provides numerically stable, high-performance homography calculation and bilinear/bicubic interpolation that preserves fine artwork brushwork.
- Client-side canvas allows drag-and-drop handles without network latency; server-side rendering guarantees color-managed, high-resolution rendering suitable for archival review and PDF generation.

## Consequences
- Requires OpenCV (`opencv-python-headless`) and Pillow in the Python runtime.
- Background worker (Celery) offloads composite rendering to prevent blocking API event loops.

