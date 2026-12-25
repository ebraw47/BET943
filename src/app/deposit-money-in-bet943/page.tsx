import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import DownloadButton from '@/components/DownloadButton';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { BRAND_NAME, LOGO_PATH, ROUTES, SITE_URL } from '@/lib/constants';

const PAGE_URL = `${SITE_URL}${ROUTES.deposit}`;
const TITLE = 'BET943 Deposit: EasyPaisa, Bank & USDT (2026)';
const DESCRIPTION =
  'Deposit money in BET943 with EasyPaisa, bank transfer or USDT TRC20. Min/max amounts, coupons, delayed credit and safety tips. 18+ only.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'deposit money in BET943',
    'BET943 deposit',
    'BET943 EasyPaisa deposit',
    'BET943 USDT deposit',
    'BET943 bank deposit',
    'Bet943 recharge',
    'BET943 deposit not received',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'article',
    images: [{ url: `${SITE_URL}/bet943-game-deposit.webp`, alt: 'BET943 deposit screen' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/bet943-game-deposit.webp`],
  },
};

const steps = [
  {
    name: 'Open BET943 and log in',
    text: 'Open the official BET943 app and log in with your phone, email or account. Use a stable connection.',
  },
  {
    name: 'Tap Deposit',
    text: 'From the lobby, tap the magenta Deposit button. The deposit screen shows your PKR balance and payment methods.',
  },
  {
    name: 'Choose E-Wallet or Bank',
    text: 'Select E-Wallet for EasyPaisa channels, or Bank for bank transfer. Pick a channel that matches a wallet in your own name.',
  },
  {
    name: 'Enter the deposit amount',
    text: 'The EasyPaisa channels currently show Min 200–Max 50,000 PKR, with presets from 200 to 50,000. Confirm the live limits on screen.',
  },
  {
    name: 'Apply a coupon or promo if you want',
    text: 'Deposit promo and Coupon rows appear under the amount. Enter the amount first, then select an eligible offer. Read the terms.',
  },
  {
    name: 'Pay only the details shown in the app',
    text: 'Complete payment in EasyPaisa or your bank using the account or instructions shown inside BET943. Never pay a number sent by a stranger.',
  },
  {
    name: 'Confirm credit and save the receipt',
    text: 'Return to the app and refresh the balance. Keep the receipt, amount, time and any transaction ID until the credit appears.',
  },
];

const usdtSteps = [
  'Log in and open Deposit, then choose the Crypto / USDT method if it is listed.',
  'Select USDT (TRC20). Copy the deposit address or scan the QR. Do not reuse an old address from a screenshot.',
  'In your wallet or exchange, send USDT on TRC20 only. ERC20 or BEP20 sent to a TRC20 address can be lost.',
  'Wait for network confirmations. The in-app guide says credit usually arrives in about 1–5 minutes after confirmation.',
  'If it is late, keep the TXID and contact Message Center support. Do not send a second payment until support replies.',
];

const tips = [
  'Use only a wallet registered in your own name.',
  'Double-check the channel, amount and receiving details before you confirm.',
  'Never share your EasyPaisa / JazzCash PIN, OTP or BET943 password.',
  'Start with a small deposit while you learn the flow.',
  'Coupons and +5% style promo tags can change. Confirm the live offer in the app.',
  'Only deposit inside the official app downloaded from this site.',
  'Set a budget you can afford to lose. Gaming is entertainment, not income. 18+ only.',
];

const faqs = [
  {
    q: 'How do I deposit money in BET943?',
    a: 'Log in, tap Deposit, choose E-Wallet or Bank, select an EasyPaisa channel if shown, enter an amount within the min and max, complete payment, then confirm the balance.',
  },
  {
    q: 'What is the minimum deposit on BET943?',
    a: 'The current EasyPaisa deposit screen shows a 200 PKR minimum and 50,000 PKR maximum. Limits can change, so check the Deposit screen before you pay.',
  },
  {
    q: 'Does BET943 support USDT?',
    a: 'Yes. The app includes a USDT (TRC20) deposit guide. Send only on TRC20 to the address shown for your account.',
  },
  {
    q: 'Recharge successful but money not credited?',
    a: 'Wait a few minutes and refresh. Then contact support with amount, time, method, receipt screenshot and TXID or transaction ID.',
  },
  {
    q: 'Can I use a deposit coupon?',
    a: 'If a Coupon row is visible, enter the deposit amount first, then select an eligible coupon. Offers expire and usually have conditions.',
  },
  {
    q: 'Is it safe to deposit in BET943?',
    a: 'Only deposit inside the official app and never share your PIN or OTP. Real-money gaming always carries financial risk. You must be 18 or older.',
  },
];

export default function DepositMoneyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: 'en-US',
        about: { '@type': 'Thing', name: BRAND_NAME, url: SITE_URL },
        mainEntity: { '@id': `${PAGE_URL}#howto` },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${LOGO_PATH}` },
      },
      {
        '@type': 'HowTo',
        '@id': `${PAGE_URL}#howto`,
        name: 'How to deposit money in BET943 with EasyPaisa, bank or USDT',
        description: DESCRIPTION,
        totalTime: 'PT5M',
        url: PAGE_URL,
        image: { '@type': 'ImageObject', url: `${SITE_URL}/bet943-game-deposit.webp` },
        step: steps.map((s, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-primary">
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Deposit Money in BET943', url: PAGE_URL },
        ]}
      />

      <section className="relative py-12 md:py-20 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative w-40 h-72 md:w-48 md:h-80 mx-auto mb-6 rounded-xl overflow-hidden border border-gray-700">
              <Image
                src="/bet943-game-deposit.webp"
                alt="BET943 deposit screen with EasyPaisa e-wallet and bank options"
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 160px, 192px"
              />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              How to Deposit Money in <span className="text-accent">BET943</span>?
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              EasyPaisa e-wallet, bank transfer and USDT TRC20. Adults 18+ only.
            </p>
            <DownloadButton label="OPEN BET943" />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-secondary rounded-2xl shadow-xl p-8 md:p-12">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                To play real-money games in{' '}
                <Link href="/" className="text-accent hover:underline font-semibold">
                  {BRAND_NAME}
                </Link>
                , you add funds to the in-app wallet. The current BET943 deposit screen shows E-Wallet
                and Bank tabs, EasyPaisa channels, a 200–50,000 PKR range, deposit promo and coupons. If
                you have not installed the app yet, read the{' '}
                <Link href={ROUTES.download} className="text-accent hover:underline font-semibold">
                  download guide
                </Link>{' '}
                first.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                This page covers PKR deposits and the USDT TRC20 path. When you
                are ready to cash out, follow the{' '}
                <Link href={ROUTES.withdraw} className="text-accent hover:underline font-semibold">
                  withdraw guide
                </Link>
                .
              </p>
              <div className="bg-primary border-l-4 border-accent rounded-r-lg p-4">
                <p className="text-gray-300 text-sm leading-relaxed">
                  <strong className="text-white">Responsible play:</strong> {BRAND_NAME} is for adults aged 18+.
                  Real-money gaming involves risk of loss. Deposit only what you can afford to lose and never
                  borrow money to play.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Steps to Deposit Money in BET943
            </h2>
            <div className="space-y-6">
              {steps.map((step, i) => (
                <div
                  key={step.name}
                  className="bg-primary rounded-xl shadow-lg p-6 md:p-8 border border-gray-800 hover:border-accent transition-colors"
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center text-xl font-bold mr-5">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{step.name}</h3>
                      <p className="text-gray-300 leading-relaxed">{step.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">USDT (TRC20) Deposit on BET943</h2>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <ol className="space-y-3 text-gray-300 list-decimal pl-5">
              {usdtSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="relative mx-auto w-52 aspect-[9/16] rounded-xl overflow-hidden border border-gray-700">
              <Image
                src="/bet943-game-usdt-deposit-guide.webp"
                alt="BET943 USDT TRC20 deposit guide with address and network steps"
                fill
                className="object-cover object-top"
                sizes="208px"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Tips for Safe Deposits
            </h2>
            <div className="bg-primary rounded-2xl shadow-xl p-8 md:p-12 border border-gray-800">
              <ul className="space-y-4">
                {tips.map((tip) => (
                  <li key={tip} className="flex items-start">
                    <span className="text-accent mr-3 font-bold">✓</span>
                    <span className="text-lg text-gray-300">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-secondary rounded-xl shadow-lg p-6 border border-gray-800">
                  <h3 className="text-xl font-bold text-accent mb-3">{faq.q}</h3>
                  <p className="text-gray-300 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Fund Your Wallet?</h2>
            <p className="text-lg text-gray-300 mb-8">
              Open the official BET943 app and deposit responsibly. Need help? Use the in-app Message Center or Contact Us.
            </p>
            <DownloadButton label="DOWNLOAD BET943" />
            <p className="text-sm text-gray-500 mt-6">18+ only. Play responsibly.</p>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}
