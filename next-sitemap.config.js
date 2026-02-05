/** @type {import('next-sitemap').IConfig} */
module.exports = {
  // Use environment variable for site URL, default to GitHub Pages URL
  siteUrl: process.env.SITE_URL || 'https://timjn.github.io/custom-sauna-website',
  generateRobotsTxt: true,
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 5000,
  exclude: ['/api/*', '/admin/*'],

  // Custom transform function to set page-specific priorities and change frequencies
  transform: async (config, path) => {
    // Define page-specific SEO settings
    const pageSettings = {
      '/': {
        priority: 1.0,
        changefreq: 'weekly',
      },
      '/contact': {
        priority: 0.8,
        changefreq: 'monthly',
      },
      '/process': {
        priority: 0.8,
        changefreq: 'monthly',
      },
    };

    // Get settings for current path or use defaults
    const settings = pageSettings[path] || {
      priority: config.priority,
      changefreq: config.changefreq,
    };

    return {
      loc: path,
      changefreq: settings.changefreq,
      priority: settings.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs: config.alternateRefs ?? [],
    };
  },

  // robots.txt configuration
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/_next/', '/static/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
      },
    ],
    additionalSitemaps: [],
  },
};
