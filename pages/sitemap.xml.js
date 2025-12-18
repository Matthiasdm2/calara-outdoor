import { products } from '../data/products'

function generateSiteMap() {
  const baseUrl = 'https://calara-outdoor.nl'

  // Get unique collections
  const collections = [...new Set(products.map(product => product.collection).filter(Boolean))]

  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
           xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
           xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
           http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

     <!-- Homepage -->
     <url>
       <loc>${baseUrl}</loc>
       <lastmod>${new Date().toISOString()}</lastmod>
       <changefreq>weekly</changefreq>
       <priority>1.0</priority>
     </url>

     <!-- Over Ons -->
     <url>
       <loc>${baseUrl}/over-ons</loc>
       <lastmod>${new Date().toISOString()}</lastmod>
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
     </url>

     <!-- Contact -->
     <url>
       <loc>${baseUrl}/contact</loc>
       <lastmod>${new Date().toISOString()}</lastmod>
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
     </url>

     <!-- Collectie overzicht -->
     <url>
       <loc>${baseUrl}/collectie</loc>
       <lastmod>${new Date().toISOString()}</lastmod>
       <changefreq>weekly</changefreq>
       <priority>0.9</priority>
     </url>

     <!-- Individuele collecties -->
     ${collections.map(collection => `
     <url>
       <loc>${baseUrl}/collectie/${collection.toLowerCase().replace(/\s+/g, '-')}</loc>
       <lastmod>${new Date().toISOString()}</lastmod>
       <changefreq>weekly</changefreq>
       <priority>0.7</priority>
     </url>
     `).join('')}

     <!-- Producten -->
     ${products.map(product => `
     <url>
       <loc>${baseUrl}/product/${product.id}</loc>
       <lastmod>${new Date().toISOString()}</lastmod>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
       <image:image>
         <image:loc>${baseUrl}${product.images?.[0] || product.image}</image:loc>
         <image:title>${product.name}</image:title>
         <image:caption>${product.description}</image:caption>
       </image:image>
     </url>
     `).join('')}

   </urlset>`
}

export default function SiteMap() {
  // This will be handled by Next.js automatically
}

export async function getServerSideProps({ res }) {
  const sitemap = generateSiteMap()

  res.setHeader('Content-Type', 'text/xml')
  res.write(sitemap)
  res.end()

  return {
    props: {},
  }
}
