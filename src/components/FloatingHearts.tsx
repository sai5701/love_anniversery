import { useEffect, useRef, useState, CSSProperties } from 'react';

const LOVE_SYMBOLS = ['❤️', '💗', '💕', '💖', '💘', '🥰', '✨', '🌸'];
const MAX_PARTICLES = 30;

interface TouchParticle {
  id: number;
  x: number;
  y: number;
  symbol: string;
  size: number;
  swayX: number;
  durationMs: number;
}

const AMBIENT_HEARTS = [
  { left: '6%', delay: '0s', duration: '15s', size: '16px', symbol: '💗' },
  { left: '19%', delay: '4s', duration: '17s', size: '14px', symbol: '🌸' },
  { left: '34%', delay: '2s', duration: '14s', size: '17px', symbol: '💕' },
  { left: '53%', delay: '6s', duration: '18s', size: '15px', symbol: '✨' },
  { left: '72%', delay: '1.5s', duration: '16s', size: '18px', symbol: '💖' },
  { left: '88%', delay: '5s', duration: '15s', size: '15px', symbol: '❤️' },
];

const AMBIENT_STARS = [
  { top: '12%', left: '8%', delay: '0.2s', duration: '3.2s' },
  { top: '22%', left: '91%', delay: '1.1s', duration: '2.9s' },
  { top: '42%', left: '5%', delay: '0.7s', duration: '3.5s' },
  { top: '58%', left: '94%', delay: '1.8s', duration: '3.0s' },
  { top: '76%', left: '11%', delay: '0.4s', duration: '3.4s' },
  { top: '86%', left: '86%', delay: '1.4s', duration: '2.8s' },
];

export function FloatingHearts() {
  const [particles, setParticles] = useState<TouchParticle[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      // Spawn 2-3 love symbols per tap/click without blocking normal UI actions
      const count = 2 + Math.floor(Math.random() * 2);
      const created: TouchParticle[] = [];

      for (let i = 0; i < count; i += 1) {
        const id = nextIdRef.current;
        nextIdRef.current += 1;
        const durationMs = 2200 + Math.floor(Math.random() * 1100);
        const offsetX = (Math.random() - 0.5) * 24;
        const offsetY = (Math.random() - 0.5) * 14;

        created.push({
          id,
          x: event.clientX + offsetX,
          y: event.clientY + offsetY,
          symbol: LOVE_SYMBOLS[Math.floor(Math.random() * LOVE_SYMBOLS.length)],
          size: 18 + Math.floor(Math.random() * 13),
          swayX: (Math.random() - 0.5) * 54,
          durationMs,
        });

        const timerId = window.setTimeout(() => {
          setParticles((prev) => prev.filter((item) => item.id !== id));
          timersRef.current = timersRef.current.filter((t) => t !== timerId);
        }, durationMs + 80);

        timersRef.current.push(timerId);
      }

      setParticles((prev) => {
        const merged = [...prev, ...created];
        return merged.length > MAX_PARTICLES
          ? merged.slice(merged.length - MAX_PARTICLES)
          : merged;
      });
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  return (
    <>
      {/* Subtle ambient background hearts and twinkling stars */}
      <div className="ambient-layer" aria-hidden="true">
        {AMBIENT_STARS.map((star, idx) => (
          <span
            key={`star-${idx}`}
            className="ambient-star"
            style={{
              top: star.top,
              left: star.left,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
        {AMBIENT_HEARTS.map((heart, idx) => (
          <span
            key={`ambient-${idx}`}
            className="ambient-heart"
            style={{
              left: heart.left,
              fontSize: heart.size,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
            }}
          >
            {heart.symbol}
          </span>
        ))}
      </div>

      {/* Interactive touch/click spawned love symbols */}
      <div className="particles-layer" aria-hidden="true">
        {particles.map((item) => {
          const style: CSSProperties & {
            '--sway-x': string;
            '--rise-duration': string;
          } = {
            left: `${item.x}px`,
            top: `${item.y}px`,
            fontSize: `${item.size}px`,
            marginLeft: `-${item.size / 2}px`,
            marginTop: `-${item.size / 2}px`,
            '--sway-x': `${item.swayX}px`,
            '--rise-duration': `${item.durationMs}ms`,
          };

          return (
            <span key={item.id} className="touch-symbol" style={style}>
              {item.symbol}
            </span>
          );
        })}
      </div>
    </>
  );
}
