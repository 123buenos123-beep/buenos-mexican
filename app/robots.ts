export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/'],
    },
    sitemap: 'https://www.buenosmexicanrestaurant.com/sitemap.xml',
  }
}
