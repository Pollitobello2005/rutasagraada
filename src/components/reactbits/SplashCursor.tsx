import { useEffect, useRef } from "react";

interface SplashCursorProps {
  /** Base color for particles — gold tones */
  color?: { r: number; g: number; b: number };
  /** Number of particles per burst */
  particleCount?: number;
  /** How quickly particles fade (0-1, lower = longer trails) */
  fadeSpeed?: number;
  /** Size of each particle */
  particleSize?: number;
  /** Spread radius of particles around cursor */
  spread?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: { r: number; g: number; b: number };
}

/**
 * SplashCursor — Golden liquid-light particle trail.
 * Uses Canvas2D for maximum compatibility (no WebGL).
 * Renders as a fixed full-screen overlay with pointer-events: none.
 */
function SplashCursor({
  color = { r: 201, g: 168, b: 76 },
  particleCount = 24,
  fadeSpeed = 0.014,
  particleSize = 3,
  spread = 25,
}: SplashCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const mouse = useRef({ x: -200, y: -200 });
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    // Gold color variations for visual richness
    const goldPalette = [
      { r: 201, g: 168, b: 76 },
      { r: 212, g: 185, b: 94 },
      { r: 168, g: 137, b: 61 },
      { r: 220, g: 195, b: 110 },
      { r: 180, g: 150, b: 50 },
    ];

    function spawnParticles(x: number, y: number, dx: number, dy: number) {
      const speed = Math.sqrt(dx * dx + dy * dy);
      const count = Math.min(Math.floor(speed * 0.35) + 1, particleCount);

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * spread * 0.5;
        const goldColor = goldPalette[Math.floor(Math.random() * goldPalette.length)];

        particles.current.push({
          x: x + Math.cos(angle) * radius,
          y: y + Math.sin(angle) * radius,
          vx: dx * 0.12 + (Math.random() - 0.5) * 1.2,
          vy: dy * 0.12 + (Math.random() - 0.5) * 1.2,
          life: 1,
          size: particleSize * (0.4 + Math.random() * 1),
          color: goldColor,
        });
      }

      // Cap total particles for performance
      if (particles.current.length > 350) {
        particles.current = particles.current.slice(-220);
      }
    }

    function render() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      for (let i = particles.current.length - 1; i >= 0; i--) {
        const p = particles.current[i];

        // Physics
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.965;
        p.vy *= 0.965;
        p.vy += 0.015; // Tiny gravity for organic feel
        p.life -= fadeSpeed;

        if (p.life <= 0) {
          particles.current.splice(i, 1);
          continue;
        }

        const alpha = p.life * 0.55;
        const currentSize = p.size * (0.2 + p.life * 0.8);

        // Soft outer glow
        const glowRadius = currentSize * 3.5;
        const gradient = ctx!.createRadialGradient(
          p.x, p.y, 0,
          p.x, p.y, glowRadius
        );
        gradient.addColorStop(0, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha * 0.35})`);
        gradient.addColorStop(0.35, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha * 0.12})`);
        gradient.addColorStop(1, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, 0)`);
        ctx!.fillStyle = gradient;
        ctx!.fillRect(
          p.x - glowRadius, p.y - glowRadius,
          glowRadius * 2, glowRadius * 2
        );

        // Bright core dot
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, currentSize * 0.45, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${Math.min(255, p.color.r + 40)}, ${Math.min(255, p.color.g + 30)}, ${Math.min(255, p.color.b + 20)}, ${alpha * 0.75})`;
        ctx!.fill();
      }

      // Ambient glow around current cursor position
      if (mouse.current.x > 0 && mouse.current.y > 0) {
        const glow = ctx!.createRadialGradient(
          mouse.current.x, mouse.current.y, 0,
          mouse.current.x, mouse.current.y, 50
        );
        glow.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 0.05)`);
        glow.addColorStop(0.6, `rgba(${color.r}, ${color.g}, ${color.b}, 0.015)`);
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx!.fillStyle = glow;
        ctx!.fillRect(
          mouse.current.x - 50, mouse.current.y - 50,
          100, 100
        );
      }

      animRef.current = requestAnimationFrame(render);
    }

    function onMouseMove(e: MouseEvent) {
      const dx = e.clientX - mouse.current.x;
      const dy = e.clientY - mouse.current.y;
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        spawnParticles(e.clientX, e.clientY, dx, dy);
      }
    }

    function onTouchMove(e: TouchEvent) {
      if (e.touches.length === 0) return;
      const t = e.touches[0];
      const dx = t.clientX - mouse.current.x;
      const dy = t.clientY - mouse.current.y;
      mouse.current.x = t.clientX;
      mouse.current.y = t.clientY;

      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        spawnParticles(t.clientX, t.clientY, dx, dy);
      }
    }

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    animRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [color, particleCount, fadeSpeed, particleSize, spread]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-30 pointer-events-none w-full h-full"
    />
  );
}

export default SplashCursor;
