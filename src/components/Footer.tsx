import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import { BRAND_NAME, FOOTER_LOGO_PATH, ROUTES, SITE_DOMAIN } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-8 pb-2 px-4 md:px-8 border-t border-gray-800 relative z-20">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="brand-logo inline-block mb-4" aria-label={BRAND_NAME}>
              <Image
                src={FOOTER_LOGO_PATH}
                alt={BRAND_NAME}
                width={220}
                height={65}
                className="h-9 w-auto bg-transparent"
                unoptimized
              />
            </Link>
            <p className="text-sm text-gray-300 mb-4">
              {BRAND_NAME} is Pakistan&apos;s real-money gaming APK for slots, cards, fishing, Aviator,
              VIP rewards, EasyPaisa, bank and USDT wallets. Play responsibly (18+).
            </p>
            <p className="text-xs text-gray-500">Official guide: {SITE_DOMAIN}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={ROUTES.home} className="text-gray-300 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href={ROUTES.download} className="text-gray-300 hover:text-accent transition-colors">
                  Download APK
                </Link>
              </li>
              <li>
                <Link href={ROUTES.register} className="text-gray-300 hover:text-accent transition-colors">
                  Register
                </Link>
              </li>
              <li>
                <Link href={ROUTES.login} className="text-gray-300 hover:text-accent transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link href={ROUTES.pc} className="text-gray-300 hover:text-accent transition-colors">
                  PC Version
                </Link>
              </li>
              <li>
                <Link href={ROUTES.blog} className="text-gray-300 hover:text-accent transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href={ROUTES.about} className="text-gray-300 hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href={ROUTES.contact} className="text-gray-300 hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={ROUTES.deposit} className="text-gray-300 hover:text-accent transition-colors">
                  Deposit Guide
                </Link>
              </li>
              <li>
                <Link href={ROUTES.withdraw} className="text-gray-300 hover:text-accent transition-colors">
                  Withdraw Guide
                </Link>
              </li>
              <li>
                <Link href="/blog/bet943-bonus-vip-guide" className="text-gray-300 hover:text-accent transition-colors">
                  Bonuses, VIP & SVIP
                </Link>
              </li>
              <li>
                <Link href="/blog/bet943-app-review-2026" className="text-gray-300 hover:text-accent transition-colors">
                  App Review 2026
                </Link>
              </li>
              <li>
                <Link href="/blog/is-bet943-safe-legal-pakistan" className="text-gray-300 hover:text-accent transition-colors">
                  Safety & Legality
                </Link>
              </li>
              <li>
                <Link href="/blog/how-to-use-bet943-app-pakistan-guide" className="text-gray-300 hover:text-accent transition-colors">
                  How to Use BET943
                </Link>
              </li>
              <li>
                <Link href={ROUTES.privacy} className="text-gray-300 hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href={ROUTES.disclaimer} className="text-gray-300 hover:text-accent transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent">Download App</h3>
            <p className="text-sm text-gray-300 mb-4">
              Get the official {BRAND_NAME} app for Android with EasyPaisa, bank and USDT support. Adults 18+ only. Play responsibly.
            </p>
            <div className="flex flex-col gap-3 items-start">
              <DownloadButton size="sm" label="DOWNLOAD BET943" />
              <Link
                href={ROUTES.download}
                className="inline-flex w-fit items-center justify-center px-4 py-2 rounded-full border border-gray-600 text-sm text-white font-semibold hover:border-accent hover:text-accent transition-colors"
              >
                Installation Guide
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-4 pb-3 text-center text-sm text-gray-400">
          <p className="mb-0">
            © 2026 {BRAND_NAME}. All rights reserved. |{' '}
            <Link href="/" className="hover:text-accent">
              {SITE_DOMAIN}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
