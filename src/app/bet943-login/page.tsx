import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DownloadButton from '@/components/DownloadButton';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { BRAND_NAME, ROUTES, SITE_DOMAIN, SITE_URL } from '@/lib/constants';

const PAGE_URL = `${SITE_URL}${ROUTES.login}`;
const TITLE = 'BET943 Login: Sign In to Bet943 Game in Pakistan (2026)';
const DESCRIPTION =
  'Log in to BET943 with phone, email or account. Password, code, forgot password, Face ID, Google and Telegram login, plus common fixes. 18+ only.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'BET943 login',
    'Bet943 login',
    'BET943 sign in',
    'BET943 forgot password',
    'Bet 943 login Pakistan',
    'BET943 Game login',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'article',
    images: [{ url: `${SITE_URL}/bet943-game-login.webp`, alt: 'BET943 login screen' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/bet943-game-login.webp`],
  },
};

const steps = [
  {
    name: 'Open the official BET943 app',
    text: `Launch the APK installed from ${SITE_DOMAIN}. Do not type your password into a cloned app or a random website form.`,
  },
  {
    name: 'Open the Login tab',
    text: 'Tap Login. The Register tab is beside it if you still need an account.',
  },
  {
    name: 'Enter phone, email or account',
    text: 'The field accepts phone number, email or account ID. Keep +92 selected for Pakistani mobile numbers.',
  },
  {
    name: 'Use password login or code login',
    text: 'Password Login asks for the password you set. Code login sends a verification code instead. Remember account password is optional on a private phone.',
  },
  {
    name: 'Tap Login',
    text: 'Submit once. If it fails, check caps lock, the country code, and whether you are on the official app.',
  },
  {
    name: 'Optional: biometric or social quick login',
    text: 'After a successful login the app may offer Face ID or fingerprint. Quick login also shows Google and Telegram when those methods are linked.',
  },
];

const faqs = [
  {
    q: 'I forgot my BET943 password. What now?',
    a: 'Use Forgot Password on the login screen and follow the recovery steps for your phone or email. Never give the reset code to anyone who messages you first.',
  },
  {
    q: 'Why does BET943 login fail?',
    a: 'Wrong password, wrong +92 format, an outdated APK, or a network drop are the usual causes. Update the official app and try again. If the account is locked, contact in-app support.',
  },
  {
    q: 'Can I log in with fingerprint?',
    a: 'Yes, if you linked Face ID or fingerprint on that device. Biometric unlock stays on the phone where you enabled it.',
  },
  {
    q: 'Is Remember account password safe?',
    a: 'Only on a phone that nobody else uses. Turn it off on shared devices.',
  },
];

export default function LoginPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HowTo',
        name: 'How to log in to BET943',
        description: DESCRIPTION,
        url: PAGE_URL,
        image: `${SITE_URL}/bet943-game-login.webp`,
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
          { name: 'BET943 Login', url: PAGE_URL },
        ]}
      />
      <section className="relative py-12 md:py-20 bg-secondary border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative w-40 h-72 md:w-48 md:h-80 mx-auto mb-6 rounded-xl overflow-hidden border border-gray-700">
              <Image
                src="/bet943-game-login.webp"
                alt="BET943 login screen with password and code login"
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 160px, 192px"
              />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
              BET943 Login: Sign In to <span className="text-accent">Bet943 Game</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Password login, code login, forgot password and biometric unlock. Adults 18+ only.
            </p>
            <DownloadButton label="OPEN BET943" />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-secondary rounded-2xl p-8 md:p-12">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              The live BET943 login screen accepts phone, email or account, then Password Login or Code
              login. You will also see Remember account password, Customer Service, Demo and Forgot
              Password, plus quick login for biometrics, Google and Telegram.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              New here? Start with{' '}
              <Link href={ROUTES.register} className="text-accent hover:underline font-semibold">
                BET943 register
              </Link>
              . Need the APK first? Use the{' '}
              <Link href={ROUTES.download} className="text-accent hover:underline font-semibold">
                download guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Steps to Log In to BET943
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
        <div className="container mx-auto px-4 max-w-4xl grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">Link Face ID or fingerprint</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              After login, BET943 can recommend linking Face ID or fingerprint for password-free unlock
              on that device. It is optional. Keep your password stored safely even after you enable it.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Security Center also holds Google Authenticator, security question and withdrawal password.
              Set those before you deposit real money.
            </p>
          </div>
          <div className="relative mx-auto w-48 aspect-[9/16] rounded-xl overflow-hidden border border-gray-700">
            <Image
              src="/bet943-game-biometric-link.webp"
              alt="BET943 prompt to link Face ID or fingerprint"
              fill
              className="object-cover object-top"
              sizes="192px"
            />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-10 text-white">Login FAQs</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-primary rounded-xl p-6 border border-gray-800">
                <h3 className="text-xl font-bold text-accent mb-3">{faq.q}</h3>
                <p className="text-gray-300 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-8">{BRAND_NAME} is for adults 18+ only.</p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}
