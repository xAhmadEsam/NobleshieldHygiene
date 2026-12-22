import { useTranslation } from 'react-i18next';

function LearningList({ translationKey }) {
  const { t } = useTranslation();
  return (
    <ul>
      {t(translationKey, { returnObjects: true }).map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default function HomePage({ onOpenEnquiry }) {
  const { t } = useTranslation();
  const levels = ['level1', 'level2', 'level3', 'haccp'];

  return (
    <>
      <section className="hero-section" id="home">
        <div className="container hero-content">
          <img src="/assets/imgs/logo.png" alt={t('hero.logoAlt')} className="hero-logo" />
          <h1>{t('hero.heading')}</h1>
          <p>{t('hero.description')}</p>
          <p><button type="button" className="btn btn-primary mt-3" onClick={onOpenEnquiry}>{t('hero.cta')}</button></p>
        </div>
      </section>

      <section className="gallery-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <img src="/assets/imgs/food-safety-training.jpeg" alt={t('gallery.foodAlt')} className="img-fluid slide-in left" />
              <p className="text-center mt-3"><strong>{t('gallery.foodCaption')}</strong></p>
            </div>
            <div className="col-md-6">
              <img src="/assets/imgs/haccp-certification.jpeg" alt={t('gallery.haccpAlt')} className="img-fluid slide-in right" />
              <p className="text-center mt-3"><strong>{t('gallery.haccpCaption')}</strong></p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="mb-5">
            <h2 className="section-title">{t('intro.title')}</h2>
            <p className="lead">{t('intro.lead')}</p>
            <p>{t('intro.first')}</p>
            <p>{t('intro.second')}</p>
            <p>{t('intro.third')}</p>
          </div>

          <div className="mb-5" id="courses">
            <h3 className="subsection-title">{t('courseCoverage.title')}</h3>
            <p>{t('courseCoverage.description')}</p>
          </div>

          <div className="mb-5">
            <h3 className="subsection-title">{t('levels.title')}</h3>
            {levels.map((level) => <div className="cert-level" key={level}><strong>{t(`levels.${level}`)}</strong></div>)}
          </div>

          <div className="mb-5">
            <h3 className="subsection-title">{t('modules.title')}</h3>
            <LearningList translationKey="modules.items" />
            <p><strong>{t('modules.note')}</strong></p>
          </div>

          <div className="mb-5" id="coverage">
            <h3 className="subsection-title">{t('attendees.title')}</h3>
            <LearningList translationKey="attendees.items" />
          </div>

          <div className="mb-5">
            <h3 className="subsection-title">{t('outcomes.title')}</h3>
            <p><strong>{t('outcomes.lead')}</strong></p>
            <LearningList translationKey="outcomes.items" />
            <p>{t('outcomes.description')}</p>
          </div>

          <div className="mb-5">
            <h3 className="subsection-title">{t('certification.title')}</h3>
            <p>{t('certification.first')}</p>
            <p>{t('certification.second')}</p>
          </div>

          <div className="mb-5">
            <h3 className="subsection-title">{t('business.title')}</h3>
            <p>{t('business.first')}</p>
            <p>{t('business.second')}</p>
          </div>
        </div>
      </section>
    </>
  );
}