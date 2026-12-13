import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, Heart, Lock } from 'lucide-react';
import { anniversaryConfig } from '../config/anniversaryConfig';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LOADING_STARS = [
  { top: '14%', left: '16%', delay: '0.2s', duration: '2.4s' },
  { top: '20%', left: '78%', delay: '0.9s', duration: '2.8s' },
  { top: '34%', left: '10%', delay: '0.5s', duration: '3.1s' },
  { top: '28%', left: '88%', delay: '1.2s', duration: '2.6s' },
  { top: '68%', left: '14%', delay: '0.4s', duration: '2.9s' },
  { top: '74%', left: '82%', delay: '1.1s', duration: '2.5s' },
  { top: '84%', left: '34%', delay: '0.7s', duration: '3.0s' },
  { top: '12%', left: '52%', delay: '1.4s', duration: '2.3s' },
];

const LOADING_HEARTS = [
  { left: '14%', delay: '0.2s', duration: '4.4s', size: '16px', symbol: '💗' },
  { left: '28%', delay: '1.1s', duration: '4.8s', size: '14px', symbol: '✨' },
  { left: '46%', delay: '0.6s', duration: '4.2s', size: '18px', symbol: '💕' },
  { left: '66%', delay: '1.4s', duration: '4.9s', size: '15px', symbol: '💖' },
  { left: '83%', delay: '0.4s', duration: '4.5s', size: '16px', symbol: '🌸' },
];

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const letters = Array.from(anniversaryConfig.tagline);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const entered = password.trim();

    if (!entered) {
      setErrorMsg('Please enter the secret password ❤️');
      setShakeKey((k) => k + 1);
      return;
    }

    if (entered === anniversaryConfig.surprisePassword) {
      setErrorMsg('');
      onComplete();
    } else {
      setErrorMsg("That's not our secret password, try again ❤️");
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label="Anniversary welcome and password verification"
    >
      <div className="loading-aura" aria-hidden="true" />

      {LOADING_STARS.map((star, idx) => (
        <span
          key={idx}
          className="ambient-star"
          aria-hidden="true"
          style={{
            top: star.top,
            left: star.left,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}

      {LOADING_HEARTS.map((item, idx) => (
        <span
          key={idx}
          className="ambient-heart"
          aria-hidden="true"
          style={{
            left: item.left,
            fontSize: item.size,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        >
          {item.symbol}
        </span>
      ))}

      <div className="loading-emblem">
        <svg
          className="loading-heart-svg"
          viewBox="0 0 200 185"
          aria-hidden="true"
        >
          <path
            className="loading-heart-path"
            d="M100 166 C60 135 18 104 18 62 C18 35 40 16 66 16 C82 16 94 25 100 37 C106 25 118 16 134 16 C160 16 182 35 182 62 C182 104 140 135 100 166 Z"
          />
        </svg>

        <div className="loading-initials" aria-label={anniversaryConfig.initials}>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {anniversaryConfig.leftInitial}
          </motion.span>

          <motion.span
            className="loading-amp"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: [0.6, 1.12, 1] }}
            transition={{ duration: 0.85, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            &amp;
          </motion.span>

          <motion.span
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          >
            {anniversaryConfig.rightInitial}
          </motion.span>
        </div>
      </div>

      <p className="loading-tagline" aria-label={anniversaryConfig.tagline}>
        {letters.map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.28,
              delay: 1.55 + index * 0.045,
              ease: 'easeOut',
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </p>

      <motion.form
        className="loading-lock-form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.4, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        noValidate
      >
        <motion.div
          key={shakeKey}
          className={`loading-password-box ${errorMsg ? 'loading-password-box--error' : ''}`}
          animate={shakeKey > 0 ? { x: [0, -8, 8, -6, 6, -3, 0] } : undefined}
          transition={{ duration: 0.42 }}
        >
          <Lock size={15} className="loading-password-icon" aria-hidden="true" />
          <input
            type={showPassword ? 'text' : 'password'}
            className="loading-password-input"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errorMsg) setErrorMsg('');
            }}
            placeholder="Enter password"
            aria-label="Enter password to open surprise"
            autoComplete="off"
          />
          <button
            type="button"
            className="loading-eye-btn"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
          </button>
        </motion.div>

        {errorMsg && (
          <p className="loading-password-error" role="alert">
            {errorMsg}
          </p>
        )}

        <button type="submit" className="loading-unlock-btn">
          <Heart size={14} fill="currentColor" aria-hidden="true" />
          <span>Enter Password to Open Surprise</span>
        </button>
      </motion.form>
    </motion.div>
  );
}
