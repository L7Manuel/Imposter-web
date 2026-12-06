/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesAndRules } from './components/FeaturesAndRules';
import { DownloadSection } from './components/DownloadSection';
import { FounderSection } from './components/FounderSection';
import { TermsPage } from './components/TermsPage';
import { AdvertisingPage } from './components/AdvertisingPage';
import { Footer } from './components/Footer';
import { LightningCursor } from './components/LightningCursor';
import { SoundProvider } from './utils/sfx';

type PageView = 'home' | 'terms' | 'advertising';

function getInitialView(): PageView {
  if (typeof window !== 'undefined') {
    if (window.location.hash === '#/terminos') {
      return 'terms';
    }
    if (window.location.hash === '#/publicidad') {
      return 'advertising';
    }
  }
  return 'home';
}

export default function App() {
  const [view, setView] = useState<PageView>(getInitialView);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#/terminos') {
        setView('terms');
        window.scrollTo({ top: 0 });
      } else if (window.location.hash === '#/publicidad') {
        setView('advertising');
        window.scrollTo({ top: 0 });
      } else {
        setView('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openTermsPage = () => {
    if (window.location.hash !== '#/terminos') {
      window.location.hash = '#/terminos';
    }
    setView('terms');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAdvertisingPage = () => {
    if (window.location.hash !== '#/publicidad') {
      window.location.hash = '#/publicidad';
    }
    setView('advertising');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId?: string) => {
    const scrollTarget = () => {
      if (!sectionId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (view !== 'home') {
      window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#');
      setView('home');
      window.requestAnimationFrame(() => {
        window.setTimeout(scrollTarget, 40);
      });
    } else {
      scrollTarget();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <div className="min-h-screen bg-[#060D1A] text-slate-100">
        <LightningCursor />
        <Navbar
          activeView={view}
          onNavigateSection={navigateToSection}
          onOpenAdvertising={openAdvertisingPage}
          onDownloadClick={() => navigateToSection('fundador')}
        />
        <main>
          <AnimatePresence mode="wait">
            {view === 'terms' ? (
              <motion.div
                key="terms"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <TermsPage onBackHome={() => navigateToSection()} />
              </motion.div>
            ) : view === 'advertising' ? (
              <motion.div
                key="advertising"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <AdvertisingPage onBackHome={() => navigateToSection()} />
              </motion.div>
            ) : (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <HeroSection
                  onFounderClick={() => navigateToSection('fundador')}
                  onDownloadClick={() => navigateToSection('descarga')}
                />
                <FeaturesAndRules onOpenAdvertising={openAdvertisingPage} />
                <DownloadSection />
                <FounderSection
                  onOpenTerms={openTermsPage}
                  onDownloadClick={() => navigateToSection('descarga')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        <Footer
          onNavigateSection={navigateToSection}
          onOpenAdvertising={openAdvertisingPage}
          onOpenTerms={openTermsPage}
        />
        </div>
      </SoundProvider>
    </MotionConfig>
  );
}
