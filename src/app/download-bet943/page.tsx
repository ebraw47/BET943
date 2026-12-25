import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import DownloadButton from '@/components/DownloadButton';
import HeroFillPanel from '@/components/HeroFillPanel';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import {
  APP_OS,
  APP_SIZE,
  APP_SIZE_NATIVE,
  APP_SIZE_SPEED,
  APP_VERSION,
  BRAND_NAME,
  LOGO_PATH,
  ROUTES,
  SITE_DOMAIN,
  SITE_URL,
} from '@/lib/constants';

const PAGE_URL = `${SITE_URL}${ROUTES.download}`;
const TITLE = 'Install BET943 APK on Android: Official Guide (2026)';
const DESCRIPTION = `Install BET943 APK on Android in Pakistan. Official guide, Speed App ${APP_SIZE_SPEED}, Native App ${APP_SIZE_NATIVE}, ${APP_OS}, EasyPaisa, bank and USDT. 18+ only.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'download BET943',
    'BET943 APK download',
    'Bet943 Game download',
    'BET943 Android',
    'BET943 APK Pakistan',
    'BET943 latest version',
    'Bet 943 download',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/feature/og-image.webp`,
        width: 512,
        height: 512,
        alt: 'Install BET943 APK on Android',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/feature/og-image.webp`],
  },
};

const info = [
  { label: 'App Name', value: `${BRAND_NAME} / Bet943 Game` },
  { label: 'Version', value: APP_VERSION },
  { label: 'Speed App', value: APP_SIZE_SPEED },
  { label: 'Native App', value: APP_SIZE_NATIVE },
  { label: 'Required OS', value: APP_OS },
  { label: 'Payments', value: 'EasyPaisa, Bank, USDT (TRC20)' },
  { label: 'Language', value: 'English, Urdu' },
  { label: 'Price', value: 'Free to download' },
  { label: 'Age', value: '18+ only' },
];

const steps = [
  {
    name: 'Open the official download link',
    text: `Tap the download button on ${SITE_DOMAIN}. If the app prompt appears, choose Speed App (${APP_SIZE_SPEED}) or Native App (${APP_SIZE_NATIVE}). Always use this official link instead of random Telegram, WhatsApp or APK-listing files.`,
  },
  {
    name: 'Allow install from this source',
    text: 'If Android blocks the file, open Settings, find Install unknown apps (or Privacy / Security) and allow your browser to install apps. You can switch it off again afterwards.',
  },
  {
    name: 'Install the APK',
    text: 'Open the downloaded file from your notification bar or Downloads folder, tap Install and wait for the process to finish.',
  },
  {
    name: 'Register or log in',
    text: 'Open BET943, register with your +92 mobile number or email, or log in if you already have an account.',
  },
  {
    name: 'Set up safely',
    text: 'Open Security Center, set a withdrawal password, check Message Center and bonus terms, then consider a first deposit only if you choose to play.',
  },
];

const features = [
  {
    title: 'Game Lobby',
    text: 'Browse Hot, Mini Games, Slot, Cards and Fishing from one mobile lobby. Aviator titles currently sit on Hot. Availability can change with each update.',
  },
  {
    title: 'EasyPaisa, Bank & USDT',
    text: 'Pay in PKR with E-Wallet or Bank, or follow the USDT TRC20 guide when crypto is listed. See the deposit and withdraw guides for step-by-step help.',
  },
  {
    title: 'Bonuses & Rewards',
    text: 'Download, invite, deposit, VIP and coupon offers may appear in the app. Bonuses are not free cash, so always read wagering and expiry rules.',
  },
  {
    title: 'Speed App or Native App',
    text: `The official prompt offers Speed App (${APP_SIZE_SPEED}) for a lighter install and Native App (${APP_SIZE_NATIVE}) for the full package. Both are built for ${APP_OS} phones.`,
  },
  {
    title: 'In-App Support',
    text: 'Use Message Center, WhatsApp, Telegram and other in-app support options, or visit Contact Us for help with this guide site.',
  },
  {
    title: 'Responsible Play Tools',
    text: 'Set a budget, take breaks and stop when it stops being fun. BET943 is for adults aged 18+ only.',
  },
];

const troubleshooting = [
  {
    q: 'App not installed',
    a: 'Free up storage, remove any older or modified copy, then try again. Make sure your phone runs Android 5.0 or higher.',
  },
  {
    q: 'Blocked by Play Protect',
    a: 'Android may warn about apps from outside the Play Store. If you downloaded from the official link on this site, you can choose to install anyway. If you are unsure of the source, do not install.',
  },
  {
    q: 'Download keeps failing',
    a: 'Switch between Wi-Fi and mobile data, clear your browser cache, and try again. Avoid download-manager apps that rewrite the file.',
  },
  {
    q: 'Listing sites show different versions',
    a: `APK directories still list mixed version numbers and file sizes. The official download prompt currently shows Speed App ${APP_SIZE_SPEED} and Native App ${APP_SIZE_NATIVE}. Install only from the official button on this site.`,
  },
];

const faqs = [
  {
    q: 'Is BET943 free to download?',
    a: 'Yes. Downloading is free. Real-money play involves risk, so only deposit what you can afford to lose.',
  },
  {
    q: 'What is the BET943 app size?',
    a: `The official download prompt currently shows Speed App ${APP_SIZE_SPEED} and Native App ${APP_SIZE_NATIVE}. Choose Speed for a lighter install, or Native for the full package.`,
  },
  {
    q: 'Is BET943 available on iPhone?',
    a: 'The main install is an Android APK. iPhone users may be able to use the mobile web version in Safari, and PC users can follow the emulator guide.',
  },
  {
    q: 'How do I avoid a fake BET943 APK?',
    a: `Download only from ${SITE_DOMAIN}. Ignore APKs sent by strangers and never enter your PIN or OTP anywhere except the official app.`,
  },
  {
    q: 'Do I need to be 18 to use BET943?',
    a: 'Yes. BET943 is for adults aged 18 and over only.',
  },
];

export default function DownloadPage() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: BRAND_NAME,
        operatingSystem: APP_OS,
        applicationCategory: 'GameApplication',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'PKR',
          availability: 'https://schema.org/InStock',
        },
        downloadUrl: PAGE_URL,
        softwareVersion: APP_VERSION,
        fileSize: APP_SIZE,
        description: DESCRIPTION,
        screenshot: [
          `${SITE_URL}/bet943-game-register.webp`,
          `${SITE_URL}/bet943-game-login.webp`,
          `${SITE_URL}/bet943-game-home-screen.webp`,
        ],
        image: `${SITE_URL}${LOGO_PATH}`,
        author: { '@type': 'Organization', name: BRAND_NAME, url: SITE_URL },
        inLanguage: ['en', 'ur'],
        countriesSupported: 'PK',
      },
      {
        '@type': 'HowTo',
        name: 'How to download and install BET943 on Android',
        description: DESCRIPTION,
        totalTime: 'PT5M',
        url: PAGE_URL,
        image: `${SITE_URL}/bet943-game-home-screen.webp`,
        step: steps.map((s, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: [...troubleshooting, ...faqs].map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Download BET943', url: PAGE_URL },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData).replace(/</g, '\\u003c') }}
      />

      <section className="mobile-first-hero px-4 pt-4 pb-3 md:py-16 md:px-8">
        <div className="mobile-first-hero__frame max-w-3xl mx-auto">
          <div className="mobile-first-hero__stack">
            <div className="flex items-center gap-3 md:gap-8">
              <h1 className="flex-1 text-left text-[1.55rem] leading-[1.12] font-extrabold text-white sm:text-[1.75rem] md:text-5xl md:leading-tight">
                <span className="block">Install</span>
                <span className="hero-apk-line block">
                  <span className="text-accent">BET943</span> APK
                </span>
                <span className="block">on Android</span>
              </h1>
              <Image
                src={LOGO_PATH}
                alt="BET943 official logo"
                width={220}
                height={220}
                className="mobile-first-hero__logo w-[40%] max-w-[148px] h-auto shrink-0 md:w-44 md:max-w-none"
                priority
                fetchPriority="high"
              />
            </div>
            <HeroFillPanel intro="Official BET943 install guide for Android. Download the APK from this page, allow the source if asked, then register or log in." />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-info">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent text-center">
          BET943 Download Information
        </h2>
        <div className="overflow-hidden rounded-2xl shadow-2xl border border-gray-800 max-w-3xl mx-auto">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-800">
              <tbody className="divide-y divide-gray-800">
                {info.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-secondary' : 'bg-primary'}>
                    <td className="py-4 px-6 text-left font-medium text-white">{row.label}</td>
                    <td className="py-4 px-6 text-left text-white">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="flex justify-center mt-8">
          <DownloadButton />
        </div>
        <div className="mt-10 max-w-sm mx-auto">
          <Image
            src="/bet943-game-download-app-size.webp"
            alt="BET943 download prompt showing Speed App 6.6MB and Native App 68.7MB"
            width={756}
            height={1344}
            className="w-full h-auto rounded-2xl border border-gray-800"
          />
          <p className="text-sm text-gray-400 text-center mt-3">
            Official download prompt: Speed App 6.6MB or Native App 68.7MB.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto" id="download-steps">
        <div className="bg-secondary rounded-xl p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent text-center">
            How to Download &amp; Install BET943
          </h2>
          <div className="space-y-5 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <div key={step.name} className="bg-primary rounded-lg p-6 border-l-4 border-accent">
                <h3 className="text-xl font-bold text-white mb-2">
                  <span className="text-accent">Step {String(i + 1).padStart(2, '0')}:</span> {step.name}
                </h3>
                <p className="text-gray-300 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm mb-4">
              After install, create your account — see the{' '}
              <Link href={ROUTES.register} className="text-accent hover:underline">
                BET943 register guide
              </Link>
              .
            </p>
            <div className="relative mx-auto w-40 aspect-[9/16] rounded-lg overflow-hidden border border-gray-700">
              <Image
                src="/bet943-game-home-screen.webp"
                alt="BET943 game lobby"
                fill
                className="object-cover object-top"
                sizes="160px"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent text-center">
          Why Download BET943?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-secondary px-6 py-6 rounded-lg border border-gray-800">
              <h3 className="text-xl font-semibold mb-3 text-accent">{f.title}</h3>
              <p className="text-gray-300">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-red-900/20 border-l-4 border-red-500 rounded-r-xl p-6 md:p-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4">Stay Safe: Avoid Fake APKs</h2>
          <ul className="space-y-2 text-gray-300 list-disc pl-5">
            <li>Download only from the official button on {SITE_DOMAIN}.</li>
            <li>Never install a BET943 APK sent by a stranger on WhatsApp, Telegram or Facebook.</li>
            <li>Never share your password, OTP or EasyPaisa / JazzCash PIN with anyone.</li>
            <li>Nobody from BET943 will ask you for a &quot;fee&quot; to release winnings.</li>
            <li>BET943 is for adults 18+. Real-money play carries a risk of loss. Play within your budget.</li>
          </ul>
          <p className="text-gray-400 text-sm mt-4">
            Read{' '}
            <Link href="/blog/is-bet943-safe-legal-pakistan" className="text-accent hover:underline">
              is BET943 safe &amp; legal in Pakistan?
            </Link>{' '}
            and our <Link href="/disclaimer" className="text-accent hover:underline">disclaimer</Link>.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-accent text-center">
          Install Problems &amp; FAQs
        </h2>
        <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {[...troubleshooting, ...faqs].map((f) => (
            <div key={f.q} className="bg-secondary rounded-xl p-6 border border-gray-800">
              <h3 className="text-lg font-bold text-white mb-2">{f.q}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-8 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link href={ROUTES.register} className="text-accent hover:underline font-medium">
            Register guide
          </Link>
          <Link href={ROUTES.login} className="text-accent hover:underline font-medium">
            Login guide
          </Link>
          <Link href={ROUTES.deposit} className="text-accent hover:underline font-medium">
            Deposit guide
          </Link>
          <Link href={ROUTES.withdraw} className="text-accent hover:underline font-medium">
            Withdraw guide
          </Link>
          <Link href={ROUTES.pc} className="text-accent hover:underline font-medium">
            BET943 for PC
          </Link>
        </div>
      </section>
    </>
  );
}
