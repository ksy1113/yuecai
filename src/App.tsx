import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { DataEditProvider } from '@/contexts/DataEditContext';
import PasswordGate from '@/components/PasswordGate';
import RefreshStatus from '@/components/RefreshStatus';
import ReferenceDataPanel from '@/components/ReferenceDataPanel';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import ScrollToTop from '@/components/common/ScrollToTop';
import Navigation from '@/sections/Navigation';
import HeroSection from '@/sections/HeroSection';
import MonthlyOverview from '@/sections/MonthlyOverview';
import AssetDetails from '@/sections/AssetDetails';
import AIAdvisor from '@/sections/AIAdvisor';
import StockInsights from '@/sections/StockInsights';
import Footer from '@/sections/Footer';
import './App.css';

function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        e.preventDefault();
        const href = anchor.getAttribute('href');
        if (href && href !== '#') lenis.scrollTo(href);
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      lenis.destroy();
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <PasswordGate>
      <DataEditProvider>
        <div className="relative w-full min-h-screen overflow-x-hidden" style={{ backgroundColor: '#F2F4F3' }}>
          <Navigation />

          <main>
            <ErrorBoundary>
              <HeroSection lenisRef={lenisRef as React.MutableRefObject<any>} />
            </ErrorBoundary>

            <ErrorBoundary>
              <MonthlyOverview />
            </ErrorBoundary>

            <ErrorBoundary>
              <AssetDetails />
            </ErrorBoundary>

            <ErrorBoundary>
              <AIAdvisor />
            </ErrorBoundary>

            <ErrorBoundary>
              <StockInsights />
            </ErrorBoundary>
          </main>

          <Footer />
          <RefreshStatus />
          <ReferenceDataPanel />
          <ScrollToTop />
        </div>
      </DataEditProvider>
    </PasswordGate>
  );
}

export default App;
