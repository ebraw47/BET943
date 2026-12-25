/**
 * BET943 brand & site constants
 * Used across download buttons, metadata, and schemas
 */
export const BRAND_NAME = 'BET943';
export const BRAND_ALIASES = ['Bet943', 'Bet 943', 'BET943 Game'] as const;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://bet943.cc';
export const SITE_DOMAIN = 'bet943.cc';
export const SUPPORT_EMAIL = 'support@bet943.cc';

/** Referral link for APK download and register */
export const DOWNLOAD_APP_URL =
  process.env.NEXT_PUBLIC_DOWNLOAD_URL ||
  'https://betpk943.com/?id=100008075';

/** Referral link for Instant Play */
export const PLAY_APP_URL =
  process.env.NEXT_PUBLIC_PLAY_URL ||
  'https://betpk943.com/?id=100008075';

export const APP_VERSION = 'Latest 2026';
export const APP_SIZE_SPEED = '6.6MB';
export const APP_SIZE_NATIVE = '68.7MB';
export const APP_SIZE = `${APP_SIZE_SPEED} Speed / ${APP_SIZE_NATIVE} Native`;
export const APP_OS = 'Android 5.0+';
export const LOGO_PATH = '/bet943-game-logo.webp';
export const HEADER_LOGO_PATH = '/bet943-cc-header-desktop-220x65.webp';
export const HOME_LOGO_PATH = '/bet943-game-logo.webp';
export const FOOTER_LOGO_PATH = '/bet943-cc-header-desktop-220x65.webp';

export const ROUTES = {
  home: '/',
  download: '/download-bet943',
  register: '/bet943-register',
  login: '/bet943-login',
  deposit: '/deposit-money-in-bet943',
  withdraw: '/withdraw-money-from-bet943',
  pc: '/bet943-for-pc',
  about: '/about-us',
  blog: '/blog',
  contact: '/contact-us',
  privacy: '/privacy',
  disclaimer: '/disclaimer',
} as const;
