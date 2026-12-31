import { useEffect, useRef } from 'react';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
  gravity: number;
  twinkle: boolean;
}

interface Confetti {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  rotation: number;
  vRot: number;
  color: string;
  alpha: number;
  decay: number;
  wobble: number;
}

interface AmbientMote {
  x: number;
  y: number;
  vy: number;
  vx: number;
  radius: number;
  alpha: number;
  phase: number;
}

type CelebrationPayload = {
  bursts?: number;
  confetti?: boolean;
};

type Listener = (payload: CelebrationPayload) => void;

class FireworksEventBus {
  private listeners: Set<Listener> = new Set();

  public subscribe(listener: Listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public emit(payload: CelebrationPayload) {
    this.listeners.forEach((fn) => fn(payload));
  }
}

export const fireworksBus = new FireworksEventBus();

const ROYAL_COLORS = [
  '#fff4cc',
  '#f6dc8c',
  '#d8af52',
  '#e7b94c',
  '#ffdf85',
  '#dc2638',
  '#ff4d5a',
  '#b8132a',
];

const CONFETTI_COLORS = [
  '#f8e29b',
  '#d8af52',
  '#fff4cc',
  '#b38228',
  '#c81d34',
  '#8f0f21',
];

export function FireworksCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const sparks: Spark[] = [];
    const confetti: Confetti[] = [];
    const motes: AmbientMote[] = Array.from({ length: prefersReducedMotion ? 16 : 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -(0.12 + Math.random() * 0.28),
      vx: (Math.random() - 0.5) * 0.14,
      radius: 0.9 + Math.random() * 2.2,
      alpha: 0.2 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    }));

    const spawnFirework = (centerX?: number, centerY?: number, scale = 1) => {
      if (prefersReducedMotion) return;
      const cx = centerX ?? width * (0.14 + Math.random() * 0.72);
      const cy = centerY ?? height * (0.12 + Math.random() * 0.42);
      const count = Math.floor((38 + Math.random() * 26) * scale);
      const primaryColor = ROYAL_COLORS[Math.floor(Math.random() * ROYAL_COLORS.length)];
      const secondaryColor =
        Math.random() > 0.45 ? '#fff4cc' : ROYAL_COLORS[Math.floor(Math.random() * 4)];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = (1.8 + Math.random() * 4.4) * scale;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          size: 1.4 + Math.random() * 1.9,
          color: i % 3 === 0 ? secondaryColor : primaryColor,
          trail: [],
          gravity: 0.045,
          twinkle: Math.random() > 0.55,
        });
      }

      // Inner bright core halo sparks
      for (let j = 0; j < 10; j++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.6 + Math.random() * 1.4;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.025 + Math.random() * 0.015,
          size: 2.2,
          color: '#fff8dc',
          trail: [],
          gravity: 0.02,
          twinkle: true,
        });
      }
    };

    const spawnConfettiShower = (amount = 85) => {
      if (prefersReducedMotion) return;
      for (let i = 0; i < amount; i++) {
        confetti.push({
          x: width * (0.1 + Math.random() * 0.8),
          y: -15 - Math.random() * height * 0.35,
          vx: (Math.random() - 0.5) * 3.2,
          vy: 1.8 + Math.random() * 3.2,
          width: 5 + Math.random() * 6,
          height: 8 + Math.random() * 8,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          alpha: 1,
          decay: 0.0022 + Math.random() * 0.0018,
          wobble: Math.random() * Math.PI * 2,
        });
      }
    };

    const unsubscribe = fireworksBus.subscribe(({ bursts = 4, confetti: withConfetti }) => {
      for (let i = 0; i < bursts; i++) {
        window.setTimeout(() => {
          spawnFirework(
            width * (0.12 + Math.random() * 0.76),
            height * (0.12 + Math.random() * 0.48),
            1.15,
          );
        }, i * 190);
      }
      if (withConfetti) {
        spawnConfettiShower(110);
      }
    });

    // Gentle ambient firework timer
    const ambientInterval = window.setInterval(() => {
      if (!document.hidden && !prefersReducedMotion && sparks.length < 220) {
        spawnFirework(undefined, undefined, 0.88);
      }
    }, 3400);

    // Subtle opening pair of fireworks
    window.setTimeout(() => spawnFirework(width * 0.25, height * 0.22, 0.95), 500);
    window.setTimeout(() => spawnFirework(width * 0.75, height * 0.26, 0.95), 1150);

    let tick = 0;
    const animate = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Ambient drifting gold stardust motes
      for (const m of motes) {
        if (!prefersReducedMotion) {
          m.x += m.vx + Math.sin(tick + m.phase) * 0.1;
          m.y += m.vy;
          if (m.y < -8) {
            m.y = height + 8;
            m.x = Math.random() * width;
          }
          if (m.x < -8) m.x = width + 8;
          if (m.x > width + 8) m.x = -8;
        }
        const twinkleAlpha = m.alpha * (0.65 + 0.35 * Math.sin(tick * 2.2 + m.phase));
        ctx.save();
        ctx.globalAlpha = twinkleAlpha;
        ctx.fillStyle = '#f6dc8c';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Active firework sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 6) s.trail.shift();

        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.982;
        s.vy = s.vy * 0.982 + s.gravity;
        s.alpha -= s.decay;

        if (s.alpha <= 0.01) {
          sparks.splice(i, 1);
          continue;
        }

        const drawAlpha = s.twinkle && Math.random() > 0.72 ? s.alpha * 0.45 : s.alpha;

        if (s.trail.length > 1) {
          ctx.save();
          ctx.globalAlpha = drawAlpha * 0.45;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size * 0.75;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let t = 1; t < s.trail.length; t++) {
            ctx.lineTo(s.trail[t].x, s.trail[t].y);
          }
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.globalAlpha = drawAlpha;
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Tumbling gold & crimson confetti
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.wobble += 0.08;
        c.x += c.vx + Math.sin(c.wobble) * 0.85;
        c.y += c.vy;
        c.rotation += c.vRot;
        c.alpha -= c.decay;

        if (c.alpha <= 0.01 || c.y > height + 30) {
          confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.min(1, c.alpha);
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.fillStyle = c.color;
        ctx.scale(Math.cos(c.wobble), 1);
        ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(ambientInterval);
      window.removeEventListener('resize', resize);
      unsubscribe();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
}
