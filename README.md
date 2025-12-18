# He## Features

- **Premium Design**: Modern, luxurious aesthetic with clean typography and elegant visuals
- **Complete Product Catalog**: 30 products across 10 exclusive collections
- **Individual Product Pages**: Dedicated pages for each product with detailed information
- **Contact Integration**: Email contact form with Resend API integration
- **SEO Optimized**: Meta tags, Open Graph, Twitter Cards, JSON-LD structured data
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Performance Optimized**: Static generation and optimized imageseak — Premium Teak Furniture Website

A premium Next.js website for Hendrick Teak, showcasing high-end outdoor teak furniture with a focus on craftsmanship, sustainability, and timeless design.

## Features

- **Premium Design**: Modern, luxurious aesthetic with clean typography and elegant visuals
- **Complete Product Catalog**: 30 products across 10 exclusive collections
- **Contact Integration**: Email contact form with Resend API integration
- **SEO Optimized**: Meta tags, Open Graph, Twitter Cards, and JSON-LD structured data
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Performance Optimized**: Static generation and optimized images

## Tech Stack

- **Framework**: Next.js 14.1.2 with React 18
- **Styling**: Tailwind CSS with custom design system
- **Email**: Resend API for contact form
- **Typography**: Playfair Display (headings) + Inter (body)
- **Icons**: Custom SVG icons and emoji accents

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run production build locally
npm start
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run start` - Run production build locally
- `npm run test` - Verify all product images exist
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Project Structure

```
├── components/          # Reusable React components
├── data/               # Product data and configuration
├── pages/              # Next.js pages and API routes
├── public/             # Static assets and images
├── scripts/            # Build and utility scripts
└── styles/             # Global styles and Tailwind config
```

## Design System

- **Colors**: Warm teak tones (#b0782c, #7a4d1a) with gold accents
- **Typography**: Premium font pairing for luxury feel
- **Spacing**: Consistent Tailwind-based spacing system
- **Shadows**: Glass-like card shadows for modern elegance

## SEO & Social Media

- Comprehensive meta tags for search engines
- Open Graph tags for Facebook sharing
- Twitter Card support
- JSON-LD structured data for Google
- Canonical URLs and proper meta descriptions

## Contact System

The contact form integrates with Resend API to send emails. Configure your API key in environment variables:

```env
RESEND_API_KEY=your_api_key_here
```

Update the email addresses in `pages/api/contact.js` for production use.

## Deployment

Ready for deployment on Vercel, Netlify, or any Node.js hosting platform. The site uses static generation for optimal performance.

## Notes

- This is a quote-only website (no e-commerce checkout)
- Product inquiries automatically pre-fill the contact form
- All product images are verified present via the test script
- Focus on premium user experience and brand storytelling
