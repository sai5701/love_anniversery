import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { MemoryItem } from '../config/anniversaryConfig';

interface MemorySectionProps {
  memory: MemoryItem;
  onSelectPhoto: (memory: MemoryItem) => void;
}

export function MemorySection({ memory, onSelectPhoto }: MemorySectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      id={`memory-${memory.id}`}
      className={`memory-card ${memory.reversed ? 'memory-card--reversed' : ''}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="memory-photo-col">
        <motion.div
          className="memory-photo-frame"
          onClick={() => onSelectPhoto(memory)}
          role="button"
          tabIndex={0}
          aria-label={`View ${memory.title} photograph larger`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectPhoto(memory);
            }
          }}
          initial={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          {!imageError ? (
            <img
              src={memory.image}
              alt={memory.imageAlt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="memory-photo-img"
              onError={() => setImageError(true)}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                padding: '24px',
                background: 'linear-gradient(155deg, #ffdbe7 0%, #f49ebb 100%)',
                color: '#4a1428',
                textAlign: 'center',
              }}
            >
              <Heart size={32} aria-hidden="true" />
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                {memory.title}
              </span>
            </div>
          )}

          <div className="memory-photo-glow" aria-hidden="true" />

          {/* Subtle floating heart accent inside frame corner */}
          <motion.span
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '14px',
              right: '14px',
              fontSize: '1.25rem',
              filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.28))',
              pointerEvents: 'none',
            }}
            animate={{ y: [0, -6, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            {memory.accentEmojis[0]}
          </motion.span>
        </motion.div>

        <p className="memory-caption">{memory.caption}</p>
      </div>

      <motion.div
        className="memory-text-col"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="memory-chapter-meta">
          <span>{memory.chapterLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{memory.accentEmojis.join(' ')}</span>
        </div>

        <h2 className="memory-title">{memory.title}</h2>
        <p className="memory-tagline">{memory.tagline}</p>

        <div className="memory-divider" aria-hidden="true" />

        <p className="memory-description">{memory.description}</p>
      </motion.div>
    </motion.article>
  );
}
