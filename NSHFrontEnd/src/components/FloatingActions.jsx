import { useTranslation } from 'react-i18next';

export default function FloatingActions({ visible }) {
  const { t } = useTranslation();

  return (
    <div className={`floating-actions${visible ? ' show' : ''}`} aria-hidden={!visible}>
      <a className="floating-btn whatsapp" href="https://wa.me/447526098834" target="_blank" rel="noopener noreferrer" aria-label={t('floating.whatsapp')} tabIndex={visible ? 0 : -1}>
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
          <path fill="#ffffff" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.66-.5l-.57-.01c-.2 0-.52.07-.8.37s-1.04 1.02-1.04 2.48c0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.69.25-1.29.17-1.41-.08-.12-.28-.2-.57-.35z" />
        </svg>
      </a>
      <a className="floating-btn phone" href="tel:+447526098834" aria-label={t('floating.phone')} tabIndex={visible ? 0 : -1}>
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1v3.5a1 1 0 01-1 1C10.07 22 2 13.93 2 3.5A1 1 0 013 2.5h3.5a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.01l-2.2 2.21z" fill="#ffffff" />
        </svg>
      </a>
    </div>
  );
}