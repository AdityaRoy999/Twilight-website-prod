import React, { useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Features } from './pages/Features';
import { Security } from './pages/Security';
import { Pricing } from './pages/Pricing';
import { About } from './pages/About';

import { Downloads } from './pages/Downloads';
import { Help } from './pages/Help';
import { Status } from './pages/Status';
import { Admin } from './pages/Admin';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';
import { SmoothScroll, lenisInstance } from './components/SmoothScroll';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import ClickSpark from './components/ui/ClickSpark';
import { Preloader } from './components/Preloader';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    // Use Lenis for scroll reset (window.scrollTo won't work with smooth scroll)
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    // Give Lenis a frame to sync, then recalculate ScrollTrigger positions
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [pathname]);

  return null;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const handlePreloaderComplete = useCallback(() => setIsLoading(false), []);

  return (
    <Router>
      <SmoothScroll>
        {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
        <ClickSpark
          sparkColor='#fff'
          sparkSize={10}
          sparkRadius={15}
          sparkCount={8}
          duration={400}
        >
          <ScrollToTop />
          <div className="min-h-screen bg-midnight text-white selection:bg-orchid/30 selection:text-white flex flex-col relative z-10 w-full h-full">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/features" element={<Features />} />
                <Route path="/security" element={<Security />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/about" element={<About />} />
                <Route path="/downloads" element={<Downloads />} />
                <Route path="/help" element={<Help />} />
                <Route path="/status" element={<Status />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/tos" element={<TermsOfService />} />
              </Routes>
            </main>
            <Footer />
            <ScrollToTopButton />
          </div>
        </ClickSpark>
      </SmoothScroll>
    </Router>
  );
}
