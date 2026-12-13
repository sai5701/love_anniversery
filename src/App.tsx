import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, X } from 'lucide-react';
import { anniversaryConfig, MemoryItem } from './config/anniversaryConfig';
import { LoadingScreen } from './components/LoadingScreen';
import { HeroSection } from './components/HeroSection';
import { MemorySection } from './components/MemorySection';
import { FinalSurprise } from './components/FinalSurprise';
import { FloatingHearts } from './components/FloatingHearts';
import { MusicPlayer } from './components/MusicPlayer';
import { ThemeToggle } from './components/ThemeToggle';
import { Footer } from './components/Footer';

const THEME_STORAGE_KEY = 'yb-anniversary-theme';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  return saved === 'dark' ? 'dark' : 'light';
}

export default function App() {
  const [showLoading, setShowLoading] = useState(true);
  const [isVerified, setIsVerified] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showHeader, setShowHeader] = useState(false);
  const [lightboxMemory, setLightboxMemory] = useState<MemoryItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowBackToTop(y > 480);
      setShowHeader(y > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!lightboxMemory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxMemory(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxMemory]);

  const handleVerified = useCallback(() => {
    setIsVerified(true);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.75;
      audio.play().catch(() => {
        // User can manually start playback via the Music button
      });
    }
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setShowLoading(false);
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0.75;
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <audio
        ref={audioRef}
        src={anniversaryConfig.backgroundAudio}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
      {isVerified && <FloatingHearts />}

      <AnimatePresence mode="wait">
        {showLoading && (
          <LoadingScreen
            key="loading-screen"
            onVerified={handleVerified}
            onComplete={handleLoadingComplete}
          />
        )}
      </AnimatePresence>

      {!showLoading && (
        <>
          {/* Compact single-row top navigation (hidden over Hero section) */}
          <header
            className={`top-nav ${showHeader ? 'top-nav--visible' : 'top-nav--hidden'}`}
            aria-hidden={!showHeader}
          >
            <a href="#hero" className="top-nav-brand">
              {anniversaryConfig.initials}
            </a>

            <nav className="top-nav-links" aria-label="Anniversary sections">
              <a href="#hero" className="top-nav-link">
                Cover
              </a>
              <a href="#memory-1" className="top-nav-link">
                My Nana
              </a>
              <a href="#memory-2" className="top-nav-link">
                Potti Fellow
              </a>
              <a href="#memory-3" className="top-nav-link">
                Forever Love
              </a>
              <a href="#surprise" className="top-nav-link">
                Surprise
              </a>
            </nav>

            <div className="top-nav-actions">
              <MusicPlayer isPlaying={isPlaying} onToggle={toggleMusic} />
              <ThemeToggle theme={theme} onToggle={toggleTheme} />
            </div>
          </header>

          <main>
            <HeroSection />

            <section id="memories" className="memories-wrapper" aria-label="Romantic Memories">
              <motion.div
                className="section-intro"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="section-intro-script">{anniversaryConfig.memoriesSectionScript}</p>
                <h2 className="section-intro-title">{anniversaryConfig.memoriesSectionTitle}</h2>
              </motion.div>

              <div className="memories-list">
                {anniversaryConfig.memories.map((memory) => (
                  <MemorySection
                    key={memory.id}
                    memory={memory}
                    onSelectPhoto={setLightboxMemory}
                  />
                ))}
              </div>
            </section>

            <FinalSurprise />
          </main>

          <Footer />

          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                type="button"
                className="back-to-top-btn"
                onClick={scrollToTop}
                aria-label="Back to top"
                initial={{ opacity: 0, scale: 0.8, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 12 }}
                transition={{ duration: 0.25 }}
              >
                <ArrowUp size={15} aria-hidden="true" />
              </motion.button>
            )}
          </AnimatePresence>
        </>
      )}

      {/* Fullscreen photo lightbox modal */}
      <AnimatePresence>
        {lightboxMemory && (
          <motion.div
            className="lightbox-backdrop"
            onClick={() => setLightboxMemory(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxMemory.title}
          >
            <motion.div
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={() => setLightboxMemory(null)}
                aria-label="Close photo view"
              >
                <X size={20} aria-hidden="true" />
              </button>
              <img
                src={lightboxMemory.image}
                alt={lightboxMemory.imageAlt}
                referrerPolicy="no-referrer"
                className="lightbox-img"
              />
              <p className="lightbox-caption">{lightboxMemory.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
