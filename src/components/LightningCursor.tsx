import React, { useEffect, useRef } from 'react';
import { useSoundFx } from '../utils/sfx';

interface Point {
  x: number;
  y: number;
}

interface LightningBolt {
  segments: Point[];
  branches: Point[][];
  life: number;
  maxLife: number;
  width: number;
  coreAlpha: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
}

function buildJaggedPath(
  start: Point,
  end: Point,
  displacement: number,
  iterations: number
): Point[] {
  let pts: Point[] = [start, end];
  let disp = displacement;

  for (let i = 0; i < iterations; i++) {
    const next: Point[] = [pts[0]];
    for (let j = 0; j < pts.length - 1; j++) {
      const a = pts[j];
      const b = pts[j + 1];
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const offset = (Math.random() - 0.5) * 2 * disp;
      next.push({ x: mx + nx * offset, y: my + ny * offset });
      next.push(b);
    }
    pts = next;
    disp *= 0.54;
  }

  return pts;
}

export const LightningCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { playSfx } = useSoundFx();
  const playSfxRef = useRef(playSfx);
  playSfxRef.current = playSfx;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const bolts: LightningBolt[] = [];
    const sparks: Spark[] = [];
    const rings: Array<{ x: number; y: number; life: number; maxLife: number; radius: number }> = [];

    let lastPos: Point | null = null;
    let cursorPos: Point | null = null;
    let cursorGlow = 0;
    let isChargedTarget = false;
    let lastMoveTime = 0;
    let rafId: number | null = null;
    let lastFrameTime = performance.now();

    const checkChargedTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest('button, a, [data-lightning-target="cta"], [data-lightning-target="founder"]')
      );
    };

    const spawnMoveBolt = (from: Point, to: Point, charged: boolean) => {
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      if (dist < 6) return;

      const jitter = Math.min(charged ? 18 : 13, Math.max(4, dist * (charged ? 0.34 : 0.26)));
      const segments = buildJaggedPath(from, to, jitter, 3);
      const branches: Point[][] = [];

      const branchChance = charged ? 0.8 : 0.45;
      if (dist > 14 && Math.random() < branchChance) {
        const anchor = segments[Math.floor(segments.length * 0.5)];
        const angle = Math.atan2(to.y - from.y, to.x - from.x) + (Math.random() - 0.5) * 1.5;
        const bLen = (charged ? 16 : 11) + Math.random() * (charged ? 24 : 16);
        const bEnd = {
          x: anchor.x + Math.cos(angle) * bLen,
          y: anchor.y + Math.sin(angle) * bLen,
        };
        branches.push(buildJaggedPath(anchor, bEnd, charged ? 7 : 5, 2));
      }

      bolts.push({
        segments,
        branches,
        life: 0,
        maxLife: charged ? 240 : 195,
        width: charged ? 1.85 : 1.25,
        coreAlpha: charged ? 1 : 0.72,
      });

      if (bolts.length > 48) bolts.shift();

      if (Math.random() < (charged ? 0.9 : 0.5)) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (charged ? 45 : 22) + Math.random() * 65;
        sparks.push({
          x: to.x,
          y: to.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: (charged ? 1.5 : 1.1) + Math.random() * 1.3,
          life: 0,
          maxLife: 220 + Math.random() * 130,
        });
      }
    };

    const spawnClickBurst = (origin: Point, charged: boolean) => {
      const boltCount = charged ? 8 : 6;
      for (let i = 0; i < boltCount; i++) {
        const baseAngle = (Math.PI * 2 * i) / boltCount + (Math.random() - 0.5) * 0.45;
        const reach = (charged ? 54 : 40) + Math.random() * (charged ? 58 : 42);
        const end = {
          x: origin.x + Math.cos(baseAngle) * reach,
          y: origin.y + Math.sin(baseAngle) * reach,
        };
        const segments = buildJaggedPath(origin, end, charged ? 16 : 13, 3);
        const branches: Point[][] = [];

        if (segments.length > 3) {
          const mid = segments[Math.floor(segments.length * 0.45)];
          const bAngle = baseAngle + (Math.random() > 0.5 ? 0.65 : -0.65);
          const bReach = (charged ? 24 : 16) + Math.random() * 24;
          branches.push(
            buildJaggedPath(
              mid,
              {
                x: mid.x + Math.cos(bAngle) * bReach,
                y: mid.y + Math.sin(bAngle) * bReach,
              },
              6,
              2
            )
          );
        }

        bolts.push({
          segments,
          branches,
          life: 0,
          maxLife: charged ? 360 : 300,
          width: charged ? 2.1 : 1.7,
          coreAlpha: 1,
        });
      }

      const sparkCount = charged ? 16 : 11;
      for (let i = 0; i < sparkCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (charged ? 95 : 65) + Math.random() * 150;
        sparks.push({
          x: origin.x,
          y: origin.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.4 + Math.random() * 1.8,
          life: 0,
          maxLife: 280 + Math.random() * 140,
        });
      }

      rings.push({
        x: origin.x,
        y: origin.y,
        life: 0,
        maxLife: charged ? 300 : 250,
        radius: charged ? 48 : 34,
      });
    };

    const startLoop = () => {
      if (rafId === null) {
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      const nextPos = { x: e.clientX, y: e.clientY };
      const wasCharged = isChargedTarget;
      isChargedTarget = checkChargedTarget(e.target);
      if (!wasCharged && isChargedTarget) {
        playSfxRef.current('hover');
      }
      cursorPos = nextPos;
      cursorGlow = 1;
      lastMoveTime = now;

      const stepThreshold = isChargedTarget ? 8 : 11;
      if (lastPos) {
        const dist = Math.hypot(nextPos.x - lastPos.x, nextPos.y - lastPos.y);
        if (dist >= stepThreshold) {
          spawnMoveBolt(lastPos, nextPos, isChargedTarget);
          lastPos = nextPos;
        }
      } else {
        lastPos = nextPos;
      }

      startLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      const origin = { x: e.clientX, y: e.clientY };
      const charged = checkChargedTarget(e.target);
      isChargedTarget = charged;
      cursorPos = origin;
      lastPos = origin;
      cursorGlow = 1;
      lastMoveTime = performance.now();
      spawnClickBurst(origin, charged);
      playSfxRef.current(charged ? 'zapCharged' : 'zap');
      startLoop();
    };

    const handleMouseLeave = () => {
      lastPos = null;
      cursorGlow = 0;
      isChargedTarget = false;
    };

    const drawStrokePath = (pts: Point[]) => {
      if (pts.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.stroke();
    };

    const render = (now: number) => {
      const dt = Math.min(40, now - lastFrameTime);
      lastFrameTime = now;

      ctx.clearRect(0, 0, width, height);

      // Fade cursor ambient halo smoothly after mouse stops
      if (now - lastMoveTime > 90) {
        cursorGlow = Math.max(0, cursorGlow - dt * 0.004);
      }

      if (cursorPos && cursorGlow > 0.02) {
        const haloRadius = isChargedTarget ? 38 : 26;
        const grad = ctx.createRadialGradient(
          cursorPos.x,
          cursorPos.y,
          0,
          cursorPos.x,
          cursorPos.y,
          haloRadius
        );
        const peakAlpha = isChargedTarget ? 0.34 : 0.2;
        grad.addColorStop(0, `rgba(250, 204, 21, ${peakAlpha * cursorGlow})`);
        grad.addColorStop(0.5, `rgba(245, 158, 11, ${0.1 * cursorGlow})`);
        grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cursorPos.x, cursorPos.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click electric shockwave ring
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.life += dt;
        if (r.life >= r.maxLife) {
          rings.splice(i, 1);
          continue;
        }
        const t = r.life / r.maxLife;
        const alpha = (1 - t) * 0.55;
        const currentRadius = 6 + r.radius * (1 - Math.pow(1 - t, 3));
        ctx.strokeStyle = `rgba(250, 204, 21, ${alpha})`;
        ctx.lineWidth = 1.5 * (1 - t * 0.5);
        ctx.beginPath();
        ctx.arc(r.x, r.y, currentRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Lightning bolts (outer amber glow + bright electric core)
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = bolts.length - 1; i >= 0; i--) {
        const bolt = bolts[i];
        bolt.life += dt;
        if (bolt.life >= bolt.maxLife) {
          bolts.splice(i, 1);
          continue;
        }

        const progress = bolt.life / bolt.maxLife;
        const alpha = (1 - progress) * bolt.coreAlpha;

        // Outer amber halo
        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(250, 204, 21, 0.85)';
        ctx.strokeStyle = `rgba(245, 158, 11, ${alpha * 0.7})`;
        ctx.lineWidth = bolt.width * 2.1;
        drawStrokePath(bolt.segments);

        // Crisp bright core
        ctx.shadowBlur = 0;
        ctx.strokeStyle = `rgba(254, 249, 195, ${alpha})`;
        ctx.lineWidth = bolt.width * 0.85;
        drawStrokePath(bolt.segments);

        // Branches
        for (const branch of bolt.branches) {
          ctx.strokeStyle = `rgba(250, 204, 21, ${alpha * 0.75})`;
          ctx.lineWidth = bolt.width * 0.65;
          drawStrokePath(branch);
        }
        ctx.restore();
      }

      // Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        const dtSec = dt / 1000;
        s.x += s.vx * dtSec;
        s.y += s.vy * dtSec;
        s.vx *= 0.93;
        s.vy *= 0.93;

        const alpha = 1 - s.life / s.maxLife;
        ctx.fillStyle = `rgba(254, 240, 138, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (
        bolts.length > 0 ||
        sparks.length > 0 ||
        rings.length > 0 ||
        cursorGlow > 0.02
      ) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
};
