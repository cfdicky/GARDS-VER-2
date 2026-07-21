import React, { useState, useEffect } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Lenis from '@studio-freight/lenis';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <HelmetProvider>
      <Helmet>
        <title>Gards Creative | Cinematic Minimal Agency</title>
        <meta name="description" content="Crafting the Future of Your Brand. Premium Editorial Agency & Portfolio Studio." />
      </Helmet>

      <div className="min-h-screen bg-brand-bg text-brand-text transition-colors duration-300">
        <Navbar isDark={isDark} toggleDarkMode={() => setIsDark(!isDark)} />
        <Home />
        <Footer />
      </div>
    </HelmetProvider>
  );
}