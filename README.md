# Budget Inn Bellevue

![App Preview](https://imgix.cosmicjs.com/0840f9e0-6e49-11f1-a7b1-a329933c1eaf-autopilot-photo-1486312338219-ce68d2c6f44d-1782139537528.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive content-managed website for **Budget Inn Bellevue**, powered by [Cosmic](https://www.cosmicjs.com). This Next.js 16 application dynamically renders your hotel's pages, blog posts, and site settings directly from your Cosmic bucket.

## Features

- 🏨 **Dynamic Homepage** with hero, featured pages, and latest blog posts
- 📄 **Custom Pages** rendered from your Cosmic `pages` content
- 📝 **Blog** with category filtering and individual post pages
- 🏷️ **Category Pages** to browse posts by topic
- ⚙️ **Global Site Settings** for branding, contact info, and social links
- 📱 **Fully Responsive** mobile-first design with Tailwind CSS
- ⚡ **Server Components** for fast, secure data fetching
- 🔍 **SEO Optimized** with dynamic meta titles and descriptions

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a394a4d5b2ac5cef3dfd1fa&clone_repository=6a394b4a5b2ac5cef3dfd228)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a headless CMS backend with pages, blog posts, and site settings.
>
> User instructions: i have developed one website in google ai studio want to use cosmic as CMS for it"

### Code Generation Prompt

> Build a Next.js application for a content management system called "budget inn bellevue". The content is managed in Cosmic CMS with the following object types: site-settings, pages, categories, blog-posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: i have developed one website in google ai studio want to use cosmic as CMS for it

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs) - Headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (or Node.js 18+)
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing `site-settings`, `pages`, `categories`, and `blog-posts` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all blog posts with connected category data
const { objects: posts } = await cosmic.objects
  .find({ type: 'blog-posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single page by slug
const { object: page } = await cosmic.objects
  .findOne({ type: 'pages', slug: 'about' })
  .depth(1)
```

## Cosmic CMS Integration

This application reads from four object types in your Cosmic bucket:

- **site-settings** — global branding, contact email, footer text, social links
- **pages** — custom pages with hero images and rich content
- **categories** — blog post categories
- **blog-posts** — articles with featured images, authors, and categories

All data is fetched server-side using the Cosmic SDK with the `depth` parameter to resolve connected objects. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project into [Vercel](https://vercel.com)
3. Add your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Connect your repository to [Netlify](https://netlify.com)
2. Set build command to `bun run build`
3. Add your environment variables
4. Deploy

<!-- README_END -->