import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n/index.js';

const demoUsername = 'admin';
const demoPassword = 'NobleShieldDemo2026!';

export default function AdminLoginPage() {
  const { t, i18n: activeI18n } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const language = activeI18n.language === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = t('adminLogin.pageTitle');
  }, [activeI18n.language, t]);

  function toggleLanguage() {
    i18n.changeLanguage(activeI18n.language === 'ar' ? 'en' : 'ar');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setStatus(username === demoUsername && password === demoPassword ? 'success' : 'error');
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-shell">
        <div className="admin-login-toolbar">
          <button
            type="button"
            className="admin-login-language"
            onClick={toggleLanguage}
            aria-label={t('adminLogin.switchLanguageLabel')}
          >
            {t('adminLogin.switchLanguage')}
          </button>
        </div>
        <section className="admin-login-card" aria-labelledby="adminLoginTitle">
          <a className="admin-login-home" href="/" aria-label={t('adminLogin.backToSite')}>
            <img src="/assets/imgs/logo.png" alt="NobleShield Hygiene" />
          </a>
          <h1 id="adminLoginTitle">{t('adminLogin.heading')}</h1>
          <p className="admin-login-intro">{t('adminLogin.description')}</p>

          <form className="admin-login-form" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label" htmlFor="adminUsername">{t('adminLogin.username')}</label>
              <input
                className="form-control"
                id="adminUsername"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="adminPassword">{t('adminLogin.password')}</label>
              <div className="admin-password-field">
                <input
                  className="form-control"
                  id="adminPassword"
                  name="password"
                  type={passwordVisible ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
                <button
                  type="button"
                  className="admin-password-toggle"
                  onClick={() => setPasswordVisible((visible) => !visible)}
                  aria-label={passwordVisible ? t('adminLogin.hidePassword') : t('adminLogin.showPassword')}
                  aria-controls="adminPassword"
                  aria-pressed={passwordVisible}
                  title={passwordVisible ? t('adminLogin.hidePassword') : t('adminLogin.showPassword')}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {passwordVisible ? (
                      <>
                        <path d="M3 3l18 18" />
                        <path d="M10.58 10.58a2 2 0 0 0 2.83 2.83" />
                        <path d="M9.88 5.09A10.7 10.7 0 0 1 12 4.88c5.4 0 9 7.12 9 7.12a13.2 13.2 0 0 1-3.03 3.75" />
                        <path d="M6.61 6.61C3.85 8.44 2 12 2 12s3.6 7.12 10 7.12a9.9 9.9 0 0 0 4.1-.9" />
                      </>
                    ) : (
                      <>
                        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                        <circle cx="12" cy="12" r="3" />
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>
            <button type="submit" className="btn btn-primary admin-login-submit">
              {t('adminLogin.submit')}
            </button>
          </form>

          {status && (
            <p className={`admin-login-feedback ${status}`} role={status === 'error' ? 'alert' : 'status'}>
              {t(`adminLogin.${status}`)}
            </p>
          )}
          <a className="admin-login-back" href="/">{t('adminLogin.backToSite')}</a>
        </section>
      </div>
    </main>
  );
}