import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { BRAND_NAME, ROUTES, SITE_DOMAIN, SITE_URL } from '@/lib/constants';

const PAGE_URL = `${SITE_URL}${ROUTES.register}`;
const TITLE = 'BET943 Register: Create a Bet943 Account in Pakistan (2026)';
const DESCRIPTION =
  'How to register on BET943 with +92 phone or email. Password or code register, 18+ confirmation, Google or Telegram binding, and common sign-up errors. 18+ only.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'BET943 register',
    'Bet943 register',
    'BET943 sign up',
    'BET943 create account',
    'Bet 943 registration',
    'BET943 Game register Pakistan',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'article',
    images: [{ url: `${SITE_URL}/bet943-game-register.webp`, alt: 'BET943 register screen' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/bet943-game-register.webp`],
  },
};

const steps = [
  {
    name: 'Install the official app',
    text: `Download BET943 from ${SITE_DOMAIN}, install the APK, and open the app. Do not register on a cloned APK.`,
  },
  {
    name: 'Open the Register tab',
    text: 'On the account screen, tap Register. The Login tab sits beside it if you already have an account.',
  },
  {
    name: 'Enter phone number or email',
    text: 'The form supports phone number or email. For Pakistan, keep +92 selected and type the mobile number without the leading zero.',
  },
  {
    name: 'Choose password or code register',
    text: 'Password registration asks for a password twice and shows a strength meter. Code register uses a verification code instead of a password at sign-up.',
  },
  {
    name: 'Confirm you are 18+',
    text: 'Tick the box that you are over 18 and that you have read the User Agreement. Registration should not continue without this.',
  },
  {
    name: 'Tap Register and secure the account',
    text: 'Submit once. Then open Security Center, add a withdrawal password, and optionally link Face ID or fingerprint on this device.',
  },
];

const faqs = [
  {
    q: 'What do I need to register on BET943?',
    a: 'A working +92 mobile number or email, a strong password or verification code, and confirmation that you are 18 or older.',
  },
  {
    q: 'Can I register with Google or Telegram?',
    a: 'The register screen shows binding registration options for Google and Telegram. Use only the official app, and still set a recovery method you control.',
  },
  {
    q: 'Why is the Register button not working?',
    a: 'Check the phone format, matching passwords, the 18+ box, and your internet connection. If a number is already used, switch to Login instead of creating a second account.',
  },
  {
    q: 'Does BET943 give a bonus just for registering?',
    a: 'The register screen can show invite and deposit banners. Any gift depends on live campaign rules. A bonus is never guaranteed cash.',
  },
];

export default function RegisterPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HowTo',
        name: 'How to register on BET943',
        description: DESCRIPTION,
        url: PAGE_URL,
        image: `${SITE_URL}/bet943-game-register.webp`,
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
          { name: 'BET943 Register', url: PAGE_URL },
        ]}
      />
      <section className="relative py-12 md:py-20 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative w-40 h-72 md:w-48 md:h-80 mx-auto mb-6 rounded-xl overflow-hidden border border-gray-700">
              <Image
                src="/bet943-game-register.webp"
                alt="BET943 register screen with phone number and password fields"
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 160px, 192px"
              />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              BET943 Register: Create Your <span className="text-accent">Bet943</span> Account
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Sign up with +92 phone or email, password or code register. Adults 18+ only.
            </p>
            <DownloadButton label="OPEN BET943" />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-secondary rounded-2xl p-8 md:p-12">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              The official BET943 register screen asks for a +92 phone number or email, offers Password
              registration or Code register, and requires an 18+ User Agreement tick before you can
              continue. Use only the app installed from this site so you are not filling a cloned form.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              If you have not installed the app, start with the{' '}
              <Link href={ROUTES.download} className="text-accent hover:underline font-semibold">
                BET943 download guide
              </Link>
              . Already registered? Use the{' '}
              <Link href={ROUTES.login} className="text-accent hover:underline font-semibold">
                login guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Steps to Register on BET943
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
          <h2 className="text-3xl font-bold text-white mb-6">What the register screen shows</h2>
          <ul className="space-y-3 text-gray-300 text-lg">
            <li>• Support for phone number or email register, with +92 country code.</li>
            <li>• Password registration with a strength meter, or code register.</li>
            <li>• Customer Service and Demo links under the Register button.</li>
            <li>• Binding registration icons for Google and Telegram.</li>
            <li>• Promo banners for invite, deposit and member-day events when campaigns are live.</li>
          </ul>
          <div className="bg-primary border-l-4 border-accent rounded-r-lg p-4 mt-8">
            <p className="text-gray-300 text-sm leading-relaxed">
              Use one account only. Never share the password or verification code. {BRAND_NAME} is for
              adults 18+. Official guide: {SITE_DOMAIN}.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-10 text-white">Register FAQs</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-primary rounded-xl p-6 border border-gray-800">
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
