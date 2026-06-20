# Lemon Team Moving

![App Preview](https://imgix.cosmicjs.com/da736bc0-6c8a-11f1-a7b1-a329933c1eaf-autopilot-photo-1558036117-15d82a90b9b1-1781947905141.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, high-converting, SEO-optimized moving company website for **Lemon Team Moving** — a trusted NYC moving company with 8+ years of experience serving New York City, Westchester County, and New Rochelle. Built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🍋 Clean white design with lemon yellow accents and modern typography
- 📱 Mobile-first responsive layout that's fast and accessible
- 🛠️ Dynamic Services pages powered by your Cosmic content
- 📍 Locations pages targeting NYC, Westchester County, and New Rochelle
- ⭐ Testimonials section with star ratings
- 📋 Case Studies showcasing successful moves
- 👤 Team Members with photos and bios
- 🔝 Sticky header with CTA and floating "Get Free Quote" button
- ❓ SEO-optimized FAQ section with FAQ schema markup
- 🔍 SEO-optimized metadata throughout

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a365d855b2ac5cef3df9433&clone_repository=6a365eb95b2ac5cef3df9487)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a professional services company with services offered, team members (including photos and bios), case studies, and client testimonials."

### Code Generation Prompt

> Build a Next.js application for a company website called "My Company". The content is managed in Cosmic CMS with the following object types: services, team-members, case-studies, testimonials, locations. Create a beautiful, modern, responsive design with a homepage and pages for each content type. (Lemon Team Moving — a modern, high-converting, SEO-optimized moving company website with sticky header, floating Get Free Quote button, hero, credibility badges, about, services, locations, why-choose-us, testimonials, and FAQ sections.)

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) or Node.js 18+
- A Cosmic account and bucket

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up environment variables (these are provided automatically when cloning via Cosmic):

```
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

// Fetch all services
const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single location
const { object: location } = await cosmic.objects
  .findOne({ type: 'locations', slug: 'manhattan-movers' })
  .depth(1)
```

## Cosmic CMS Integration

This application leverages your existing Cosmic content structure:

- **Services** — service name, icon, description, content, featured image
- **Team Members** — name, role, bio, photo
- **Case Studies** — title, location, summary, content, image
- **Testimonials** — customer name, rating, quote, location, service used
- **Locations** — location name, SEO description, image

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel** — Connect your repository and add the environment variables in the project dashboard.
- **Netlify** — Set the build command to `bun run build` and add the environment variables.

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform's environment variables.
<!-- README_END -->