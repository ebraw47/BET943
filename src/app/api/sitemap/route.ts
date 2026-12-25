import { NextResponse } from 'next/server';

const baseUrl = 'https://bet943.cc';

const blogSlugs = [
  'bet943-app-review-2026',
  'bet943-bonus-vip-guide',
  'is-bet943-safe-legal-pakistan',
  'how-to-use-bet943-app-pakistan-guide',
];

export async function GET() {
  type PageType = {
    url: string;
    lastMod: string;
    changeFreq: string;
    priority: number;
    images?: Array<{ loc: string; title: string; caption: string }>;
  };

  const now = new Date().toISOString();

  const mainPages: PageType[] = [
    {
      url: '/',
      lastMod: now,
      changeFreq: 'daily',
      priority: 1.0,
      images: [
        {
          loc: '/bet943-game-logo.webp',
          title: 'BET943 Logo',
          caption: 'BET943 gaming APK for Pakistan',
        },
        {
          loc: '/bet943-game-home-screen.webp',
          title: 'BET943 Lobby',
          caption: 'BET943 game lobby screen',
        },
      ],
    },
    {
      url: '/download-bet943',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/bet943-game-logo.webp',
          title: 'Download BET943',
          caption: 'Download BET943 APK for Android',
        },
        {
          loc: '/bet943-game-download-app-size.webp',
          title: 'BET943 App Size',
          caption: 'BET943 download prompt: Speed App 6.6MB and Native App 68.7MB',
        },
      ],
    },
    {
      url: '/bet943-register',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/bet943-game-register.webp',
          title: 'BET943 Register',
          caption: 'Register screen in the BET943 Android app',
        },
      ],
    },
    {
      url: '/bet943-login',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/bet943-game-login.webp',
          title: 'BET943 Login',
          caption: 'Login screen in the BET943 Android app',
        },
      ],
    },
    {
      url: '/deposit-money-in-bet943',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/bet943-game-deposit.webp',
          title: 'BET943 Deposit',
          caption: 'Deposit money in BET943 with EasyPaisa, bank or USDT',
        },
        {
          loc: '/bet943-game-usdt-deposit-guide.webp',
          title: 'BET943 USDT Deposit Guide',
          caption: 'USDT TRC20 deposit instructions in BET943',
        },
      ],
    },
    {
      url: '/withdraw-money-from-bet943',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.9,
      images: [
        {
          loc: '/bet943-game-withdrawal-accounts.webp',
          title: 'BET943 Withdraw',
          caption: 'Withdraw from BET943 to JazzCash, EasyPaisa or bank',
        },
      ],
    },
    {
      url: '/bet943-for-pc',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.8,
      images: [
        {
          loc: '/bet943-game-logo.webp',
          title: 'BET943 for PC',
          caption: 'Play BET943 on PC using an Android emulator',
        },
      ],
    },
    {
      url: '/about-us',
      lastMod: now,
      changeFreq: 'monthly',
      priority: 0.7,
      images: [
        {
          loc: '/bet943-game-logo.webp',
          title: 'About BET943',
          caption: 'About the BET943 guide site',
        },
      ],
    },
    {
      url: '/blog',
      lastMod: now,
      changeFreq: 'weekly',
      priority: 0.8,
      images: [
        {
          loc: '/feature/og-image.webp',
          title: 'BET943 Blog',
          caption: 'Guides and reviews for BET943',
        },
      ],
    },
    {
      url: '/contact-us',
      lastMod: now,
      changeFreq: 'monthly',
      priority: 0.7,
      images: [
        {
          loc: '/bet943-game-customer-support.webp',
          title: 'BET943 Support',
          caption: 'Contact BET943 support',
        },
      ],
    },
    { url: '/privacy', lastMod: now, changeFreq: 'yearly', priority: 0.6 },
    { url: '/disclaimer', lastMod: now, changeFreq: 'yearly', priority: 0.6 },
  ];

  const blogPosts: PageType[] = blogSlugs.map((slug) => ({
    url: `/blog/${slug}`,
    lastMod: now,
    changeFreq: 'monthly',
    priority: 0.8,
  }));

  const allPages = [...mainPages, ...blogPosts];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  ${allPages
    .map(
      (page) => `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastMod}</lastmod>
    <changefreq>${page.changeFreq}</changefreq>
    <priority>${page.priority}</priority>
    <mobile:mobile/>
    ${
      page.images
        ?.map(
          (img) => `
    <image:image>
      <image:loc>${baseUrl}${img.loc}</image:loc>
      <image:title>${img.title}</image:title>
      <image:caption>${img.caption}</image:caption>
    </image:image>`
        )
        .join('') || ''
    }
  </url>`
    )
    .join('')}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
