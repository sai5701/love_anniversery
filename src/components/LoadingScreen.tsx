import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Drumstick, Eye, EyeOff, Lock, Ticket } from 'lucide-react';
import { anniversaryConfig } from '../config/anniversaryConfig';

interface LoadingScreenProps {
  onVerified: () => void;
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

const COUPON_AMBIENT_CHICKENS = [
  { top: '12%', left: '12%', size: '1.65rem', delay: 0, rotate: -10 },
  { top: '16%', left: '82%', size: '1.75rem', delay: 0.4, rotate: 12 },
  { top: '26%', left: '48%', size: '1.5rem', delay: 0.8, rotate: -6 },
  { top: '72%', left: '14%', size: '1.7rem', delay: 0.2, rotate: 8 },
  { top: '76%', left: '84%', size: '1.65rem', delay: 0.6, rotate: -12 },
  { top: '85%', left: '48%', size: '1.55rem', delay: 1.0, rotate: 6 },
];

const COUPON_FLOATING_SYMBOLS = [
  { left: '10%', delay: '0s', duration: '5.6s', size: '20px', symbol: '🍗' },
  { left: '24%', delay: '1.1s', duration: '6.2s', size: '19px', symbol: '🐔' },
  { left: '40%', delay: '0.5s', duration: '5.4s', size: '18px', symbol: '🐥' },
  { left: '58%', delay: '1.6s', duration: '6.0s', size: '18px', symbol: '🎟️' },
  { left: '74%', delay: '0.8s', duration: '5.8s', size: '20px', symbol: '🍗' },
  { left: '88%', delay: '1.4s', duration: '5.5s', size: '18px', symbol: '🐤' },
];

export function LoadingScreen({ onVerified, onComplete }: LoadingScreenProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [verified, setVerified] = useState(false);

  const letters = Array.from(anniversaryConfig.tagline);

  useEffect(() => {
    if (!verified) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [verified, onComplete]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const entered = password.trim();

    if (!entered) {
      setErrorMsg('Please enter coupon code');
      setShakeKey((k) => k + 1);
      return;
    }

    if (entered === anniversaryConfig.surprisePassword) {
      setErrorMsg('');
      setVerified(true);
      onVerified();
    } else {
      setErrorMsg('Invalid coupon code, please try again');
      setShakeKey((k) => k + 1);
    }
  };

  const couponBadges = ['🍗', '🐔', '🎟️', '🐥', '🍗', '🐤'];

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label={verified ? 'Anniversary welcome animation' : 'Coupon verification'}
    >
      {!verified ? (
        <>
          {COUPON_AMBIENT_CHICKENS.map((item, idx) => (
            <motion.span
              key={`static-chicken-${idx}`}
              className="coupon-float-badge"
              aria-hidden="true"
              style={{
                top: item.top,
                left: item.left,
                fontSize: item.size,
              }}
              initial={{ opacity: 0.5, y: 0, rotate: item.rotate }}
              animate={{
                opacity: [0.45, 0.85, 0.45],
                y: [0, -10, 0],
                rotate: [item.rotate, item.rotate + 8, item.rotate],
              }}
              transition={{
                duration: 3.4 + idx * 0.3,
                delay: item.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {couponBadges[idx]}
            </motion.span>
          ))}

          {COUPON_FLOATING_SYMBOLS.map((item, idx) => (
            <span
              key={`rise-chicken-${idx}`}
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

          <motion.form
            className="loading-lock-form loading-lock-form--plain"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            noValidate
          >
            <div className="coupon-symbol-strip" aria-hidden="true">
              <span>🐔</span>
              <Ticket size={17} className="coupon-symbol-icon" />
              <span>🍗</span>
              <Drumstick size={17} className="coupon-symbol-icon" />
              <span>🐥</span>
            </div>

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
                placeholder="Enter coupon"
                aria-label="Enter coupon"
                autoComplete="off"
              />
              <button
                type="button"
                className="loading-eye-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide coupon' : 'Show coupon'}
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
              <span aria-hidden="true">🍗</span>
              <span>Enter coupon for free chicken</span>
              <span aria-hidden="true">🐔</span>
            </button>
          </motion.form>
        </>
      ) : (
        <>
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
        </>
      )}
    </motion.div>
  );
}
