import { useTranslation } from 'react-i18next';

export default function SiteHeader({ onOpenEnquiry, onToggleLanguage }) {
  const { t } = useTranslation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top">
      <div className="container">
        <a className="navbar-brand" href="#home">
          <span className="brand-text">NobleShield Hygiene</span>
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="#home">{t('nav.home')}</a></li>
            <li className="nav-item"><a className="nav-link" href="#courses">{t('nav.courses')}</a></li>
            <li className="nav-item"><a className="nav-link" href="#coverage">{t('nav.coverage')}</a></li>
            <li className="nav-item"><a className="nav-link" href="#contact">{t('nav.contact')}</a></li>
            <li className="nav-item">
              <button className="nav-link language-switch" type="button" onClick={onToggleLanguage} aria-label={t('nav.switchLanguageLabel')}>
                {t('nav.switchLanguage')}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}