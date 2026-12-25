'use client';

import Image from 'next/image';
import Link from 'next/link';
import MobileNavigation from './MobileNavigation';
import { BRAND_NAME, HEADER_LOGO_PATH, ROUTES, SITE_DOMAIN } from '@/lib/constants';

export default function Header() {
  return (
    <header className="bg-primary h-[3.35rem] px-4 md:h-auto md:py-3 md:px-8 sticky top-0 z-30 border-b border-gray-800 flex items-center">
      <div className="container mx-auto flex justify-between items-center w-full">
        <Link
          href="/"
          className="brand-logo shrink-0 flex items-center"
          aria-label={`${BRAND_NAME} — ${SITE_DOMAIN}`}
        >
          <Image
            src={HEADER_LOGO_PATH}
            alt={BRAND_NAME}
            width={220}
            height={65}
            className="h-8 md:h-10 w-auto bg-transparent"
            priority
            unoptimized
          />
        </Link>

        <nav className="hidden lg:flex space-x-6 xl:space-x-8">
          <Link href={ROUTES.home} className="text-white hover:text-accent font-medium transition-colors">
            Home
          </Link>
          <Link href={ROUTES.download} className="text-white hover:text-accent font-medium transition-colors">
            Download
          </Link>
          <Link href={ROUTES.register} className="text-white hover:text-accent font-medium transition-colors">
            Register
          </Link>
          <Link href={ROUTES.login} className="text-white hover:text-accent font-medium transition-colors">
            Login
          </Link>
          <Link href={ROUTES.deposit} className="text-white hover:text-accent font-medium transition-colors">
            Deposit
          </Link>
          <Link href={ROUTES.withdraw} className="text-white hover:text-accent font-medium transition-colors">
            Withdraw
          </Link>
          <Link href={ROUTES.blog} className="text-white hover:text-accent font-medium transition-colors">
            Blog
          </Link>
          <Link href={ROUTES.contact} className="text-white hover:text-accent font-medium transition-colors">
            Contact
          </Link>
        </nav>

        <MobileNavigation />
      </div>
    </header>
  );
}
