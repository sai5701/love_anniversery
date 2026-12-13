import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Heart } from 'lucide-react';
import { anniversaryConfig } from '../config/anniversaryConfig';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  const scrollToMemories = () => {
    const el = document.getElementById('memories');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="hero-section" aria-label="Anniversary Cover">
      <div className="hero-media-wrap">
        {!imageError ? (
          <>
            <img
              src={anniversaryConfig.coverImage}
              alt=""
              aria-hidden="true"
              className="hero-bg-blur"
              referrerPolicy="no-referrer"
            />
            <img
              src={anniversaryConfig.coverImage}
              alt={anniversaryConfig.coverImageAlt}
              className="hero-bg-image"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
            />
          </>
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(155deg, #f9c5d6 0%, #d84b7a 55%, #4a1428 100%)',
            }}
          />
        )}
        <div className="hero-pink-scrim" aria-hidden="true" />
      </div>

      <motion.div
        className="hero-glass-card"
        initial={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
        >
          {anniversaryConfig.heroScript}
        </motion.p>

        <motion.h1
          className="hero-heading"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {anniversaryConfig.heroHeading}
        </motion.h1>

        <motion.button
          type="button"
          className="hero-scroll-btn"
          onClick={scrollToMemories}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.65 }}
        >
          <Heart size={13} aria-hidden="true" />
          <span>Read Our Memories</span>
          <ChevronDown size={13} aria-hidden="true" />
        </motion.button>
      </motion.div>
    </section>
  );
}
