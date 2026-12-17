export interface Artwork {
  id: string;
  title: string;
  slug: string;
  artist_id?: string;
  artist_name?: string;
  category: string;
  medium: string;
  dimensions: string;
  width_cm: number;
  height_cm: number;
  orientation: "vertical" | "horizontal" | "square";
  concept: string;
  description: string;
  creation_process?: string;
  ai_involvement?: string;
  year: number;
  primary_image_url: string;
  image_variants?: Record<string, any>;
  additional_images?: string[];
  price: number;
  currency: string;
  edition: string;
  availability: "available" | "reserved" | "sold" | "inquire_only";
  publication_status: "published" | "draft" | "archived";
  is_featured: boolean;
  certificate_reference?: string;
  provenance_notes?: string;
}

export interface Artist {
  id: string;
  name: string;
  slug: string;
  discipline: string;
  bio: string;
  statement?: string;
  manifesto?: string;
  portrait_url?: string;
  credentials?: string;
  followers_count: string;
  exhibitions: Array<{ year: string; title: string; venue: string }>;
  contact_email?: string;
  phone?: string;
  is_published: boolean;
  is_featured: boolean;
  sort_order: number;
}

export interface Collection {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  curatorial_essay: string;
  cover_image_url: string;
  is_published: boolean;
  sort_order: number;
}

export interface RoomPreset {
  id: string;
  title: string;
  room_image_url: string;
  width: number;
  height: number;
  wall_polygon: number[][];
}

export interface GalleryPlacement {
  id?: string;
  artwork_id: string;
  artwork_title?: string;
  artwork_image_url?: string;
  artwork_price?: number;
  artwork_dimensions?: string;
  x_norm: number;
  y_norm: number;
  scale: number;
  rotation_deg: number;
  frame_type: "none" | "black_matte" | "natural_oak" | "walnut" | "white_lacquer";
  shadow_intensity: number;
}

export interface GalleryProject {
  id: string;
  title: string;
  room_image_url: string;
  room_width_px: number;
  room_height_px: number;
  wall_polygon: number[][];
  rendered_preview_url?: string;
  is_private: boolean;
  placements: GalleryPlacement[];
}

export interface CartItem {
  id: string;
  artwork_id: string;
  artwork_title: string;
  artwork_image_url: string;
  artist_name: string;
  unit_price: number;
  frame_selection: string;
  frame_price: number;
  quantity: number;
  line_total: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  framing_total: number;
  estimated_tax: number;
  grand_total: number;
  currency: string;
}

export interface Commission {
  id: string;
  client_name: string;
  client_email: string;
  client_phone?: string;
  organization?: string;
  project_type: string;
  space_type: string;
  location: string;
  wall_dimensions: string;
  reference_photos: string[];
  artistic_preferences?: string;
  budget_range: string;
  timeline_expectation: string;
  description: string;
  status: string;
  quoted_amount?: number;
  currency: string;
  created_at: string;
}

export interface Order {
  id: string;
  order_number: string;
  subtotal: number;
  framing_fee: number;
  shipping_fee: number;
  tax_amount: number;
  total_amount: number;
  currency: string;
  status: string;
  tracking_number?: string;
  shipping_carrier?: string;
  shipping_address: Record<string, any>;
  created_at: string;
}

