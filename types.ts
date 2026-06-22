// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// File/image metafield shape
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Social links structure (JSON metafield)
export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
  [key: string]: string | undefined;
}

// Site Settings
export interface SiteSettings extends CosmicObject {
  type: 'site-settings';
  metadata: {
    site_name?: string;
    tagline?: string;
    logo?: CosmicImage;
    favicon?: CosmicImage;
    contact_email?: string;
    footer_text?: string;
    social_links?: SocialLinks;
  };
}

// Page
export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    page_title?: string;
    hero_image?: CosmicImage;
    content?: string;
    meta_title?: string;
    meta_description?: string;
    published?: boolean;
  };
}

// Category
export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
  };
}

// Blog Post
export interface BlogPost extends CosmicObject {
  type: 'blog-posts';
  metadata: {
    title?: string;
    excerpt?: string;
    content?: string;
    featured_image?: CosmicImage;
    author_name?: string;
    publish_date?: string;
    meta_description?: string;
    category?: Category;
  };
}

// API response type
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isBlogPost(obj: CosmicObject): obj is BlogPost {
  return obj.type === 'blog-posts';
}

export function isPage(obj: CosmicObject): obj is Page {
  return obj.type === 'pages';
}