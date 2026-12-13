import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { anniversaryConfig } from '../config/anniversaryConfig';

const SURPRISE_PETALS = [
  { left: '8%', delay: '0s', duration: '7.5s' },
  { left: '22%', delay: '1.6s', duration: '8.4s' },
  { left: '38%', delay: '0.8s', duration: '7.2s' },
  { left: '54%', delay: '2.4s', duration: '8.8s' },
  { left: '72%', delay: '1.1s', duration: '7.9s' },
  { left: '89%', delay: '2.9s', duration: '8.1s' },
];

export function FinalSurprise() {
  const [opened, setOpened] = useState(false);

  return (
    <section id="surprise" className="surprise-section" aria-label="Final Anniversary Surprise">
      <div className="surprise-glow-orb" aria-hidden="true" />

      {SURPRISE_PETALS.map((petal, idx) => (
        <span
          key={idx}
          className="ambient-petal"
          aria-hidden="true"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            background: idx % 2 === 0 ? 'var(--petal-color-1)' : 'var(--petal-color-2)',
          }}
        />
      ))}

      <div className="surprise-inner">
        <motion.h2
          className="surprise-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {anniversaryConfig.surpriseHeading}
        </motion.h2>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="closed-heart"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.35, filter: 'blur(6px)' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ marginTop: '16px' }}
            >
              <button
                type="button"
                className="surprise-heart-btn"
                onClick={() => setOpened(true)}
                aria-label="Open final anniversary surprise message"
              >
                <Heart size={30} fill="#ffffff" strokeWidth={1.6} aria-hidden="true" />
                <span className="surprise-heart-label">Tap Me</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="revealed-message"
              className="surprise-reveal-card"
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.25, 1] }}
                transition={{ duration: 0.65, delay: 0.15 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  color: 'var(--accent-rose-gold)',
                }}
              >
                <Sparkles size={20} aria-hidden="true" />
                <Heart size={28} fill="var(--accent-primary)" color="var(--accent-primary)" aria-hidden="true" />
                <Sparkles size={20} aria-hidden="true" />
              </motion.div>

              <motion.p
                className="surprise-final-message"
                initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                {anniversaryConfig.finalMessage}
              </motion.p>

              {/* <motion.p
                className="surprise-signature"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.75 }}
              >
                Forever &amp; Always, {anniversaryConfig.initials}
              </motion.p> */}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
