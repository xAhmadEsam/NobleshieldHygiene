import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import i18n from '../i18n/index.js';
import CourseEnquiryModal from '../components/CourseEnquiryModal.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import LoadingScreen from '../components/LoadingScreen.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import HomePage from '../pages/home/HomePage.jsx';

export default function App() {
  const { i18n: activeI18n } = useTranslation();
  const [loadingHidden, setLoadingHidden] = useState(false);
  const [floatingVisible, setFloatingVisible] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const toggleLanguage = useCallback(() => {
    i18n.changeLanguage(activeI18n.language === 'ar' ? 'en' : 'ar');
  }, [activeI18n.language]);

  useEffect(() => {
    const language = activeI18n.language === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [activeI18n.language]);

  useEffect(() => {
    document.documentElement.classList.add('no-scroll');
    document.body.classList.add('no-scroll');

    const unlockTimer = window.setTimeout(() => {
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
      setFloatingVisible(true);
    }, 4200);
    const hideTimer = window.setTimeout(() => setLoadingHidden(true), 3500);

    return () => {
      window.clearTimeout(unlockTimer);
      window.clearTimeout(hideTimer);
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis();
    const scrollHandler = () => ScrollTrigger.update();
    const ticker = (time) => lenis.raf(time * 1000);

    lenis.on('scroll', scrollHandler);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    gsap.utils.toArray('.right').forEach((element) => {
      gsap.fromTo(element, { opacity: 0, xPercent: 100 }, {
        opacity: 1,
        xPercent: 0,
        ease: 'none',
        scrollTrigger: { trigger: element, start: 'top 70%', end: 'top 30%', scrub: 1 },
      });
    });
    gsap.utils.toArray('.left').forEach((element) => {
      gsap.fromTo(element, { opacity: 0, xPercent: -100 }, {
        opacity: 1,
        xPercent: 0,
        ease: 'none',
        scrollTrigger: { trigger: element, start: 'top 70%', end: 'top 30%', scrub: 1 },
      });
    });

    return () => {
      gsap.ticker.remove(ticker);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      lenis.off('scroll', scrollHandler);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <LoadingScreen hidden={loadingHidden} />
      <SiteHeader onToggleLanguage={toggleLanguage} />
      <main>
        <HomePage onOpenEnquiry={() => setEnquiryOpen(true)} />
      </main>
      <SiteFooter />
      <CourseEnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
      <FloatingActions visible={floatingVisible} />
    </>
  );
}