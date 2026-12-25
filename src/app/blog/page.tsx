import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { BRAND_NAME, ROUTES, SITE_URL } from '@/lib/constants';

const TITLE = 'BET943 Blog: Review, Bonuses & Safety (2026)';
const DESCRIPTION =
  'BET943 blog for Pakistan: app review, VIP and SVIP bonuses, safety context and a beginner how-to. Download, deposit and withdraw guides. 18+ only.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'BET943 blog',
    'BET943 review',
    'Bet943 Game review',
    'BET943 bonus',
    'BET943 VIP',
    'is BET943 safe',
    'how to use BET943',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/blog`,
    siteName: BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [{ url: `${SITE_URL}/feature/og-image.webp`, width: 512, height: 512, alt: 'BET943 Blog' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const posts = [
  {
    slug: 'bet943-app-review-2026',
    title: 'BET943 App Review 2026',
    description:
      'Balanced Bet943 Game review: lobby, EasyPaisa, bank and USDT payments, VIP, support, listing-version confusion, pros and cons.',
    readTime: '12 min read',
    img: '/bet943-game-home-screen.webp',
    featured: true,
  },
  {
    slug: 'bet943-bonus-vip-guide',
    title: 'BET943 Bonus, VIP, SVIP & Invite Rewards Guide',
    description: 'Download bonus, deposit coupons, lucky draw, surprise gifts, VIP salary, SVIP and invite tasks explained.',
    readTime: '11 min read',
    img: '/BET943-GAME-vip-levels.webp',
    featured: false,
  },
  {
    slug: 'is-bet943-safe-legal-pakistan',
    title: 'Is BET943 Safe and Legal in Pakistan?',
    description: 'Fake APK warnings, payment scams, honest legal context and responsible 18+ play.',
    readTime: '11 min read',
    img: '/BET943-GAME-security-center.webp',
    featured: false,
  },
  {
    slug: 'how-to-use-bet943-app-pakistan-guide',
    title: 'How to Use BET943 App in Pakistan: Beginner Guide',
    description: 'End-to-end walkthrough: install, register, login, lobby, deposit, rewards, support and withdraw.',
    readTime: '13 min read',
    img: '/bet943-game-customer-support.webp',
    featured: false,
  },
] as const;

const quickGuides = [
  {
    href: ROUTES.download,
    title: 'Download APK',
    text: 'Install the latest BET943 build on Android.',
    img: '/bet943-game-logo.webp',
  },
  {
    href: ROUTES.register,
    title: 'Register',
    text: 'Create an account with +92 phone or email.',
    img: '/bet943-game-register.webp',
  },
  {
    href: ROUTES.deposit,
    title: 'Deposit Guide',
    text: 'Add PKR with EasyPaisa, bank or USDT TRC20.',
    img: '/bet943-game-deposit.webp',
  },
] as const;

export default function Blog() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Blog', url: `${SITE_URL}/blog` },
        ]}
      />
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-accent">{BRAND_NAME} Blog</h1>
        <p className="text-gray-300 mb-4 text-lg max-w-3xl">
          Reviews and deep guides for {BRAND_NAME} players in Pakistan. Use the download, register, login,
          deposit and withdraw pages for step-by-step cashier and account help.
        </p>
        <p className="text-sm text-gray-500 mb-10">
          18+ only. Entertainment purposes. Never share your password, OTP or PIN, and never pay a
          &ldquo;release fee&rdquo;. See also our{' '}
          <Link href="/blog/is-bet943-safe-legal-pakistan" className="text-accent hover:underline">
            safety and legality guide
          </Link>
          .
        </p>

        <section className="mb-14">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Quick Guides</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {quickGuides.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="bg-primary rounded-xl overflow-hidden border border-gray-800 hover:border-accent group block"
              >
                <Image
                  src={g.img}
                  alt={`${g.title} - ${BRAND_NAME}`}
                  width={720}
                  height={1280}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`w-full h-48 transition-transform duration-300 group-hover:scale-105 ${
                    g.img.includes('logo')
                      ? 'object-contain bg-[#120a1c] p-5'
                      : 'object-cover object-top'
                  }`}
                />
                <div className="p-5">
                  <h3 className="text-xl font-bold text-accent mb-2 group-hover:underline">{g.title}</h3>
                  <p className="text-gray-300 text-sm">{g.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className={`bg-secondary rounded-lg overflow-hidden hover:shadow-lg transition-all border-2 flex flex-col ${
                post.featured ? 'border-accent' : 'border-gray-700 hover:border-accent'
              }`}
            >
              <Link href={`/blog/${post.slug}`} aria-label={post.title}>
                <Image
                  src={post.img}
                  alt={post.title}
                  width={720}
                  height={1280}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-44 object-cover object-top"
                />
              </Link>
              <div className="px-6 py-6 flex flex-col flex-1">
                {post.featured && (
                  <div className="inline-block self-start bg-accent text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                    FEATURED
                  </div>
                )}
                <h3 className="text-xl font-bold mb-3 text-white">{post.title}</h3>
                <p className="text-gray-300 mb-4 flex-1">{post.description}</p>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                  <span>December 2026</span>
                  <span>&bull;</span>
                  <span>{post.readTime}</span>
                </div>
                <Link href={`/blog/${post.slug}`} className="text-accent hover:underline font-semibold">
                  Read More &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 text-gray-400">
          Need help? Visit the <Link href="/contact-us" className="text-accent hover:underline">contact page</Link>{' '}
          or see <Link href={ROUTES.pc} className="text-accent hover:underline">BET943 for PC</Link>.
        </p>
      </div>
    </>
  );
}
