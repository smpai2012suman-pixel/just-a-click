/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './context/LanguageContext';
import { AudioProvider } from './context/AudioContext';
import { CinematicCameraLoader } from './components/CinematicCameraLoader';
import { CinematicIntro } from './components/CinematicIntro';
import { DslrCameraCursor } from './components/DslrCameraCursor';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { FilmsPage } from './pages/FilmsPage';
import { PackagesPage } from './pages/PackagesPage';
import { ContactPage } from './pages/ContactPage';

const INTRO_STORAGE_KEY = 'jac_intro_entered';

export default function App() {
  const [introOpen, setIntroOpen] = useState<boolean>(() => {
    try {
      if (window.location.hash === '#digital-card') {
        return false;
      }
      return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const handleEnterWebsite = () => {
    setIntroOpen(false);
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage access restrictions
    }
  };

  const handleReplayIntro = () => {
    setIntroOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AudioProvider>
          <BrowserRouter>
            <DslrCameraCursor />
            <CinematicCameraLoader />
            <CinematicIntro isOpen={introOpen} onEnter={handleEnterWebsite} />

            <Layout onReplayIntro={handleReplayIntro}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/films" element={<FilmsPage />} />
                <Route path="/packages" element={<PackagesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </AudioProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
