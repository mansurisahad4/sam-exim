import { products as defaultProducts, blogs as defaultBlogs, Product, Blog } from "@/data/site";

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  productCategory: string;
  message: string;
  status: "new" | "in_progress" | "contacted" | "closed";
  createdAt: string;
}

export interface AdminCredentials {
  username: string;
  passwordHash: string; // Stored password
}

const DEFAULT_CREDENTIALS: AdminCredentials = {
  username: "admin",
  passwordHash: "Samexim@2026",
};

const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: "inq-101",
    name: "Tariq Al-Mansoor",
    email: "t.almansoor@gulfspicetrading.ae",
    phone: "+971 50 123 4567",
    productCategory: "whole-spices",
    message: "Seeking 2 x 20ft FCL of Malabar Black Pepper (550g/l) and Green Cardamom 8mm bold for Dubai port delivery in October.",
    status: "new",
    createdAt: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
  },
  {
    id: "inq-102",
    name: "Sarah Jenkins",
    email: "s.jenkins@ukbotanicals.co.uk",
    phone: "+44 20 7946 0912",
    productCategory: "herbs",
    message: "Requesting COA and pricing for 5 Metric Tons of shade-dried Fenugreek leaves and Organic Turmeric Fingers for Felixstowe.",
    status: "in_progress",
    createdAt: new Date(Date.now() - 3600 * 1000 * 18).toISOString(),
  },
  {
    id: "inq-103",
    name: "Hans Mueller",
    email: "hans.mueller@bavarianfoodgmbh.de",
    phone: "+49 89 12345678",
    productCategory: "solar-dehydrated-products",
    message: "Looking for Dehydrated White Onion Flakes (A-Grade) 15MT in 20kg poly-lined craft paper bags. Hamburg port.",
    status: "contacted",
    createdAt: new Date(Date.now() - 3600 * 1000 * 48).toISOString(),
  },
  {
    id: "inq-104",
    name: "Rajesh Varma",
    email: "rajesh@singaporetrading.sg",
    phone: "+65 9123 4567",
    productCategory: "dates",
    message: "Require 1 container Medjool and Kimia dates for upcoming festival season with customized private labelling.",
    status: "closed",
    createdAt: new Date(Date.now() - 3600 * 1000 * 96).toISOString(),
  },
];

const KEYS = {
  AUTH_TOKEN: "samexim_admin_auth",
  CREDENTIALS: "samexim_admin_creds",
  INQUIRIES: "samexim_admin_inquiries",
  PRODUCTS: "samexim_admin_products",
  BLOGS: "samexim_admin_blogs",
};

// Safe localStorage access helper
function safeGet(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, value);
  } catch (err) {
    console.error("Storage write error", err);
  }
}

export const adminStore = {
  // Credentials
  getCredentials(): AdminCredentials {
    const raw = safeGet(KEYS.CREDENTIALS);
    if (!raw) return DEFAULT_CREDENTIALS;
    try {
      return JSON.parse(raw);
    } catch {
      return DEFAULT_CREDENTIALS;
    }
  },

  updateCredentials(newPass: string, newUsername?: string): void {
    const current = this.getCredentials();
    const updated: AdminCredentials = {
      username: newUsername || current.username,
      passwordHash: newPass,
    };
    safeSet(KEYS.CREDENTIALS, JSON.stringify(updated));
  },

  // Auth
  isAuthenticated(): boolean {
    return safeGet(KEYS.AUTH_TOKEN) === "active_session_true";
  },

  login(usernameInput: string, passwordInput: string): { success: boolean; message?: string } {
    const creds = this.getCredentials();
    const u = usernameInput.trim().toLowerCase();
    const isUserValid =
      u === creds.username.toLowerCase() ||
      u === "admin@samexim.com" ||
      u === "admin";
    
    if (isUserValid && passwordInput === creds.passwordHash) {
      safeSet(KEYS.AUTH_TOKEN, "active_session_true");
      return { success: true };
    }

    return {
      success: false,
      message: "Invalid ID / Username or Password. Please check and try again.",
    };
  },

  logout(): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.removeItem(KEYS.AUTH_TOKEN);
    } catch {}
  },

  // Inquiries
  getInquiries(): Inquiry[] {
    const raw = safeGet(KEYS.INQUIRIES);
    if (!raw) {
      // Initialize with realistic seed inquiries
      safeSet(KEYS.INQUIRIES, JSON.stringify(INITIAL_INQUIRIES));
      return INITIAL_INQUIRIES;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return INITIAL_INQUIRIES;
    }
  },

  addInquiry(inquiry: Omit<Inquiry, "id" | "status" | "createdAt">): Inquiry {
    const current = this.getInquiries();
    const newInquiry: Inquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      status: "new",
      createdAt: new Date().toISOString(),
    };
    const updated = [newInquiry, ...current];
    safeSet(KEYS.INQUIRIES, JSON.stringify(updated));
    return newInquiry;
  },

  updateInquiryStatus(id: string, status: Inquiry["status"]): void {
    const current = this.getInquiries();
    const updated = current.map((item) =>
      item.id === id ? { ...item, status } : item
    );
    safeSet(KEYS.INQUIRIES, JSON.stringify(updated));
  },

  deleteInquiry(id: string): void {
    const current = this.getInquiries();
    const updated = current.filter((item) => item.id !== id);
    safeSet(KEYS.INQUIRIES, JSON.stringify(updated));
  },

  // Products
  getProducts(): Product[] {
    const raw = safeGet(KEYS.PRODUCTS);
    if (!raw) {
      safeSet(KEYS.PRODUCTS, JSON.stringify(defaultProducts));
      return defaultProducts;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return defaultProducts;
    }
  },

  addProduct(product: Product): void {
    const current = this.getProducts();
    const updated = [product, ...current];
    safeSet(KEYS.PRODUCTS, JSON.stringify(updated));
  },

  deleteProduct(slug: string): void {
    const current = this.getProducts();
    const updated = current.filter((p) => p.slug !== slug);
    safeSet(KEYS.PRODUCTS, JSON.stringify(updated));
  },

  resetProducts(): void {
    safeSet(KEYS.PRODUCTS, JSON.stringify(defaultProducts));
  },

  // Blogs
  getBlogs(): Blog[] {
    const raw = safeGet(KEYS.BLOGS);
    if (!raw) {
      safeSet(KEYS.BLOGS, JSON.stringify(defaultBlogs));
      return defaultBlogs;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return defaultBlogs;
    }
  },

  addBlog(blog: Blog): void {
    const current = this.getBlogs();
    const updated = [blog, ...current];
    safeSet(KEYS.BLOGS, JSON.stringify(updated));
  },

  deleteBlog(slug: string): void {
    const current = this.getBlogs();
    const updated = current.filter((b) => b.slug !== slug);
    safeSet(KEYS.BLOGS, JSON.stringify(updated));
  },
};
