import { useTranslation } from 'react-i18next';

export default function SiteFooter() {
  const { t } = useTranslation();

  return (
    <footer id="contact">
      <div className="container">
        <h5>NobleShield Hygiene</h5>
        <p>{t('footer.tagline')}</p>
        <div className="footer-links">
          <a href="#home">{t('footer.home')}</a>
          <a href="#courses">{t('footer.courses')}</a>
          <a href="#coverage">{t('footer.coverage')}</a>
          <a href="mailto:nobleshieldhygiene@gmail.com">{t('footer.contact')}</a>
        </div>
        <div className="footer-contact" style={{ marginTop: 15 }}>
          <p><strong>{t('footer.locationLabel')}</strong> {t('footer.location')}</p>
          <p><strong>{t('footer.phoneLabel')}</strong> <a href="tel:+00447301272753">+00447301272753</a>, <a href="tel:+00447526098834">+00447526098834</a></p>
          <p><strong>{t('footer.emailLabel')}</strong> <a href="mailto:nobleshieldhygiene@gmail.com">nobleshieldhygiene@gmail.com</a></p>
        </div>
        <p style={{ marginTop: 20, opacity: 0.8 }}>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
}