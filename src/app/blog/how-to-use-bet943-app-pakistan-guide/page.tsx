import type { Metadata } from 'next';
import Link from 'next/link';
import BlogArticle, { Callout, Figure } from '@/components/BlogArticle';
import BlogPostSchema from '@/components/BlogPostSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import DownloadButton from '@/components/DownloadButton';
import { BRAND_NAME, ROUTES, SITE_DOMAIN, SITE_URL } from '@/lib/constants';

const SLUG = 'how-to-use-bet943-app-pakistan-guide';
const PAGE_URL = `${SITE_URL}/blog/${SLUG}`;
const TITLE = 'How to Use BET943 App in Pakistan: Beginner Guide (2026)';
const DESCRIPTION =
  'How to use the BET943 app in Pakistan: install, register, login, lobby, EasyPaisa deposit, VIP, support and withdraw. First-session guide. 18+ only.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'how to use BET943',
    'BET943 app guide',
    'Bet943 Game how to play',
    'BET943 beginner guide',
    'BET943 Pakistan tutorial',
    'how to play BET943',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND_NAME,
    type: 'article',
    images: [{ url: `${SITE_URL}/bet943-game-home-screen.webp`, alt: 'BET943 lobby' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function Page() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Blog', url: `${SITE_URL}/blog` },
          { name: TITLE, url: PAGE_URL },
        ]}
      />
      <BlogPostSchema
        title={TITLE}
        description={DESCRIPTION}
        slug={SLUG}
        datePublished="2026-12-25"
        image={`${SITE_URL}/bet943-game-home-screen.webp`}
        omitBreadcrumb
      />
      <BlogArticle
        title="How to Use BET943 App in Pakistan"
        subtitle="A first-session walkthrough from install to lobby, wallet, rewards and support. Dedicated pages cover download, register, login, deposit and withdraw in more detail."
        heroImage="/bet943-game-home-screen.webp"
        heroAlt="BET943 home lobby for the beginner guide"
        readTime="13 min read"
        published="December 2026"
        related={[
          { href: ROUTES.download, label: 'Download and install' },
          { href: ROUTES.register, label: 'Register' },
          { href: ROUTES.login, label: 'Login' },
          { href: ROUTES.deposit, label: 'Deposit' },
          { href: ROUTES.withdraw, label: 'Withdraw' },
          { href: '/blog/bet943-bonus-vip-guide', label: 'Bonus and VIP guide' },
        ]}
      >
        <p>
          This beginner guide is for adults who already decided to try <strong>BET943</strong> and
          want one path through the app. Download, register, login, deposit and withdraw each have a
          dedicated page. This article is the order of a first session.
        </p>
        <p>
          You need an Android phone, a stable connection, a +92 number or email, and a PKR budget you
          can afford to lose. 18+ only. Real-money games can lose money.
        </p>

        <div className="my-8">
          <DownloadButton label="DOWNLOAD BET943" />
        </div>

        <h2>1. Install the official app</h2>
        <p>
          Open {SITE_DOMAIN}, tap Download, then pick Speed App (6.6MB) or Native App (68.7MB) if
          that prompt appears. Allow the source if Android asks, then install the APK. Skip files
          from listing sites that disagree on the version number. Full install steps and error fixes
          are on the <Link href={ROUTES.download}>download page</Link>.
        </p>

        <h2>2. Register or log in</h2>
        <p>
          Open BET943. New users tap Register, choose phone (+92) or email, set a password or use
          code register, and confirm 18+. Returning users tap Login and use password, code, Google,
          Telegram or biometrics. If you forget the password, use Forgot Password on the login
          screen.
        </p>
        <Figure
          src="/bet943-game-register.webp"
          alt="BET943 register screen"
          caption="Register with +92 phone or email."
        />
        <Figure
          src="/bet943-game-login.webp"
          alt="BET943 login screen"
          caption="Login with password or code. Forgot Password is on the same screen."
        />
        <p>
          Detailed field-by-field help: <Link href={ROUTES.register}>register</Link> and{' '}
          <Link href={ROUTES.login}>login</Link>.
        </p>

        <h2>3. Learn the lobby</h2>
        <p>
          Home shows the BET943 logo, PKR balance, Deposit, promo banners and category chips: Hot,
          Mini Games, Slot, Cards and Fishing. Aviator titles currently sit on Hot. The bottom bar is
          Home, Promo, Invite, Support and Profile. Open Profile for language (English or Urdu),
          security and wallet tools.
        </p>
        <Figure
          src="/bet943-game-home-screen.webp"
          alt="BET943 lobby categories"
          caption="Start on Home. Use categories instead of hunting through a single list."
        />

        <h2>4. Lock the account before you deposit</h2>
        <p>
          Open Security Center from Profile. Set a withdrawal password, review phone and email, and
          bind Face ID or fingerprint only on this device. Do this before money is in the wallet.
        </p>
        <Figure
          src="/BET943-GAME-security-center.webp"
          alt="BET943 Security Center"
          caption="Security Center before the first deposit."
        />

        <h2>5. Check Promo, then deposit only if you planned to</h2>
        <p>
          Tap Promo for Event, Mission, VIP, SVIP and Unclaimed. A download banner or coupon may
          already be waiting. You do not need to deposit to look around the lobby. If you do fund
          the wallet, use EasyPaisa, bank or USDT TRC20 details shown in Deposit, stay inside the
          live min/max, and keep the receipt.
        </p>
        <Figure
          src="/bet943-game-deposit.webp"
          alt="BET943 deposit screen"
          caption="Deposit: E-Wallet or Bank, amount, promo and coupon."
        />
        <p>
          Cashier steps, delayed credit and USDT network rules are on the{' '}
          <Link href={ROUTES.deposit}>deposit guide</Link>. Bonus rules are in the{' '}
          <Link href="/blog/bet943-bonus-vip-guide">bonus guide</Link>.
        </p>

        <h2>6. Play one category at a time</h2>
        <p>
          Pick Hot, Mini Games, Slot, Cards or Fishing. Read the in-game rules and stake limits
          before you confirm a bet. Aviator is a crash game: the multiplier rises and you cash out
          before the round ends, or the stake is lost. There is no guaranteed cash-out point.
        </p>
        <Callout title="Budget first" tone="warning">
          <p>
            Decide the PKR amount and the minutes you will play before the first round. Stop when
            either limit is reached. Do not top up to recover a loss.
          </p>
        </Callout>

        <h2>7. Bind a receiving account before withdraw</h2>
        <p>
          Open Receiving account and add JazzCash, EasyPaisa or Bank Transfer in your own name. You
          can bind more than one method. Confirm every digit. Then use Withdraw when turnover rules
          shown in the app are met.
        </p>
        <Figure
          src="/bet943-game-withdrawal-accounts.webp"
          alt="BET943 receiving accounts"
          caption="Bind JazzCash, EasyPaisa or bank before the first cashout."
        />
        <p>
          Failed withdrawals and scam warnings are covered on the{' '}
          <Link href={ROUTES.withdraw}>withdraw guide</Link>.
        </p>

        <h2>8. Use Message Center for help</h2>
        <p>
          Support lives on the Support tab. Message Center holds Support, News, Notice, Marquee and
          Reward Feedback. For a payment issue send amount, time, method and a screenshot. For USDT
          include the TXID. Never send a PIN.
        </p>
        <Figure
          src="/bet943-game-customer-support.webp"
          alt="BET943 Message Center"
          caption="Message Center is the official help path."
        />

        <h2>iPhone and PC</h2>
        <p>
          The APK is Android-only. iPhone users can try the mobile web lobby in Safari if it is
          offered. On Windows, install an Android emulator and the official APK — see{' '}
          <Link href={ROUTES.pc}>BET943 for PC</Link>.
        </p>

        <h2>First-session checklist</h2>
        <ol>
          <li>Install from {SITE_DOMAIN}.</li>
          <li>Register or log in. Confirm 18+.</li>
          <li>Set withdrawal password in Security Center.</li>
          <li>Browse Promo and read bonus terms.</li>
          <li>Deposit only a planned amount, if you deposit at all.</li>
          <li>Play one category. Stop at your limit.</li>
          <li>Bind a receiving account before any cashout.</li>
          <li>Use Message Center, not random chat agents.</li>
        </ol>

        <h2>FAQ</h2>
        <h3>Do I need to deposit to look around?</h3>
        <p>No. You can register, open the lobby and read Promo before you fund the wallet.</p>
        <h3>Which games should a beginner open first?</h3>
        <p>
          Start with the lowest stakes you can find in one category. Read the rules. Do not jump
          between Aviator and slots in the same minute.
        </p>
        <h3>Where do invite rewards appear?</h3>
        <p>On the Invite tab. Tasks can require deposits and wager before a bonus unlocks.</p>
        <h3>What if the app will not open after install?</h3>
        <p>
          Reboot, confirm Android 5.0+, free storage, and reinstall from the official download if
          the file looks incomplete.
        </p>
      </BlogArticle>
    </>
  );
}
