import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

export const siteSettings = sqliteTable("site_settings", {
  key: text("key").primaryKey(),
  valueJson: text("value_json").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  username: text("username").notNull().unique(),
  phone: text("phone").default(""),
  company: text("company").default(""),
  vesselName: text("vessel_name").default(""),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("member"), // 'admin' | 'member'
  loyaltyPoints: integer("loyalty_points").notNull().default(0),
  createdAt: text("created_at").notNull(),
});

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  wpId: integer("wp_id"),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  sku: text("sku").default(""),
  brand: text("brand").notNull().default("Marinsis"),
  primaryCategory: text("primary_category").notNull().default("Seyir Sistemleri"),
  categoriesJson: text("categories_json").notNull().default("[]"),
  shortDescription: text("short_description").default(""),
  descriptionHtml: text("description_html").default(""),
  specsJson: text("specs_json").notNull().default("[]"),
  coverImage: text("cover_image").default(""),
  galleryJson: text("gallery_json").notNull().default("[]"),
  price: real("price"),
  currency: text("currency").notNull().default("EUR"),
  status: text("status").notNull().default("active"), // 'active' | 'out_of_stock' | 'on_request' | 'archived'
  featured: integer("featured").notNull().default(0),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const services = sqliteTable("services", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  wpId: integer("wp_id"),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  parentSlug: text("parent_slug").default(""),
  pillarTitle: text("pillar_title").notNull().default("Hizmetlerimiz"),
  shortDescription: text("short_description").default(""),
  contentHtml: text("content_html").default(""),
  coverImage: text("cover_image").default(""),
  iconName: text("icon_name").default("Compass"),
  featuresJson: text("features_json").notNull().default("[]"),
  sortOrder: integer("sort_order").notNull().default(0),
  status: text("status").notNull().default("active"),
  createdAt: text("created_at").notNull(),
});

export const projects = sqliteTable("projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  wpId: integer("wp_id"),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  clientName: text("client_name").default(""),
  vesselType: text("vessel_type").default("Motoryat"),
  vesselName: text("vessel_name").default(""),
  projectDate: text("project_date").default(""),
  location: text("location").default("Bodrum / Muğla"),
  summary: text("summary").default(""),
  contentHtml: text("content_html").default(""),
  coverImage: text("cover_image").default(""),
  galleryJson: text("gallery_json").notNull().default("[]"),
  systemsJson: text("systems_json").notNull().default("[]"),
  status: text("status").notNull().default("active"),
  featured: integer("featured").notNull().default(0),
  createdAt: text("created_at").notNull(),
});

export const galleryAlbums = sqliteTable("gallery_albums", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  category: text("category").notNull().default("Denizcilik"),
  description: text("description").default(""),
  coverImage: text("cover_image").default(""),
  photosJson: text("photos_json").notNull().default("[]"),
  sortOrder: integer("sort_order").notNull().default(0),
  status: text("status").notNull().default("active"),
  createdAt: text("created_at").notNull(),
});

export const partnerBrands = sqliteTable("partner_brands", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  logoUrl: text("logo_url").notNull(),
  category: text("category").default("Marine Electronics"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const quotes = sqliteTable("quotes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  quoteNo: text("quote_no").notNull().unique(),
  userId: integer("user_id"),
  vesselType: text("vessel_type").notNull(),
  vesselLength: text("vessel_length").default(""),
  marinaLocation: text("marina_location").default(""),
  systemsJson: text("systems_json").notNull().default("[]"),
  preferredBrandsJson: text("preferred_brands_json").notNull().default("[]"),
  cartItemsJson: text("cart_items_json").notNull().default("[]"),
  timeline: text("timeline").default(""),
  notes: text("notes").default(""),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  company: text("company").default(""),
  kvkkAccepted: integer("kvkk_accepted").notNull().default(1),
  status: text("status").notNull().default("new"), // 'new' | 'reviewing' | 'quoted' | 'approved' | 'archived'
  adminOfferNote: text("admin_offer_note").default(""),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const contactMessages = sqliteTable("contact_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").default(""),
  subject: text("subject").default("Genel Bilgi"),
  message: text("message").notNull(),
  kvkkAccepted: integer("kvkk_accepted").notNull().default(1),
  status: text("status").notNull().default("unread"), // 'unread' | 'read' | 'replied'
  createdAt: text("created_at").notNull(),
});
