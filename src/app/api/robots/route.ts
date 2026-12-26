import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = 'https://bet943.cc';

  const robotsTxt = `# robots.txt for bet943.cc

User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/

Allow: /download-bet943
Allow: /bet943-register
Allow: /bet943-login
Allow: /deposit-money-in-bet943
Allow: /withdraw-money-from-bet943
Allow: /bet943-for-pc
Allow: /about-us
Allow: /blog
Allow: /blog/bet943-app-review-2026
Allow: /blog/bet943-bonus-vip-guide
Allow: /blog/is-bet943-safe-legal-pakistan
Allow: /blog/how-to-use-bet943-app-pakistan-guide
Allow: /contact-us
Allow: /privacy
Allow: /disclaimer

User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: meta-externalagent
Disallow: /

User-agent: Amazonbot
Disallow: /

User-agent: Applebot-Extended
Disallow: /

User-agent: Bytespider
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: PerplexityBot
Disallow: /

User-agent: cohere-ai
Disallow: /

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Googlebot-Mobile
Allow: /

User-agent: Bingbot
Allow: /

Sitemap: ${baseUrl}/index.xml
Sitemap: ${baseUrl}/sitemap-index.xml
Sitemap: ${baseUrl}/sitemap.xml
Sitemap: ${baseUrl}/image-sitemap.xml
Sitemap: ${baseUrl}/image-index.xml
`;

  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
