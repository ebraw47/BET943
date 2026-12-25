import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import DownloadButton from '@/components/DownloadButton';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { BRAND_NAME, ROUTES, SITE_DOMAIN, SITE_URL } from '@/lib/constants';

const PAGE_URL = `${SITE_URL}${ROUTES.withdraw}`;
const TITLE = 'BET943 Withdraw: JazzCash, EasyPaisa & Bank (2026)';
const DESCRIPTION =
  'Withdraw money from BET943 to JazzCash, EasyPaisa or bank in PKR. Receiving accounts, withdrawal password, turnover and scam warnings. 18+ only.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'withdraw money from BET943',
    'BET943 withdrawal',
    'BET943 JazzCash withdrawal',
    'BET943 EasyPaisa withdrawal',
    'BET943 withdrawal failed',
    'Bet943 cash out',
    'BET943 release fee scam',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'article',
    images: [{ url: `${SITE_URL}/bet943-game-withdrawal-accounts.webp`, alt: 'BET943 receiving accounts' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/bet943-game-withdrawal-accounts.webp`],
  },
};

const steps = [
  {
    name: 'Open BET943 and log in',
    text: 'Open the official app and log in on a stable connection.',
  },
  {
    name: 'Set a withdrawal password',
    text: 'Open Security Center and confirm Withdrawal Password is set. Use a password that is different from your login password.',
  },
  {
    name: 'Bind a receiving account',
    text: 'Open Withdraw, then Receiving account. Add JazzCash, EasyPaisa or Bank Transfer in your own name. The screen currently allows up to 9 receiving accounts.',
  },
  {
    name: 'Check withdrawable balance and turnover',
    text: 'Bonus funds may stay locked until wagering is done. Only request an amount within the live min/max and your available balance.',
  },
  {
    name: 'Submit the withdrawal',
    text: 'Choose the bound account, enter the amount, review every digit, and submit once. Do not send a second request for the same cashout.',
  },
  {
    name: 'Track status',
    text: 'Follow the request in the app or Message Center. Keep screenshots until the money arrives in your wallet or bank.',
  },
];

const requirements = [
  'A registered account on the official BET943 app.',
  'A JazzCash, EasyPaisa or bank account in your own name.',
  'A withdrawal password set in Security Center.',
  'Enough withdrawable balance after any bonus wagering rules.',
  'You are 18 or older.',
];

const scams = [
  {
    title: 'Pay a "release fee" or "tax" first',
    text: 'BET943 withdrawals do not require you to send extra money to a private number. Anyone asking for a fee to unlock your payout is a scammer.',
  },
  {
    title: 'Fake support on WhatsApp / Telegram',
    text: 'Only trust support inside the official app Message Center or our Contact Us page. Never share your OTP, PIN, login password or withdrawal password.',
  },
  {
    title: 'Withdraw to another person’s account',
    text: 'Sending winnings to a third-party account is a common fraud pattern and may get the request rejected. Always use your own account.',
  },
  {
    title: 'Cloned apps and fake websites',
    text: `Download only from the official button on ${SITE_DOMAIN}. Modified APKs can steal logins and payout details.`,
  },
];

const faqs = [
  {
    q: 'How do I withdraw cash from BET943?',
    a: 'Bind JazzCash, EasyPaisa or bank under Receiving account, set a withdrawal password, enter the amount, and submit. Wait for review.',
  },
  {
    q: 'Which payout methods does BET943 support?',
    a: 'The receiving-account screen currently lists JazzCash, EasyPaisa and Bank Transfer. Methods can change by version.',
  },
  {
    q: 'How long does a BET943 withdrawal take?',
    a: 'Processing depends on review, method and network conditions. If it is late, contact support with the request time and amount.',
  },
  {
    q: 'Why was my BET943 withdrawal rejected?',
    a: 'Common reasons are wrong account details, a name mismatch, unmet turnover, a missing withdrawal password, or a pending review. Fix the detail or contact support.',
  },
  {
    q: 'Is there a fee to release my withdrawal?',
    a: 'No legitimate release fee should be paid to a private number. Treat any such request as a scam.',
  },
];

export default function WithdrawMoneyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HowTo',
        name: 'How to withdraw money from BET943 in Pakistan',
        description: DESCRIPTION,
        totalTime: 'PT5M',
        url: PAGE_URL,
        image: { '@type': 'ImageObject', url: `${SITE_URL}/bet943-game-withdrawal-accounts.webp` },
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
          { name: 'Withdraw Money from BET943', url: PAGE_URL },
        ]}
      />

      <section className="relative py-12 md:py-20 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative w-40 h-72 md:w-48 md:h-80 mx-auto mb-6 rounded-xl overflow-hidden border border-gray-700">
              <Image
                src="/bet943-game-withdrawal-accounts.webp"
                alt="BET943 receiving accounts for JazzCash, EasyPaisa and bank transfer"
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 160px, 192px"
              />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              How to Withdraw Money from <span className="text-accent">BET943</span>?
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Bind JazzCash, EasyPaisa or bank, set a withdrawal password, and avoid payout scams. Adults 18+ only.
            </p>
            <DownloadButton label="OPEN BET943" />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-secondary rounded-2xl p-8 md:p-12">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              <Link href="/" className="text-accent hover:underline font-semibold">
                {BRAND_NAME}
              </Link>{' '}
              lets eligible players send withdrawable balance to JazzCash, EasyPaisa or bank in PKR.
              Bind a receiving account in your own name and set a withdrawal password before you request
              a cashout. If you have not installed yet, follow the{' '}
              <Link href={ROUTES.download} className="text-accent hover:underline font-semibold">
                download guide
              </Link>{' '}
              and the{' '}
              <Link href={ROUTES.deposit} className="text-accent hover:underline font-semibold">
                deposit guide
              </Link>
              .
            </p>
            <div className="bg-primary border-l-4 border-accent rounded-r-lg p-4">
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">Responsible play:</strong> Winnings are never guaranteed.
                {' '}{BRAND_NAME} is for adults aged 18+. Only play with money you can afford to lose.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Step-by-Step Guide to Withdraw from BET943
          </h2>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <div key={step.name} className="bg-primary rounded-xl p-6 md:p-8 border border-gray-800">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center text-xl font-bold mr-5">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{step.name}</h3>
                    <p className="text-gray-300 leading-relaxed">{step.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-10 text-white">Withdrawal Requirements</h2>
          <ul className="space-y-3 text-lg text-gray-300">
            {requirements.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-gray-400 text-sm mt-6">
            Bonus terms can affect what you can withdraw. Read the{' '}
            <Link href="/blog/bet943-bonus-vip-guide" className="text-accent hover:underline">
              bonus and VIP guide
            </Link>{' '}
            before you claim an offer.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-10 text-white">Withdrawal Scam Warnings</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {scams.map((item) => (
              <div key={item.title} className="bg-red-900/20 border-l-4 border-red-500 rounded-r-xl p-6">
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-10 text-white">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-secondary rounded-xl p-6 border border-gray-800">
                <h3 className="text-xl font-bold text-accent mb-3">{faq.q}</h3>
                <p className="text-gray-300 leading-relaxed">{faq.a}</p>
              </div>
            ))}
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
