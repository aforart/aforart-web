import {
  Artwork,
  Artist,
  Collection,
  Cart,
  CartItem,
  Order,
  Commission,
} from "../types";
import {
  ALL_CURATED_WORKS,
  PRABAKARAN_ARTIST_PROFILE,
  PRABAKARAN_ARTWORKS,
  SUTHARTH_ARTIST_PROFILE,
  SUTHARTH_ARTWORKS,
  SURWEESH_ARTIST_PROFILE,
} from "./curatedWorks";

const CART_STORAGE_KEY = "afa_local_cart";
const ORDERS_STORAGE_KEY = "afa_local_orders";

const DEFAULT_COLLECTIONS: Collection[] = [
  {
    id: "prabhakaran-archive",
    title: "Prabhakaran Swaminathan — Three Decades of Practice",
    slug: "prabhakaran-archive",
    tagline: "Paintings, mixed media, and intaglio works from 1993 to present.",
    curatorial_essay:
      "A survey of Prabhakaran Swaminathan's multidisciplinary practice, tracing his trajectory from the Chennai College of Painting (1993) and the foundational Genesis collective through thirty years of unbroken material inquiry.",
    cover_image_url: PRABAKARAN_ARTWORKS[0]?.primary_image_url || "/works/1.jpg",
    is_published: true,
    sort_order: 1,
  },
  {
    id: "sutharth-spatial",
    title: "Sutharth S. Prabakaran — 2X to 1X Spatial Works",
    slug: "sutharth-spatial",
    tagline: "Sculpture, spatial installations, and temporal decelerations.",
    curatorial_essay:
      "Works by Sutharth S. Prabakaran examining temporal retardation, material weight, and contemporary spatial memory.",
    cover_image_url: SUTHARTH_ARTWORKS[0]?.primary_image_url || "/works/sutharth/su-24.jpg",
    is_published: true,
    sort_order: 2,
  },
];

function createEmptyCart(): Cart {
  return {
    id: "local_cart",
    items: [],
    subtotal: 0,
    framing_total: 0,
    estimated_tax: 0,
    grand_total: 0,
    currency: "INR",
  };
}

function readLocalCart(): Cart {
  if (typeof window === "undefined") return createEmptyCart();
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return createEmptyCart();
    return JSON.parse(raw) as Cart;
  } catch {
    return createEmptyCart();
  }
}

function writeLocalCart(cart: Cart): Cart {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      const count = cart.items.reduce((sum, i) => sum + i.quantity, 0);
      localStorage.setItem("afa_cart_count", count.toString());
      window.dispatchEvent(new Event("storage"));
    } catch {}
  }
  return cart;
}

function recalculateCart(items: CartItem[]): Cart {
  const subtotal = items.reduce((sum, i) => sum + i.unit_price * i.quantity, 0);
  const framing_total = items.reduce((sum, i) => sum + i.frame_price * i.quantity, 0);
  return {
    id: "local_cart",
    items,
    subtotal,
    framing_total,
    estimated_tax: 0,
    grand_total: subtotal + framing_total,
    currency: "INR",
  };
}

export const api = {
  // Artworks
  getArtworks: async (params?: { category?: string; search?: string; min_price?: number; max_price?: number }) => {
    let result = [...ALL_CURATED_WORKS];

    if (params?.category && params.category !== "All Works" && params.category !== "All") {
      const cat = params.category;
      if (cat.includes("Prabakaran") || cat.includes("Prabhakaran")) {
        result = result.filter(
          (a) =>
            (a.artist_name?.includes("Prabakaran") || a.artist_name?.includes("Prabhakaran")) &&
            !a.artist_name?.includes("Sutharth")
        );
      } else if (cat.includes("Sutharth")) {
        result = result.filter((a) => a.artist_name?.includes("Sutharth"));
      } else {
        result = result.filter((a) => a.category?.toLowerCase() === cat.toLowerCase());
      }
    }

    if (params?.search && params.search.trim()) {
      const q = params.search.toLowerCase();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.artist_name?.toLowerCase().includes(q) ||
          a.medium?.toLowerCase().includes(q) ||
          a.concept?.toLowerCase().includes(q)
      );
    }

    return result;
  },

  getArtwork: async (slugOrId: string): Promise<Artwork> => {
    const found = ALL_CURATED_WORKS.find((a) => a.slug === slugOrId || a.id === slugOrId);
    if (!found) throw new Error("Artwork not found");
    return found;
  },

  getRelatedArtworks: async (slugOrId: string): Promise<Artwork[]> => {
    const current = ALL_CURATED_WORKS.find((a) => a.slug === slugOrId || a.id === slugOrId);
    return ALL_CURATED_WORKS.filter(
      (a) => a.id !== current?.id && (!current || a.artist_name === current.artist_name)
    ).slice(0, 3);
  },

  // Artists
  getArtists: async (): Promise<Artist[]> => [
    PRABAKARAN_ARTIST_PROFILE,
    SUTHARTH_ARTIST_PROFILE,
    SURWEESH_ARTIST_PROFILE,
  ],

  getArtist: async (slugOrId: string): Promise<Artist> => {
    if (slugOrId.includes("sutharth")) return SUTHARTH_ARTIST_PROFILE;
    if (slugOrId.includes("surweesh") || slugOrId.includes("suweesh")) return SURWEESH_ARTIST_PROFILE;
    if (slugOrId.includes("prabakaran") || slugOrId.includes("prabhakaran") || slugOrId.includes("prabu")) {
      return PRABAKARAN_ARTIST_PROFILE;
    }
    throw new Error("Artist not found");
  },

  getArtistArtworks: async (slugOrId: string): Promise<Artwork[]> => {
    if (slugOrId.includes("sutharth")) return SUTHARTH_ARTWORKS;
    if (slugOrId.includes("surweesh") || slugOrId.includes("suweesh")) return [];
    if (slugOrId.includes("prabakaran") || slugOrId.includes("prabhakaran") || slugOrId.includes("prabu")) {
      return PRABAKARAN_ARTWORKS;
    }
    return [];
  },

  // Collections
  getCollections: async (): Promise<Collection[]> => DEFAULT_COLLECTIONS,

  getCollection: async (slugOrId: string): Promise<Collection> => {
    const found = DEFAULT_COLLECTIONS.find((c) => c.slug === slugOrId || c.id === slugOrId);
    return found || DEFAULT_COLLECTIONS[0];
  },

  getCollectionArtworks: async (slugOrId: string): Promise<Artwork[]> => {
    if (slugOrId.includes("sutharth")) return SUTHARTH_ARTWORKS;
    if (slugOrId.includes("prabakaran") || slugOrId.includes("prabhakaran")) return PRABAKARAN_ARTWORKS;
    return ALL_CURATED_WORKS;
  },

  // Local Cart (Frontend-only)
  getCart: async (): Promise<Cart> => readLocalCart(),

  addToCart: async (artworkId: string, frameSelection = "none", quantity = 1): Promise<Cart> => {
    const cart = readLocalCart();
    const artwork = ALL_CURATED_WORKS.find((a) => a.id === artworkId || a.slug === artworkId);
    if (!artwork) return cart;

    const existing = cart.items.find(
      (i) => i.artwork_id === artwork.id && i.frame_selection === frameSelection
    );

    if (existing) {
      existing.quantity += quantity;
      existing.line_total = (existing.unit_price + existing.frame_price) * existing.quantity;
    } else {
      cart.items.push({
        id: `${artwork.id}_${frameSelection}`,
        artwork_id: artwork.id,
        artwork_title: artwork.title,
        artwork_image_url: artwork.primary_image_url,
        artist_name: artwork.artist_name || "Prabhakaran Swaminathan",
        unit_price: artwork.price,
        frame_selection: frameSelection,
        frame_price: 0,
        quantity,
        line_total: artwork.price * quantity,
      });
    }

    return writeLocalCart(recalculateCart(cart.items));
  },

  removeFromCart: async (itemId: string): Promise<Cart> => {
    const cart = readLocalCart();
    const nextItems = cart.items.filter((i) => i.id !== itemId);
    return writeLocalCart(recalculateCart(nextItems));
  },

  checkout: async (checkoutData: any): Promise<Order> => {
    const cart = readLocalCart();
    const order: Order = {
      id: `ord_${Date.now()}`,
      order_number: `AFA-${Math.floor(100000 + Math.random() * 900000)}`,
      subtotal: cart.subtotal,
      framing_fee: cart.framing_total,
      shipping_fee: 0,
      tax_amount: 0,
      total_amount: cart.grand_total,
      currency: cart.currency,
      status: "confirmed",
      shipping_address: checkoutData?.shipping_address || {},
      created_at: new Date().toISOString(),
    };

    if (typeof window !== "undefined") {
      try {
        const orders = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || "[]");
        orders.push(order);
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
      } catch {}
    }

    writeLocalCart(createEmptyCart());
    return order;
  },

  getOrder: async (idOrNumber: string): Promise<Order> => {
    if (typeof window !== "undefined") {
      try {
        const orders: Order[] = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || "[]");
        const found = orders.find((o) => o.id === idOrNumber || o.order_number === idOrNumber);
        if (found) return found;
      } catch {}
    }
    throw new Error("Order not found");
  },

  // Commissions & Enquiries (handled via FormSubmit on client)
  submitCommission: async (data: any): Promise<Commission> => ({
    id: `comm_${Date.now()}`,
    client_name: data?.client_name || "",
    client_email: data?.client_email || "",
    project_type: data?.project_type || "Architectural Wall Mural",
    space_type: data?.space_type || "Residential",
    location: data?.location || "Chennai",
    wall_dimensions: data?.wall_dimensions || "",
    reference_photos: [],
    budget_range: data?.budget_range || "On Request",
    timeline_expectation: data?.timeline_expectation || "2-3 Months",
    description: data?.description || "",
    status: "submitted",
    currency: "INR",
    created_at: new Date().toISOString(),
  }),

  submitEnquiry: async (data: any) => ({ status: "ok", data }),

  // Auth (static placeholder for frontend-only mode)
  login: async (email: string, _password: string) => ({
    access_token: "frontend_session",
    role: "patron",
    full_name: "Curatorial Patron",
    user: { email, name: "Curatorial Patron", role: "patron" },
  }),

  register: async (data: any) => ({
    access_token: "frontend_session",
    role: "patron",
    full_name: data?.name || "Patron",
    user: { email: data?.email || "", name: data?.name || "Patron", role: "patron" },
  }),

  getMe: async () => ({ email: "aforart.official@gmail.com", name: "A FOR ART", role: "curator" }),

  // Admin (static frontend summary)
  getAdminDashboard: async () => ({
    kpis: {
      active_inventory: ALL_CURATED_WORKS.length,
      pending_commissions: 0,
      total_orders: 0,
      monthly_revenue: 0,
    },
  }),
  getAdminCommissions: async (): Promise<Commission[]> => [],
  updateCommission: async (_id: string, data: any): Promise<Commission> => data,
  getAdminOrders: async () => [],
  getAdminAuditLogs: async () => [],
};
