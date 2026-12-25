import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import HeroFillPanel from '@/components/HeroFillPanel';
import FaqList from '@/components/FaqList';
import ScreenshotGallery from '@/components/ScreenshotGallery';
import {
  APP_OS,
  APP_SIZE,
  APP_SIZE_NATIVE,
  APP_SIZE_SPEED,
  APP_VERSION,
  BRAND_NAME,
  HOME_LOGO_PATH,
  LOGO_PATH,
  ROUTES,
  SITE_DOMAIN,
  SITE_URL,
} from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    absolute: 'BET943 APK Download Pakistan 2026 | Official Bet943 Game',
  },
  description:
    'Download BET943 APK for Pakistan 2026. Slots, cards, fishing and Aviator, with EasyPaisa, bank and USDT deposits and JazzCash withdrawals. Guide on bet943.cc.',
  keywords: [
    'BET943',
    'Bet943',
    'Bet 943',
    'BET943 APK',
    'BET943 download',
    'BET943 Game',
    'BET943 register',
    'BET943 login',
    'BET943 deposit',
    'BET943 withdraw',
    'bet943.cc',
    'BET943 2026',
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: 'BET943 APK Download Pakistan 2026 | Official Bet943 Game',
    description:
      "Pakistan's BET943 gaming APK — slots, cards, fishing, Aviator, VIP & SVIP rewards, EasyPaisa, bank and USDT.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 512,
        height: 512,
        alt: 'BET943 - Official Gaming APK Pakistan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BET943 APK Download Pakistan 2026 | Official Bet943 Game',
    description: 'Download BET943 APK — slots, cards, fishing, Aviator, VIP rewards, EasyPaisa and USDT.',
    images: [`${SITE_URL}/feature/og-image.webp`],
  },
};

const appInfo = [
  { label: 'App Name', value: 'BET943 (Bet943 / Bet 943)' },
  { label: 'Category', value: 'Hot, Mini Games, Slots, Cards, Fishing' },
  { label: 'Speed App', value: APP_SIZE_SPEED },
  { label: 'Native App', value: APP_SIZE_NATIVE },
  { label: 'Latest Version', value: APP_VERSION },
  { label: 'Required OS', value: APP_OS },
  { label: 'Update', value: '2026' },
  { label: 'Language', value: 'English, Urdu' },
  { label: 'Payments', value: 'EasyPaisa, Bank, USDT (TRC20), JazzCash payouts' },
  { label: 'Price', value: 'Free' },
];

const screenshots = [
  { src: '/bet943-game-home-screen.webp', alt: 'BET943 home lobby with Hot games and Aviator', title: 'Lobby' },
  { src: '/bet943-game-register.webp', alt: 'BET943 register screen with +92 phone number', title: 'Register' },
  { src: '/bet943-game-login.webp', alt: 'BET943 login screen with password and code login', title: 'Login' },
  { src: '/bet943-game-deposit.webp', alt: 'BET943 deposit screen with EasyPaisa e-wallet and bank', title: 'Deposit' },
  { src: '/bet943-game-usdt-deposit-guide.webp', alt: 'BET943 USDT TRC20 deposit guide', title: 'USDT Guide' },
  { src: '/bet943-game-withdrawal-accounts.webp', alt: 'BET943 receiving accounts for JazzCash EasyPaisa and bank', title: 'Withdraw' },
  { src: '/BET943-GAME-vip-levels.webp', alt: 'BET943 VIP levels and weekly salary', title: 'VIP' },
  { src: '/bet943-game-customer-support.webp', alt: 'BET943 Message Center customer support', title: 'Support' },
];

const features = [
  {
    title: 'One Lobby for Hot Games',
    text: 'Open Hot, Mini Games, Slot, Cards and Fishing from a single Android lobby. Aviator-style crash titles sit on the Hot tab for quick sessions on mid-range phones.',
  },
  {
    title: 'EasyPaisa, Bank & USDT',
    text: 'Fund with E-Wallet or Bank in PKR. The deposit screen currently lists EasyPaisa channels with a 200–50,000 range. Crypto deposits use USDT on TRC20 when that method is shown.',
  },
  {
    title: 'JazzCash, EasyPaisa & Bank Payouts',
    text: 'Bind a receiving account in your own name before you cash out. Withdrawal accounts support JazzCash, EasyPaisa and bank transfer.',
  },
  {
    title: 'VIP, SVIP, Coupons & Invite Tools',
    text: 'Promo holds Event, Mission, VIP, SVIP and Unclaimed rewards. Deposit coupons, surprise gifts, lucky draw and invite-link tasks appear when campaigns are live.',
  },
  {
    title: 'Security Center & Biometrics',
    text: 'Profile security covers login password, withdrawal password, Google Authenticator, security questions and Face ID or fingerprint link on the same device.',
  },
  {
    title: '24/7 Message Center',
    text: 'Support, News, Notice, Marquee and Reward Feedback live in one inbox. Use in-app WhatsApp, Telegram, Instagram or Facebook channels instead of random numbers.',
  },
];

const faqs = [
  {
    q: 'Is BET943 free to download?',
    a: `Yes. The APK is free from ${SITE_DOMAIN}. Always use the official download button so you avoid modified or fake copies.`,
  },
  {
    q: 'What is the BET943 app size?',
    a: `The official download prompt currently shows Speed App ${APP_SIZE_SPEED} and Native App ${APP_SIZE_NATIVE}. Choose Speed for a lighter install, or Native for the full package.`,
  },
  {
    q: 'How do I register on BET943?',
    a: 'Open the app, tap Register, enter your +92 phone number or email, set a password (or use code register), confirm you are 18+, then tap Register. See the dedicated register guide.',
  },
  {
    q: 'How do I log in to BET943?',
    a: 'Open Login, enter phone, email or account plus password, or use code login. Forgot Password, biometric quick login, Google and Telegram are also on the login screen.',
  },
  {
    q: 'How do I deposit money on BET943?',
    a: 'Open Deposit, choose E-Wallet or Bank, pick an EasyPaisa channel if shown, enter an amount between the min and max on screen (currently 200–50,000 PKR), then follow the payment steps. USDT TRC20 is covered in the deposit guide.',
  },
  {
    q: 'Recharge successful but money not credited?',
    a: 'Wait a few minutes and refresh the balance. Then open Message Center and contact support with the amount, time, method and a receipt screenshot. For USDT, include the TXID.',
  },
  {
    q: 'How to withdraw cash from BET943?',
    a: 'Bind JazzCash, EasyPaisa or bank in Receiving account, meet any turnover shown, then submit Withdraw. Never pay a private “release fee.”',
  },
  {
    q: 'What bonuses does BET943 show?',
    a: 'In-app banners currently mention download bonus, invite rewards, deposit boosts, member-day events, coupons, surprise gifts, lucky draw, VIP salary and SVIP. Amounts and rules change — read the live terms before you treat a bonus as cash.',
  },
  {
    q: 'Is BET943 available on iPhone or PC?',
    a: 'Primary install is Android APK. iPhone users can try the mobile web lobby in Safari. On PC use an Android emulator — see the BET943 for PC guide.',
  },
  {
    q: 'Is BET943 safe and legal in Pakistan?',
    a: 'Download only from trusted sources, never share OTP, PIN or withdrawal password, and play 18+. Online gaming rules in Pakistan can be complex — treat play as entertainment and check current local guidance.',
  },
];

export default function HomePage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: BRAND_NAME,
        alternateName: ['Bet943', 'Bet 943', 'BET943 Game'],
        url: SITE_URL,
        logo: `${SITE_URL}${LOGO_PATH}`,
        description:
          'BET943 official Pakistan APK guide — slots, cards, fishing, Aviator, VIP rewards, EasyPaisa, bank and USDT.',
        areaServed: { '@type': 'Country', name: 'Pakistan', alternateName: 'PK' },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          url: `${SITE_URL}/contact-us`,
          areaServed: 'PK',
          availableLanguage: ['English', 'Urdu'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND_NAME,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['en', 'ur'],
      },
      {
        '@type': 'SoftwareApplication',
        name: BRAND_NAME,
        operatingSystem: APP_OS,
        applicationCategory: 'GameApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' },
        downloadUrl: `${SITE_URL}${ROUTES.download}`,
        softwareVersion: APP_VERSION,
        fileSize: APP_SIZE,
        image: `${SITE_URL}${LOGO_PATH}`,
        author: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <section className="mobile-first-hero relative px-4 pt-4 pb-3 md:py-16 overflow-visible">
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 70% 20%, rgba(240,32,200,0.18), transparent 55%), radial-gradient(ellipse at 10% 80%, rgba(120,40,180,0.16), transparent 50%)',
          }}
        />
        <div className="mobile-first-hero__frame container mx-auto relative">
          <div className="mobile-first-hero__stack max-w-3xl mx-auto">
            <div className="flex items-center gap-3 md:gap-8">
              <h1 className="flex-1 text-left text-[1.55rem] leading-[1.12] font-extrabold text-white sm:text-[1.75rem] md:text-5xl md:leading-tight">
                <span className="hero-apk-line block">
                  <span className="text-accent">BET943</span> APK
                </span>
                <span className="block">Download</span>
                <span className="block">Pakistan 2026</span>
              </h1>
              <Image
                src={HOME_LOGO_PATH}
                alt="BET943 official logo"
                width={220}
                height={220}
                className="mobile-first-hero__logo w-[40%] max-w-[148px] h-auto shrink-0 md:w-44 md:max-w-none"
                priority
                unoptimized
              />
            </div>
            <HeroFillPanel />
          </div>
        </div>
      </section>

      <section className="py-10 px-4 bg-secondary/40">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-6">
            BET943 Download Info
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-800">
            <table className="w-full text-left">
              <tbody>
                {appInfo.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-primary' : 'bg-secondary'}>
                    <th className="py-3 px-4 md:px-6 text-accent font-semibold w-1/3">{row.label}</th>
                    <td className="py-3 px-4 md:px-6 text-white">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-center mt-6">
            <DownloadButton label="DOWNLOAD BET943 APK" />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">What is BET943?</h2>
          <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
            <p>
              <Link href="/" className="text-accent hover:underline font-semibold">
                BET943
              </Link>{' '}
              (also searched as Bet943, Bet 943 and BET943 Game) is a Pakistan-focused real-money gaming
              APK. The Android lobby groups Hot titles, Mini Games, Slot, Cards and Fishing, with Aviator
              crash games on the Hot tab. Players register with a +92 phone number or email, then manage
              a PKR wallet from the same app.
            </p>
            <p>
              Inside the app you will see password or code login, EasyPaisa e-wallet deposits, USDT TRC20,
              JazzCash receiving accounts, VIP salary, SVIP, coupons and Message Center support. Language
              can be switched between English and Urdu from profile settings. iPhone users cannot install
              the APK; Safari can open the mobile web lobby if that option is offered.
            </p>
            <p>
              {SITE_DOMAIN} is the informational hub for safe download, registration, login, deposits,
              withdrawals and reward terms — with responsible play for adults 18+ only. Real-money games
              can lose money. Nothing on this site is a promise of income.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Why Pakistani Players Choose BET943
          </h2>
          <ul className="space-y-3 text-lg text-gray-300">
            {[
              'Android-first APK: the official download prompt offers Speed App at 6.6MB and Native App at 68.7MB on Android 5.0+.',
              'Account options: register with +92 or email, then log in with password, code, Google, Telegram or biometrics.',
              'Local and crypto wallets: EasyPaisa and bank deposits in PKR, USDT TRC20 when listed, and JazzCash / EasyPaisa / bank cashouts.',
              'Game mix: Hot lobby with Aviator, plus Mini Games, Slot, Cards and Fishing.',
              'Reward stack: download bonus banner, invite rewards, deposit coupons, surprise gifts, lucky draw, VIP and SVIP.',
              'Account protection: Security Center, withdrawal password, biometric link and in-app support channels.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">How to Start with BET943</h2>
          <ol className="space-y-4">
            {[
              `Open ${SITE_DOMAIN} and tap Download for the official APK / register link.`,
              'Allow install from that source if Android asks, open the APK, and finish setup.',
              'Register with +92 phone or email, or log in with password, code, Google, Telegram or biometrics.',
              'Open Promo for Event, Mission, VIP, SVIP and Unclaimed rewards when offers are live.',
              'Optional: deposit with EasyPaisa, bank or USDT TRC20, then pick a game from Hot or another category.',
              'Bind a receiving account, play responsibly (18+), and withdraw only when turnover rules are met.',
            ].map((step, i) => (
              <li key={step} className="flex gap-4 bg-secondary rounded-xl p-4 border border-gray-800">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-white font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-gray-300 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <DownloadButton size="lg" label="DOWNLOAD BET943 NOW" />
            <Link href={ROUTES.login} className="text-accent hover:underline font-semibold self-center">
              Already registered? Login guide →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">BET943 Game Lobby</h2>
          <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
            <p>
              After login, the home screen shows the BET943 logo, PKR balance, Deposit, a promo banner
              carousel, and category chips: Hot, Mini Games, Slot, Cards and Fishing. The bottom bar is
              Home, Promo, Invite, Support and Profile. A download-app bonus banner can appear at the top
              when that campaign is active.
            </p>
            <p>
              Hot currently features Aviator crash titles, and Fishing is its own category beside Mini
              Games, Slot and Cards. Game availability changes by version, so treat the live lobby as the
              source of truth rather than an old screenshot or a third-party listing.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            BET943 Bonuses, VIP, SVIP & Coupons
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-10">
            Register, invite, coupon and VIP offers can appear as soon as you open the app. Bonuses are
            not free cash; wagering, deposit tasks and expiry rules apply. Read the live terms before you
            treat any reward as withdrawable money.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'Register & Deposit Offers',
                text: 'Register and login screens currently advertise invite bonuses, deposit boosts and member-day events. Read the live banner before you deposit.',
                img: '/bet943-game-register.webp',
                alt: 'BET943 register screen showing invite and deposit bonus banners',
              },
              {
                title: 'Deposit Coupons',
                text: 'Coupon pop-ups can show percentage or fixed PKR off on qualifying deposits, with an expiry timer.',
                img: '/BET943-GAME-discount-coupons.webp',
                alt: 'BET943 deposit discount coupons',
              },
              {
                title: 'VIP Salary & Level-Up',
                text: 'VIP 0 upward tracks deposit and bet progress, with weekly salary, monthly salary, birthday gift and next-level bonus.',
                img: '/BET943-GAME-vip-levels.webp',
                alt: 'BET943 VIP levels and weekly salary',
              },
              {
                title: 'SVIP Wallet Track',
                text: 'SVIP sits beside VIP in Promo, with rules, deposit records and points history for higher-tier members.',
                img: '/BET943-GAME-svip-level.webp',
                alt: 'BET943 SVIP level screen',
              },
              {
                title: 'Invite Link Rewards',
                text: 'Invite tasks can require total deposits, deposit count, deposit days and wager before a bonus unlocks.',
                img: '/BET943-GAME-invite-link-rewards.webp',
                alt: 'BET943 exclusive invite link rewards tasks',
              },
              {
                title: 'Lucky Draw & Surprise Gifts',
                text: 'Lucky draw chests and timed surprise-gift claims appear as pop-ups. Claim only inside the official app.',
                img: '/bet943-game-lucky-draw.webp',
                alt: 'BET943 lucky draw reward screen',
              },
            ].map((item) => (
              <article
                key={item.title}
                className="flex items-start gap-3 bg-primary rounded-xl border border-gray-800 p-3 md:p-4"
              >
                <div className="relative w-20 h-32 md:w-24 md:h-40 flex-shrink-0 rounded-lg overflow-hidden border border-gray-700">
                  <Image
                    src={item.img}
                    alt={item.alt}
                    fill
                    className="object-cover object-top"
                    sizes="96px"
                  />
                </div>
                <div className="min-w-0 flex-1 pt-1">
                  <h3 className="text-base md:text-lg font-bold text-accent mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link
              href="/blog/bet943-bonus-vip-guide"
              className="text-accent hover:underline font-semibold"
            >
              Full BET943 bonus, VIP and SVIP guide →
            </Link>
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            EasyPaisa, Bank, USDT & JazzCash on BET943
          </h2>
          <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
            <p>
              Pakistani players search for <strong className="text-white">BET943 deposit</strong> and{' '}
              <strong className="text-white">BET943 withdraw</strong>. The deposit screen splits payments
              into <strong className="text-white">E-Wallet</strong> and <strong className="text-white">Bank</strong>.
              EasyPaisa channels currently show a 200–50,000 PKR range, preset amounts, deposit promo and
              coupon selectors. Crypto users can follow the in-app USDT (TRC20) guide: copy the address,
              send on TRC20 only, and wait for confirmations.
            </p>
            <p>
              Withdrawals use a Receiving account list. Bind JazzCash, EasyPaisa or Bank Transfer in your
              own name before you request a cashout. Confirm every digit, never share your wallet PIN, and
              ignore anyone who asks for an extra “tax” or “release” payment on WhatsApp.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <Link
              href={ROUTES.deposit}
              className="bg-secondary rounded-xl p-6 border border-gray-800 hover:border-accent block"
            >
              <h3 className="text-xl font-bold text-accent mb-2">Deposit Guide</h3>
              <p className="text-gray-300 text-sm">
                EasyPaisa e-wallet, bank transfer, USDT TRC20 steps, coupons and delayed-credit help.
              </p>
            </Link>
            <Link
              href={ROUTES.withdraw}
              className="bg-secondary rounded-xl p-6 border border-gray-800 hover:border-accent block"
            >
              <h3 className="text-xl font-bold text-accent mb-2">Withdraw Guide</h3>
              <p className="text-gray-300 text-sm">
                Bind JazzCash, EasyPaisa or bank, meet turnover, and cash out without scam fees.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary/30 overflow-hidden">
        <div className="container mx-auto px-4 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-3">
            BET943 App Screenshots
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-8">
            Browse lobby, register, login, deposit, USDT, withdraw, VIP and support screens before you install.
          </p>
        </div>
        <ScreenshotGallery shots={screenshots} />
      </section>

      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
            Top Features of BET943
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <div key={f.title} className="bg-secondary rounded-xl p-6 border border-gray-800">
                <h3 className="text-xl font-bold text-accent mb-2">
                  {i + 1}. {f.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">BET943 Account Security</h2>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
              <p>
                Security Center lists member account, mobile phone, email, Google Authenticator, login
                password, withdrawal password, security question, biometrics and third-party accounts.
                Set a withdrawal password that is different from your login password.
              </p>
              <p>
                After login the app may offer Face ID or fingerprint linking for password-free unlock on
                that device only. Use it on a phone you control, and still keep the password stored safely.
              </p>
            </div>
            <div className="relative mx-auto w-48 aspect-[9/16] rounded-xl overflow-hidden border border-gray-700">
              <Image
                src="/BET943-GAME-security-center.webp"
                alt="BET943 Security Center with withdrawal password and biometrics"
                fill
                className="object-cover object-top"
                sizes="192px"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
            BET943 Pros & Cons
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-xl font-bold text-accent mb-4">Pros</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• Mobile lobby with Hot, Mini Games, Slot, Cards and Fishing</li>
                <li>• EasyPaisa, bank and USDT deposit paths plus JazzCash payouts</li>
                <li>• Password, code, Google, Telegram and biometric login options</li>
                <li>• VIP, SVIP, coupons, invite tasks, lucky draw and surprise gifts</li>
                <li>• In-app Message Center with WhatsApp and Telegram support</li>
              </ul>
            </div>
            <div className="bg-primary rounded-xl p-6 border border-gray-800">
              <h3 className="text-xl font-bold text-accent mb-4">Cons</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• Real-money play always risks financial loss</li>
                <li>• Bonuses usually carry wagering, deposit tasks and expiry rules</li>
                <li>• Features, limits and payment channels can change by version</li>
                <li>• Withdrawal speed depends on verification and review</li>
                <li>• APKs from random listing sites may be fake or outdated</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">BET943 Versions You May See Online</h2>
          <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
            <p>
              The official BET943 download prompt shows two Android packages: Speed App at 6.6MB and
              Native App at 68.7MB. Listing sites still advertise older mixed sizes and version labels.
              Download only from the official button on {SITE_DOMAIN}, then confirm the file size after
              install.
            </p>
            <p>
              Skip APKs sent on WhatsApp or Telegram, “mod” files, and pages that ask you to pay to
              unlock a download. If Android blocks the install, allow that source only for this file and
              turn the permission off afterwards.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">How to Contact BET943 Support</h2>
          <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
            <p>
              Open Message Center from the Support tab. That inbox holds Support, News, Notice, Marquee
              and Reward Feedback. Official channels listed inside the app can include WhatsApp, Telegram,
              Instagram or Facebook. Ignore random numbers that message you first.
            </p>
            <p>
              For a delayed deposit, send the amount, time, method and a receipt. For USDT, include the
              TXID. Never share a password, OTP, wallet PIN or withdrawal password with support.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Responsible Play on BET943</h2>
          <ul className="space-y-3 text-gray-300">
            {[
              'Read the game rules and bonus terms before you deposit.',
              'Set a PKR budget and never use money meant for bills, food or savings.',
              'Limit session time and take breaks. Do not chase a loss.',
              'Start with small stakes. Luck-based games can lose as well as win.',
              'Stop if play affects sleep, work or relationships, and talk to someone you trust.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Stay Safe on BET943</h2>
          <ul className="space-y-3 text-gray-300">
            {[
              `Download only via ${SITE_DOMAIN} — ignore random Telegram/WhatsApp APK links and mismatched listing versions.`,
              'Never share password, OTP, withdrawal password, or EasyPaisa / JazzCash PIN with anyone.',
              'Send USDT only on the TRC20 network shown in the app. A wrong network can lose funds.',
              'Withdraw only to a wallet registered in your own name.',
              'Treat gaming as entertainment; set a budget and stop when it is gone.',
              'Adults 18+ only. If play stops being fun, take a break and seek help.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/blog/is-bet943-safe-legal-pakistan" className="text-accent hover:underline">
              Is BET943 safe & legal in Pakistan? →
            </Link>
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">BET943 Guides</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { href: ROUTES.download, title: 'Download APK', text: 'Install the latest BET943 build on Android.' },
              { href: ROUTES.register, title: 'Register', text: 'Create an account with +92 phone or email.' },
              { href: ROUTES.login, title: 'Login', text: 'Password, code, biometric and forgot-password help.' },
              { href: ROUTES.deposit, title: 'Deposit', text: 'EasyPaisa, bank and USDT TRC20 top-ups.' },
              { href: ROUTES.withdraw, title: 'Withdraw', text: 'JazzCash, EasyPaisa and bank cashouts.' },
              { href: ROUTES.pc, title: 'PC Version', text: 'Play BET943 on Windows with an emulator.' },
            ].map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="bet943-guide-card bg-secondary rounded-xl p-5 border border-gray-800 hover:border-accent block"
              >
                <h3 className="text-lg font-bold text-accent mb-2">{g.title}</h3>
                <p className="text-gray-300 text-sm">{g.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 overflow-visible">
        <div className="container mx-auto max-w-3xl overflow-visible">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
            Frequently Asked Questions
          </h2>
          <FaqList faqs={faqs} />
          <p className="text-center text-gray-500 text-sm mt-8">
            Need help? Visit{' '}
            <Link href={ROUTES.contact} className="text-accent hover:underline">
              Contact Us
            </Link>{' '}
            or use the in-app Message Center.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 bg-secondary/40">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Play BET943?</h2>
          <p className="text-gray-300 mb-8">
            Get the official APK from {SITE_DOMAIN} — play responsibly, 18+ only.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center">
            <DownloadButton size="lg" label="DOWNLOAD BET943 APK" />
          </div>
        </div>
      </section>
    </>
  );
}
