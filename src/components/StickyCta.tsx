import { BRAND_NAME, DOWNLOAD_APP_URL, PLAY_APP_URL } from '@/lib/constants';

export default function StickyCta() {
  return (
    <div className="sticky-cta" role="region" aria-label={`${BRAND_NAME} quick actions`}>
      <div className="sticky-cta__inner">
        <a
          href={DOWNLOAD_APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="sticky-cta__btn sticky-cta__btn--download"
          aria-label={`Download ${BRAND_NAME} APK for Android`}
        >
          <svg className="sticky-cta__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.25}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Download
        </a>
        <a
          href={PLAY_APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="sticky-cta__btn sticky-cta__btn--play"
          aria-label={`Instant play ${BRAND_NAME} in the browser`}
        >
          <svg className="sticky-cta__icon" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.14v13.72L19 12 8 5.14z" />
          </svg>
          Instant Play
        </a>
      </div>
    </div>
  );
}
