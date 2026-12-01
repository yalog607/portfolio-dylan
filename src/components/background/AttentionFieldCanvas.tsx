import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  accent: 'cobalt' | 'vermilion' | 'ink';
}

export function AttentionFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let isVisible = !document.hidden;
    let smoothScroll = 0;
    let time = 0;

    const pointer = {
      x: width * 0.65,
      y: height * 0.38,
      targetX: width * 0.65,
      targetY: height * 0.38,
      active: false,
    };

    let particles: NodeParticle[] = [];

    const createParticles = (w: number, h: number): NodeParticle[] => {
      const count = w < 768 ? 28 : w < 1200 ? 44 : 62;
      const items: NodeParticle[] = [];
      for (let i = 0; i < count; i++) {
        const seed = (i + 1) * 1.6180339;
        const rx = (Math.sin(seed * 12.9898) * 43758.5453) % 1;
        const ry = (Math.sin(seed * 78.233) * 43758.5453) % 1;
        const nx = Math.abs(rx);
        const ny = Math.abs(ry);
        const angle = (i / count) * Math.PI * 2;
        items.push({
          x: nx * w,
          y: ny * h,
          vx: Math.cos(angle) * (0.16 + (i % 5) * 0.04),
          vy: Math.sin(angle) * (0.14 + (i % 4) * 0.04),
          radius: i % 9 === 0 ? 2.5 : i % 3 === 0 ? 1.8 : 1.35,
          phase: seed * 3.1,
          accent: i % 11 === 0 ? 'vermilion' : i % 3 === 0 ? 'cobalt' : 'ink',
        });
      }
      return items;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawFrame = (delta: number) => {
      time += delta;

      const docScrollable = Math.max(1, document.documentElement.scrollHeight - height);
      const targetScroll = Math.min(1, Math.max(0, window.scrollY / docScrollable));
      smoothScroll += (targetScroll - smoothScroll) * 0.08;

      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // Soft ambient editorial glow that shifts subtly with scroll
      const glowX = width * (0.74 - smoothScroll * 0.24);
      const glowY = height * (0.24 + Math.sin(smoothScroll * Math.PI) * 0.34);
      const glowRadius = Math.max(width, height) * 0.56;
      const radial = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowRadius);
      radial.addColorStop(0, 'rgba(37, 84, 255, 0.065)');
      radial.addColorStop(0.55, 'rgba(217, 78, 40, 0.024)');
      radial.addColorStop(1, 'rgba(246, 243, 236, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      // Architectural topographic contour ribbons
      const ribbonCount = width < 768 ? 5 : 8;
      const scrollDrift = smoothScroll * 140;
      const stepX = width < 768 ? 36 : 28;

      for (let r = 0; r < ribbonCount; r++) {
        const ratio = r / (ribbonCount - 1);
        const baseY = height * (0.12 + ratio * 0.78);
        ctx.beginPath();
        for (let x = -stepX; x <= width + stepX; x += stepX) {
          const wave1 = Math.sin(x * 0.0032 + time * 0.36 + r * 0.9 + scrollDrift * 0.015) * 26;
          const wave2 = Math.cos(x * 0.0064 - time * 0.24 + r * 1.4) * 12;
          const dxPointer = x - pointer.x;
          const distPointer = Math.abs(dxPointer);
          const pointerLift =
            pointer.active && distPointer < 260
              ? Math.cos((distPointer / 260) * Math.PI * 0.5) * 18 * Math.sign(baseY - pointer.y || 1)
              : 0;
          const y = baseY + wave1 + wave2 + pointerLift;
          if (x === -stepX) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const isCobaltRibbon = r % 3 === 1;
        ctx.strokeStyle = isCobaltRibbon
          ? 'rgba(37, 84, 255, 0.068)'
          : 'rgba(18, 20, 26, 0.044)';
        ctx.lineWidth = isCobaltRibbon ? 1.15 : 0.9;
        ctx.stroke();
      }

      // Attenuate center reading density softly during middle scroll sections
      const readingAttenuation =
        smoothScroll > 0.14 && smoothScroll < 0.86 ? 0.68 : 1;

      const linkDistance = width < 768 ? 115 : 155;
      const pointerRadius = width < 768 ? 140 : 220;

      // Advance nodes
      for (const p of particles) {
        if (!reducedMotion) {
          const flowAngle =
            Math.sin(p.y * 0.004 + time * 0.25 + p.phase) +
            Math.cos(p.x * 0.003 - time * 0.2);
          p.x += p.vx + Math.cos(flowAngle) * 0.14;
          p.y += p.vy + Math.sin(flowAngle) * 0.12 - smoothScroll * 0.04;

          if (p.x < -24) p.x = width + 24;
          if (p.x > width + 24) p.x = -24;
          if (p.y < -24) p.y = height + 24;
          if (p.y > height + 24) p.y = -24;
        }
      }

      // Draw neighbor attention edges
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDistance) {
            const alpha = (1 - dist / linkDistance) * 0.16 * readingAttenuation;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.accent === 'vermilion' || b.accent === 'vermilion'
                ? `rgba(217, 78, 40, ${alpha * 0.85})`
                : `rgba(37, 84, 255, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Pointer attention rays on desktop
        if (pointer.active) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < pointerRadius) {
            const alpha = (1 - pDist / pointerRadius) * 0.28;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle =
              a.accent === 'vermilion'
                ? `rgba(217, 78, 40, ${alpha})`
                : `rgba(37, 84, 255, ${alpha})`;
            ctx.lineWidth = 0.95;
            ctx.stroke();
          }
        }

        // Draw architectural node dot
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        if (a.accent === 'vermilion') {
          ctx.fillStyle = `rgba(217, 78, 40, ${0.42 * readingAttenuation})`;
        } else if (a.accent === 'cobalt') {
          ctx.fillStyle = `rgba(37, 84, 255, ${0.38 * readingAttenuation})`;
        } else {
          ctx.fillStyle = `rgba(18, 20, 26, ${0.22 * readingAttenuation})`;
        }
        ctx.fill();
      }
    };

    resize();

    let lastTimestamp = performance.now();
    const loop = (now: number) => {
      if (!isVisible) return;
      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;
      drawFrame(dt);
      rafId = requestAnimationFrame(loop);
    };

    if (reducedMotion) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(loop);
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        pointer.targetX = e.clientX;
        pointer.targetY = e.clientY;
        pointer.active = true;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && !reducedMotion) {
        lastTimestamp = performance.now();
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(rafId);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
